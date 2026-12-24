/** An Upstash-shaped HTTP front for a plain Redis, so the API runs against the real thing. */
import http from 'node:http';
import net from 'node:net';

const port = Number(process.env.REDIS_PORT || 6379);

const parse = (buf) => {
  let i = 0;
  const line = () => {
    const end = buf.indexOf('\r\n', i);
    const text = buf.slice(i, end).toString();
    i = end + 2;
    return text;
  };
  const value = () => {
    const l = line();
    const rest = l.slice(1);
    if (l[0] === '+') return rest;
    if (l[0] === '-') throw new Error(rest);
    if (l[0] === ':') return Number(rest);
    if (l[0] === '$') {
      if (Number(rest) < 0) return null;
      const out = buf.slice(i, i + Number(rest)).toString();
      i += Number(rest) + 2;
      return out;
    }
    return Array.from({ length: Number(rest) }, value);
  };
  return value();
};

export const command = (args) =>
  new Promise((resolve, reject) => {
    const socket = net.connect(port, '127.0.0.1');
    let data = Buffer.alloc(0);
    let quiet;
    socket.on('error', reject);
    socket.on('data', (chunk) => {
      data = Buffer.concat([data, chunk]);
      clearTimeout(quiet);
      quiet = setTimeout(() => {
        socket.end();
        try {
          resolve(parse(data));
        } catch (err) {
          reject(err);
        }
      }, 25);
    });
    socket.write(
      `*${args.length}\r\n${args.map((a) => `$${Buffer.byteLength(a)}\r\n${a}\r\n`).join('')}`,
    );
  });

export const start = (at) =>
  http
    .createServer(async (req, res) => {
      let body = '';
      for await (const chunk of req) body += chunk;
      if (req.headers.authorization !== 'Bearer test-token') {
        res.statusCode = 401;
        return res.end('{"error":"Unauthorized"}');
      }
      try {
        res.end(JSON.stringify({ result: await command(JSON.parse(body)) }));
      } catch (err) {
        res.statusCode = 400;
        res.end(JSON.stringify({ error: err.message }));
      }
    })
    .listen(at);
