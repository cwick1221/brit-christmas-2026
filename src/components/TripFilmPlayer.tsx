import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { CSSProperties, KeyboardEvent as ReactKeyboardEvent, PointerEvent as ReactPointerEvent } from 'react';
import { Download, Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import type {
  CityData,
  DinnerOption,
  ExperienceOption,
  HotelOption,
  TransitOption,
} from '../data';

export interface TripFilmPlayerProps {
  city: CityData;
  transit: TransitOption | null;
  hotel: HotelOption | null;
  dinner: DinnerOption | null;
  seatingTime: string | null;
  experiences: ExperienceOption[];
  skipActivities?: boolean;
}

interface SceneDef {
  id: string;
  num: string;
  label: string;
  start: number;
  duration: number;
}

const SCENES: SceneDef[] = [
  { id: 'opening', num: '01', label: 'Opening', start: 0, duration: 3.5 },
  { id: 'journey', num: '02', label: 'Journey', start: 3.5, duration: 3.7 },
  { id: 'suite', num: '03', label: 'The Suite', start: 7.2, duration: 4.0 },
  { id: 'dinner', num: '04', label: 'Dinner', start: 11.2, duration: 3.8 },
  { id: 'moments', num: '05', label: 'Moments', start: 15.0, duration: 3.8 },
  { id: 'keepsake', num: '06', label: 'Keepsake', start: 18.8, duration: 3.2 },
];

const TOTAL_DURATION = 22.0;
const XFADE = 0.7;
const LOGICAL_W = 1280;
const LOGICAL_H = 720;

const clamp = (v: number, lo: number, hi: number): number => Math.max(lo, Math.min(hi, v));
const easeInOut = (t: number): number => {
  const x = clamp(t, 0, 1);
  return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
};
const easeOutCubic = (t: number): number => 1 - Math.pow(1 - clamp(t, 0, 1), 3);

const formatTime = (sec: number): string => {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${String(r).padStart(2, '0')}`;
};

const getSceneIndex = (t: number): number => {
  for (let i = SCENES.length - 1; i >= 0; i--) {
    if (t >= SCENES[i].start) return i;
  }
  return 0;
};

/* -------------------------------------------------------------------------- */
/*  Canvas drawing primitives                                                 */
/* -------------------------------------------------------------------------- */

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement | null,
  zoom: number,
  panX: number,
  panY: number,
  fallbackColor: string,
) {
  ctx.fillStyle = fallbackColor;
  ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
  if (!img || !img.complete || img.naturalWidth === 0) return;

  const iw = img.naturalWidth;
  const ih = img.naturalHeight;
  const scale = Math.max(LOGICAL_W / iw, LOGICAL_H / ih) * zoom;
  const dw = iw * scale;
  const dh = ih * scale;
  const dx = (LOGICAL_W - dw) / 2 + panX * (dw - LOGICAL_W) * 0.45;
  const dy = (LOGICAL_H - dh) / 2 + panY * (dh - LOGICAL_H) * 0.45;
  ctx.drawImage(img, dx, dy, dw, dh);
}

function drawScrim(ctx: CanvasRenderingContext2D, tint: string, bottomStrength = 0.78) {
  const g = ctx.createLinearGradient(0, 0, 0, LOGICAL_H);
  g.addColorStop(0, 'rgba(10, 14, 12, 0.36)');
  g.addColorStop(0.45, 'rgba(10, 14, 12, 0.22)');
  g.addColorStop(1, `rgba(${tint}, ${bottomStrength})`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

  // Soft edge vignette
  const v = ctx.createRadialGradient(
    LOGICAL_W / 2,
    LOGICAL_H / 2,
    LOGICAL_H * 0.35,
    LOGICAL_W / 2,
    LOGICAL_H / 2,
    LOGICAL_W * 0.65,
  );
  v.addColorStop(0, 'rgba(0,0,0,0)');
  v.addColorStop(1, 'rgba(6, 10, 8, 0.48)');
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
}

function drawHairlineFrame(ctx: CanvasRenderingContext2D, pad = 28, alpha = 0.45) {
  ctx.save();
  ctx.strokeStyle = `rgba(214, 184, 120, ${alpha})`;
  ctx.lineWidth = 1;
  ctx.strokeRect(pad, pad, LOGICAL_W - pad * 2, LOGICAL_H - pad * 2);
  ctx.restore();
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  maxLines = 2,
): number {
  const words = text.split(/\s+/);
  let line = '';
  let linesDrawn = 0;
  let curY = y;

  for (let i = 0; i < words.length; i++) {
    const test = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(test).width > maxWidth && line) {
      linesDrawn++;
      if (linesDrawn >= maxLines) {
        let trimmed = line;
        while (ctx.measureText(`${trimmed}…`).width > maxWidth && trimmed.length > 1) {
          trimmed = trimmed.slice(0, -1);
        }
        ctx.fillText(`${trimmed}…`, x, curY);
        return curY + lineHeight;
      }
      ctx.fillText(line, x, curY);
      line = words[i];
      curY += lineHeight;
    } else {
      line = test;
    }
  }
  if (line) {
    ctx.fillText(line, x, curY);
    curY += lineHeight;
  }
  return curY;
}

/* -------------------------------------------------------------------------- */
/*  Optional subtle Web Audio chime/pad (muted by default, user-initiated)    */
/* -------------------------------------------------------------------------- */

const SCENE_CHORDS: number[][] = [
  [261.63, 329.63, 392.0, 493.88], // Cmaj7
  [293.66, 369.99, 440.0, 523.25], // D9-ish warm
  [246.94, 329.63, 392.0, 493.88], // Em7
  [220.0, 329.63, 392.0, 440.0], // Am7
  [261.63, 329.63, 440.0, 523.25], // Fmaj7/C
  [196.0, 293.66, 392.0, 493.88], // G6 warm resolve
];

function playSceneChime(ctx: AudioContext, sceneIdx: number) {
  const notes = SCENE_CHORDS[sceneIdx % SCENE_CHORDS.length];
  const now = ctx.currentTime;
  notes.forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = i === 0 ? 'sine' : 'triangle';
    osc.frequency.setValueAtTime(freq, now + i * 0.09);
    gain.gain.setValueAtTime(0.0001, now + i * 0.09);
    gain.gain.exponentialRampToValueAtTime(i === 0 ? 0.032 : 0.018, now + i * 0.09 + 0.14);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.09 + 2.6);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + i * 0.09);
    osc.stop(now + i * 0.09 + 2.7);
  });
}

/* -------------------------------------------------------------------------- */
/*  Component                                                                 */
/* -------------------------------------------------------------------------- */

export function TripFilmPlayer({
  city,
  transit,
  hotel,
  dinner,
  seatingTime,
  experiences,
  skipActivities = false,
}: TripFilmPlayerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scrubRef = useRef<HTMLDivElement>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [imagesTick, setImagesTick] = useState(0);

  const timeRef = useRef(0);
  const playingRef = useRef(false);
  const lastFrameRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const imagesRef = useRef<Map<string, HTMLImageElement>>(new Map());
  const audioCtxRef = useRef<AudioContext | null>(null);
  const audioEnabledRef = useRef(false);
  const lastSceneChimedRef = useRef(-1);
  const recorderRef = useRef<MediaRecorder | null>(null);

  audioEnabledRef.current = audioEnabled;

  // Detect MediaRecorder + canvas.captureStream support gracefully.
  const canSaveFilm = useMemo(() => {
    if (typeof window === 'undefined' || typeof document === 'undefined') return false;
    const proto = HTMLCanvasElement.prototype as HTMLCanvasElement & {
      captureStream?: (fps?: number) => MediaStream;
    };
    return typeof proto.captureStream === 'function' && typeof window.MediaRecorder === 'function';
  }, []);

  // Resolve image URLs needed for this bespoke film.
  const imageUrls = useMemo(() => {
    const hero = city.heroPoster;
    const still1 = city.galleryStills[1]?.src ?? hero;
    const still2 = city.galleryStills[2]?.src ?? hero;
    const transitImg = transit?.image.src ?? city.transitOptions[0]?.image.src ?? hero;
    const hotel1 = hotel?.gallery[0]?.src ?? still2;
    const hotel2 = hotel?.gallery[1]?.src ?? hotel1;
    const dinner1 = dinner?.gallery[0]?.src ?? still1;
    const exp1 = experiences[0]?.gallery[0]?.src ?? still2;
    const exp2 = experiences[1]?.gallery[0]?.src ?? still1;
    return {
      hero,
      transitImg,
      hotel1,
      hotel2,
      dinner1,
      exp1,
      exp2,
      all: Array.from(new Set([hero, transitImg, hotel1, hotel2, dinner1, exp1, exp2])),
    };
  }, [city, transit, hotel, dinner, experiences]);

  // Preload all local same-origin images & wait for fonts so frame 0 is sharp.
  useEffect(() => {
    let active = true;
    const map = imagesRef.current;

    const bump = () => {
      if (active) setImagesTick((n) => n + 1);
    };

    imageUrls.all.forEach((src) => {
      if (map.has(src)) return;
      const img = new Image();
      img.decoding = 'async';
      img.onload = bump;
      img.onerror = bump;
      img.src = src;
      map.set(src, img);
    });

    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(bump).catch(() => {});
    }

    return () => {
      active = false;
    };
  }, [imageUrls]);

  // Draw one individual scene at local progress p ∈ [0, 1] with alpha ∈ [0, 1].
  const drawScene = useCallback(
    (ctx: CanvasRenderingContext2D, sceneIndex: number, p: number, alpha: number) => {
      if (alpha <= 0.004) return;
      const isLondon = city.id === 'london';
      const darkTint = isLondon ? '16, 30, 24' : '32, 22, 17';
      const matteBg = isLondon ? '#172C24' : '#261C16';
      const brass = '#D6B878';
      const cream = '#FBF7F0';
      const mutedCream = 'rgba(251, 247, 240, 0.78)';
      const getImg = (src: string) => imagesRef.current.get(src) ?? null;
      const ep = easeInOut(p);
      const textIn = easeOutCubic(clamp(p / 0.24, 0, 1));
      const rise = (1 - textIn) * 18;

      ctx.save();
      ctx.globalAlpha = clamp(alpha, 0, 1);

      if (sceneIndex === 0) {
        // 1. Opening Title
        drawCoverImage(ctx, getImg(imageUrls.hero), 1.04 + ep * 0.08, -0.2 + ep * 0.4, 0, matteBg);
        drawScrim(ctx, darkTint, 0.8);
        drawHairlineFrame(ctx, 28, 0.5);

        ctx.save();
        ctx.globalAlpha *= textIn;
        ctx.textAlign = 'center';

        ctx.fillStyle = brass;
        ctx.font = '600 15px "JetBrains Mono", monospace';
        ctx.fillText('BRITTANY · MAL · JENNA  ·  30 HOURS', LOGICAL_W / 2, 275 + rise);

        ctx.fillStyle = cream;
        ctx.font = 'italic 300 124px "Cormorant Garamond", Georgia, serif';
        ctx.fillText(city.name, LOGICAL_W / 2, 396 + rise);

        // Decorative brass divider
        ctx.strokeStyle = 'rgba(214, 184, 120, 0.7)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(LOGICAL_W / 2 - 110, 434 + rise);
        ctx.lineTo(LOGICAL_W / 2 + 110, 434 + rise);
        ctx.stroke();

        ctx.fillStyle = mutedCream;
        ctx.font = '400 26px "Cormorant Garamond", Georgia, serif';
        ctx.fillText('Friday, March 12 – Saturday, March 13, 2027', LOGICAL_W / 2, 476 + rise);
        ctx.restore();
      } else if (sceneIndex === 1) {
        // 2. Leaving Amsterdam — animated dashed route arc
        drawCoverImage(ctx, getImg(imageUrls.transitImg), 1.06 + ep * 0.06, -0.35 + ep * 0.7, 0, matteBg);
        drawScrim(ctx, darkTint, 0.84);
        drawHairlineFrame(ctx, 28, 0.42);

        const destCode = isLondon ? 'LON' : 'PAR';
        const arcP = easeOutCubic(clamp((p - 0.06) / 0.65, 0, 1));
        const x0 = 260;
        const y0 = 330;
        const x2 = 1020;
        const y2 = 330;
        const cx = 640;
        const cy = 175;

        // Animated dashed quadratic curve
        ctx.save();
        ctx.strokeStyle = 'rgba(214, 184, 120, 0.35)';
        ctx.lineWidth = 2;
        ctx.setLineDash([8, 8]);
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.quadraticCurveTo(cx, cy, x2, y2);
        ctx.stroke();

        // Drawn luminous arc up to arcP
        ctx.strokeStyle = brass;
        ctx.lineWidth = 2.5;
        ctx.setLineDash([]);
        ctx.beginPath();
        const steps = 40;
        const maxStep = Math.floor(steps * arcP);
        for (let i = 0; i <= maxStep; i++) {
          const u = i / steps;
          const px = (1 - u) * (1 - u) * x0 + 2 * (1 - u) * u * cx + u * u * x2;
          const py = (1 - u) * (1 - u) * y0 + 2 * (1 - u) * u * cy + u * u * y2;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();

        // Moving brass traveller dot
        const mx = (1 - arcP) * (1 - arcP) * x0 + 2 * (1 - arcP) * arcP * cx + arcP * arcP * x2;
        const my = (1 - arcP) * (1 - arcP) * y0 + 2 * (1 - arcP) * arcP * cy + arcP * arcP * y2;
        ctx.fillStyle = cream;
        ctx.beginPath();
        ctx.arc(mx, my, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = brass;
        ctx.lineWidth = 3;
        ctx.stroke();

        // Endpoints
        ctx.fillStyle = brass;
        ctx.beginPath();
        ctx.arc(x0, y0, 5, 0, Math.PI * 2);
        ctx.arc(x2, y2, 5, 0, Math.PI * 2);
        ctx.fill();

        ctx.textAlign = 'center';
        ctx.fillStyle = cream;
        ctx.font = '500 54px "JetBrains Mono", monospace';
        ctx.fillText('AMS', x0, y0 + 62);
        ctx.fillText(destCode, x2, y2 + 62);

        ctx.fillStyle = mutedCream;
        ctx.font = 'italic 24px "Cormorant Garamond", Georgia, serif';
        ctx.fillText('Amsterdam', x0, y0 + 92);
        ctx.fillText(city.name, x2, y2 + 92);
        ctx.restore();

        // Bottom caption
        ctx.save();
        ctx.globalAlpha *= textIn;
        ctx.textAlign = 'center';
        ctx.fillStyle = brass;
        ctx.font = '600 14px "JetBrains Mono", monospace';
        ctx.fillText('02 · LEAVING AMSTERDAM', LOGICAL_W / 2, 540 + rise);

        ctx.fillStyle = cream;
        ctx.font = '400 44px "Cormorant Garamond", Georgia, serif';
        ctx.fillText(transit ? transit.title : `Direct to ${city.name}`, LOGICAL_W / 2, 592 + rise);

        ctx.fillStyle = mutedCream;
        ctx.font = '400 16px "JetBrains Mono", monospace';
        const routeLine = transit
          ? `FRI ${transit.outboundDepart} → ${transit.outboundArrive}   ·   SAT ${transit.returnDepart} → ${transit.returnArrive}`
          : 'FRIDAY MORNING DEPARTURE · SATURDAY AFTERNOON RETURN';
        ctx.fillText(routeLine, LOGICAL_W / 2, 632 + rise);
        ctx.restore();
      } else if (sceneIndex === 2) {
        // 3. The Suite — dissolve between hotel gallery[0] & gallery[1]
        const swap = easeInOut(clamp((p - 0.35) / 0.32, 0, 1));
        drawCoverImage(ctx, getImg(imageUrls.hotel1), 1.05 + ep * 0.07, -0.25 + ep * 0.5, 0, matteBg);
        if (swap > 0.01 && imageUrls.hotel2 !== imageUrls.hotel1) {
          ctx.save();
          ctx.globalAlpha *= swap;
          drawCoverImage(ctx, getImg(imageUrls.hotel2), 1.08 - ep * 0.05, 0.25 - ep * 0.4, 0, matteBg);
          ctx.restore();
        }
        drawScrim(ctx, darkTint, 0.85);
        drawHairlineFrame(ctx, 28, 0.42);

        ctx.save();
        ctx.globalAlpha *= textIn;
        ctx.textAlign = 'left';
        ctx.fillStyle = brass;
        ctx.font = '600 14px "JetBrains Mono", monospace';
        ctx.fillText(
          `03 · THE SUITE · ${(hotel?.neighborhood ?? city.name).toUpperCase()}`,
          82,
          505 + rise,
        );

        ctx.fillStyle = cream;
        ctx.font = '400 66px "Cormorant Garamond", Georgia, serif';
        ctx.fillText(hotel ? hotel.name : `Your ${city.name} Boutique Suite`, 82, 574 + rise);

        ctx.fillStyle = mutedCream;
        ctx.font = 'italic 26px "Cormorant Garamond", Georgia, serif';
        wrapText(
          ctx,
          hotel ? `${hotel.suiteConfigName} — ${hotel.bedSetup}` : 'A sunlit townhouse sanctuary for three',
          82,
          622 + rise,
          1100,
          34,
          1,
        );
        ctx.restore();
      } else if (sceneIndex === 3) {
        // 4. Friday Night Table
        drawCoverImage(ctx, getImg(imageUrls.dinner1), 1.04 + ep * 0.08, 0.2 - ep * 0.4, -0.1 + ep * 0.2, matteBg);
        drawScrim(ctx, darkTint, 0.86);
        drawHairlineFrame(ctx, 28, 0.42);

        ctx.save();
        ctx.globalAlpha *= textIn;
        ctx.textAlign = 'left';

        const seatLabel = dinner
          ? seatingTime ?? dinner.seatingTimes[1] ?? dinner.seatingTimes[0] ?? '20:15'
          : '20:15';
        ctx.fillStyle = brass;
        ctx.font = '600 14px "JetBrains Mono", monospace';
        const kicker = dinner?.isBrittanyPick
          ? `04 · FRIDAY NIGHT TABLE · ${seatLabel} · ★ BRITTANY’S PICK`
          : `04 · FRIDAY NIGHT TABLE · ${seatLabel}`;
        ctx.fillText(kicker, 82, 488 + rise);

        ctx.fillStyle = cream;
        ctx.font = '400 68px "Cormorant Garamond", Georgia, serif';
        ctx.fillText(dinner ? dinner.name : `Friday Feast in ${city.name}`, 82, 558 + rise);

        const dishes = dinner?.signatureDishes.slice(0, 2).map((d) => d.name).join('  ·  ');
        ctx.fillStyle = mutedCream;
        ctx.font = 'italic 26px "Cormorant Garamond", Georgia, serif';
        wrapText(
          ctx,
          dishes ? `On the table: ${dishes}` : 'Candlelight, clinking glasses & zero bedtime clocks',
          82,
          608 + rise,
          1100,
          34,
          2,
        );
        ctx.restore();
      } else if (sceneIndex === 4) {
        // 5. Relaxed Moments & Boutique Shopping
        const hasTwo = experiences.length >= 2;
        const swap = hasTwo ? easeInOut(clamp((p - 0.36) / 0.3, 0, 1)) : 0;
        drawCoverImage(ctx, getImg(imageUrls.exp1), 1.04 + ep * 0.07, -0.2 + ep * 0.4, 0, matteBg);
        if (hasTwo && swap > 0.01) {
          ctx.save();
          ctx.globalAlpha *= swap;
          drawCoverImage(ctx, getImg(imageUrls.exp2), 1.07 - ep * 0.04, 0.2 - ep * 0.4, 0, matteBg);
          ctx.restore();
        }
        drawScrim(ctx, darkTint, 0.86);
        drawHairlineFrame(ctx, 28, 0.42);

        ctx.save();
        ctx.globalAlpha *= textIn;
        ctx.textAlign = 'left';
        const isWideOpen = skipActivities || experiences.length === 0;
        const streets = city.shoppingStreets.slice(0, 2).join('  ·  ');

        ctx.fillStyle = brass;
        ctx.font = '600 16px "JetBrains Mono", monospace';
        ctx.fillText(
          isWideOpen
            ? '05 · NO SCHEDULE · ALL YOURS'
            : '05 · RELAXED MOMENTS & BOUTIQUE WANDERING',
          82,
          456 + rise,
        );

        const headline = isWideOpen
          ? 'Travel, Hotel, Dinner — Wide Open'
          : experiences.length === 1
            ? experiences[0].name
            : swap < 0.5
              ? experiences[0].name
              : experiences[1].name;

        ctx.fillStyle = cream;
        ctx.font = '400 48px "Cormorant Garamond", Georgia, serif';
        const nextY = wrapText(ctx, headline, 82, 514 + rise, 1110, 54, 2);

        ctx.fillStyle = mutedCream;
        ctx.font = 'italic 26px "Cormorant Garamond", Georgia, serif';
        wrapText(
          ctx,
          isWideOpen
            ? `Zero plans — just coffee and boutiques along ${streets}`
            : `Plus open hours along ${streets}`,
          82,
          Math.max(nextY + 10, 598 + rise),
          1110,
          34,
          2,
        );
        ctx.restore();
      } else {
        // 6. Closing Keepsake Card
        ctx.fillStyle = matteBg;
        ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

        // Subtle warm spotlight
        const glow = ctx.createRadialGradient(
          LOGICAL_W / 2,
          LOGICAL_H * 0.42,
          20,
          LOGICAL_W / 2,
          LOGICAL_H * 0.42,
          520,
        );
        glow.addColorStop(0, 'rgba(214, 184, 120, 0.14)');
        glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

        drawHairlineFrame(ctx, 32, 0.58);
        drawHairlineFrame(ctx, 42, 0.25);

        ctx.save();
        ctx.globalAlpha *= textIn;

        // Crimson wax seal medallion
        const sx = LOGICAL_W / 2;
        const sy = 204 + rise * 0.6;
        const sealGrad = ctx.createRadialGradient(sx - 14, sy - 16, 6, sx, sy, 54);
        sealGrad.addColorStop(0, '#A2353C');
        sealGrad.addColorStop(0.55, '#7C2329');
        sealGrad.addColorStop(1, '#4C1116');
        ctx.fillStyle = sealGrad;
        ctx.beginPath();
        ctx.arc(sx, sy, 52, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = 'rgba(255, 196, 188, 0.26)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(sx, sy, 41, 0, Math.PI * 2);
        ctx.stroke();

        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#F6DFD8';
        ctx.font = 'italic 600 46px "Cormorant Garamond", Georgia, serif';
        ctx.fillText('B', sx, sy + 2);
        ctx.textBaseline = 'alphabetic';

        ctx.fillStyle = brass;
        ctx.font = '600 16px "JetBrains Mono", monospace';
        ctx.fillText(
          `CHRISTMAS 2026  ·  AMSTERDAM → ${city.name.toUpperCase()}`,
          LOGICAL_W / 2,
          314 + rise,
        );

        ctx.fillStyle = cream;
        ctx.font = 'italic 300 72px "Cormorant Garamond", Georgia, serif';
        ctx.fillText('Thirty hours off duty.', LOGICAL_W / 2, 408 + rise);

        ctx.fillStyle = mutedCream;
        ctx.font = '400 30px "Cormorant Garamond", Georgia, serif';
        ctx.fillText('Brittany, Mal & Jenna  ·  March 12–13, 2027', LOGICAL_W / 2, 468 + rise);

        ctx.fillStyle = brass;
        ctx.font = 'italic 400 34px "Cormorant Garamond", Georgia, serif';
        ctx.fillText('The boys are covered. Enjoy the quiet. — Christian', LOGICAL_W / 2, 560 + rise);
        ctx.restore();
      }

      ctx.restore();
    },
    [city, transit, hotel, dinner, seatingTime, experiences, skipActivities, imageUrls],
  );

  // Render frame at time t (handling smooth 0.7s crossfade between adjacent scenes).
  const renderAt = useCallback(
    (t: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.round(LOGICAL_W * dpr);
      const targetH = Math.round(LOGICAL_H * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.fillStyle = '#141815';
      ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

      const clampedT = clamp(t, 0, TOTAL_DURATION);
      const idx = getSceneIndex(clampedT);
      const scene = SCENES[idx];
      const localT = clampedT - scene.start;
      const p = clamp(localT / scene.duration, 0, 1);

      // Crossfade from previous scene during first XFADE seconds of scenes 1..5
      if (idx > 0 && localT < XFADE) {
        const prev = SCENES[idx - 1];
        const blend = easeInOut(localT / XFADE);
        drawScene(ctx, idx - 1, 1, 1 - blend);
        drawScene(ctx, idx, p, blend);
        void prev;
      } else {
        drawScene(ctx, idx, p, 1);
      }

      ctx.restore();
    },
    [drawScene],
  );

  // Draw immediately on mount / whenever selections or loaded images update.
  useEffect(() => {
    renderAt(timeRef.current);
  }, [renderAt, imagesTick]);

  // Animation loop when playing.
  useEffect(() => {
    playingRef.current = isPlaying;
    if (!isPlaying) {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
      lastFrameRef.current = null;
      return;
    }

    const tick = (now: number) => {
      if (!playingRef.current) return;
      const dt = lastFrameRef.current === null ? 0 : Math.min((now - lastFrameRef.current) / 1000, 0.1);
      lastFrameRef.current = now;
      const next = Math.min(TOTAL_DURATION, timeRef.current + dt);
      timeRef.current = next;
      renderAt(next);
      setCurrentTime(next);

      const sceneIdx = getSceneIndex(next);
      if (
        audioEnabledRef.current &&
        audioCtxRef.current &&
        sceneIdx !== lastSceneChimedRef.current
      ) {
        lastSceneChimedRef.current = sceneIdx;
        playSceneChime(audioCtxRef.current, sceneIdx);
      }

      if (next >= TOTAL_DURATION) {
        playingRef.current = false;
        setIsPlaying(false);
        if (recorderRef.current && recorderRef.current.state === 'recording') {
          recorderRef.current.stop();
        }
        return;
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
      lastFrameRef.current = null;
    };
  }, [isPlaying, renderAt]);

  // Clean up audio context on unmount.
  useEffect(
    () => () => {
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
        audioCtxRef.current = null;
      }
      if (recorderRef.current && recorderRef.current.state === 'recording') {
        recorderRef.current.stop();
      }
    },
    [],
  );

  const seekTo = useCallback(
    (sec: number) => {
      const next = clamp(sec, 0, TOTAL_DURATION);
      timeRef.current = next;
      setCurrentTime(next);
      lastSceneChimedRef.current = getSceneIndex(next);
      renderAt(next);
    },
    [renderAt],
  );

  const togglePlay = () => {
    setHasStarted(true);
    if (isPlaying) {
      setIsPlaying(false);
    } else {
      if (timeRef.current >= TOTAL_DURATION - 0.1) {
        seekTo(0);
      }
      if (audioEnabled && audioCtxRef.current?.state === 'suspended') {
        audioCtxRef.current.resume().catch(() => {});
      }
      lastSceneChimedRef.current = -1;
      setIsPlaying(true);
    }
  };

  const replay = () => {
    setHasStarted(true);
    seekTo(0);
    lastSceneChimedRef.current = -1;
    setIsPlaying(true);
  };

  const toggleAudio = () => {
    if (!audioEnabled) {
      const Ctx =
        window.AudioContext ||
        (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (Ctx) {
        if (!audioCtxRef.current) audioCtxRef.current = new Ctx();
        audioCtxRef.current.resume().catch(() => {});
        playSceneChime(audioCtxRef.current, getSceneIndex(timeRef.current));
        lastSceneChimedRef.current = getSceneIndex(timeRef.current);
      }
      setAudioEnabled(true);
    } else {
      setAudioEnabled(false);
    }
  };

  const updateScrubFromPointer = (clientX: number) => {
    const el = scrubRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const frac = clamp((clientX - rect.left) / rect.width, 0, 1);
    setHasStarted(true);
    seekTo(frac * TOTAL_DURATION);
  };

  const onScrubPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    updateScrubFromPointer(e.clientX);
  };

  const onScrubPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.buttons === 0 && e.pointerType === 'mouse') return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      updateScrubFromPointer(e.clientX);
    }
  };

  const onScrubKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      seekTo(timeRef.current + 1.5);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      seekTo(timeRef.current - 1.5);
    } else if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      togglePlay();
    }
  };

  const saveFilm = () => {
    const canvas = canvasRef.current as
      | (HTMLCanvasElement & { captureStream?: (fps?: number) => MediaStream })
      | null;
    if (!canvas || typeof canvas.captureStream !== 'function' || isRecording) return;

    try {
      const stream = canvas.captureStream(30);
      const mimeTypes = ['video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm', 'video/mp4'];
      const mimeType = mimeTypes.find((m) => MediaRecorder.isTypeSupported?.(m)) ?? '';
      const recorder = mimeType
        ? new MediaRecorder(stream, { mimeType, videoBitsPerSecond: 4_500_000 })
        : new MediaRecorder(stream);

      const chunks: Blob[] = [];
      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) chunks.push(ev.data);
      };
      recorder.onstop = () => {
        setIsRecording(false);
        recorderRef.current = null;
        if (chunks.length === 0) return;
        const type = mimeType || 'video/webm';
        const ext = type.includes('mp4') ? 'mp4' : 'webm';
        const blob = new Blob(chunks, { type });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `brittanys-escape-${city.id}-2027.${ext}`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.setTimeout(() => URL.revokeObjectURL(url), 4000);
      };

      recorderRef.current = recorder;
      setIsRecording(true);
      setHasStarted(true);
      seekTo(0);
      recorder.start();
      setIsPlaying(true);
    } catch {
      setIsRecording(false);
    }
  };

  const activeScene = getSceneIndex(currentTime);
  const progressPct = (currentTime / TOTAL_DURATION) * 100;
  const finished = hasStarted && !isPlaying && currentTime >= TOTAL_DURATION - 0.05;
  const showHeroOverlay = !isPlaying && (!hasStarted || finished);

  return (
    <section className="trip-film no-print" aria-labelledby="trip-film-title">
      <header className="trip-film__header">
        <p className="eyebrow">Your bespoke weekend reel · 0:22</p>
        <h2 id="trip-film-title" className="trip-film__title">
          Preview your <em>{city.name}</em> escape
        </h2>
        <p className="trip-film__lede">
          Cut live from your chosen route, suite, Friday table, and relaxed moments.
        </p>
      </header>

      <div className="trip-film__frame">
        <div className="trip-film__stage">
          <canvas
            ref={canvasRef}
            className="trip-film__canvas"
            aria-label={`Animated weekend preview film for Brittany, Mal and Jenna in ${city.name}`}
          />

          {showHeroOverlay && (
            <button
              type="button"
              className="trip-film__play-hero"
              onClick={finished ? replay : togglePlay}
              aria-label={finished ? 'Replay your weekend film' : 'Play your weekend film'}
            >
              <span className="trip-film__play-disc" aria-hidden="true">
                {finished ? <RotateCcw /> : <Play />}
              </span>
              <span className="trip-film__play-kicker">
                {finished ? 'Curtain call · Watch again' : `March 12–13, 2027 · ${city.name}`}
              </span>
              <span className="trip-film__play-title">
                {finished ? 'Replay your film' : 'Play your weekend film'}
              </span>
              <span className="trip-film__play-sub">
                Six scenes woven from your chosen itinerary
              </span>
            </button>
          )}
        </div>

        <div className="trip-film__controls" role="group" aria-label="Film playback controls">
          <button
            type="button"
            className="trip-film__btn"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pause film' : 'Play film'}
          >
            {isPlaying ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
          </button>

          <button
            type="button"
            className="trip-film__btn"
            onClick={replay}
            aria-label="Replay film from beginning"
          >
            <RotateCcw aria-hidden="true" />
          </button>

          <div
            ref={scrubRef}
            className="trip-film__scrub"
            role="slider"
            tabIndex={0}
            aria-label="Film timeline"
            aria-valuemin={0}
            aria-valuemax={TOTAL_DURATION}
            aria-valuenow={Math.round(currentTime)}
            aria-valuetext={`${formatTime(currentTime)} of ${formatTime(TOTAL_DURATION)} — ${SCENES[activeScene].label}`}
            onPointerDown={onScrubPointerDown}
            onPointerMove={onScrubPointerMove}
            onKeyDown={onScrubKeyDown}
          >
            <div
              className="trip-film__scrub-track"
              style={{ '--film-progress': `${progressPct}%` } as CSSProperties}
            >
              <div className="trip-film__scrub-fill" />
              {SCENES.map((s) => (
                <span
                  key={s.id}
                  className="trip-film__tick"
                  style={{ '--tick-pos': `${(s.start / TOTAL_DURATION) * 100}%` } as CSSProperties}
                  aria-hidden="true"
                />
              ))}
              <span className="trip-film__scrub-thumb" aria-hidden="true" />
            </div>
          </div>

          <span className="trip-film__time">
            {formatTime(currentTime)} / {formatTime(TOTAL_DURATION)}
          </span>

          <button
            type="button"
            className="trip-film__btn"
            onClick={toggleAudio}
            aria-pressed={audioEnabled}
            aria-label={audioEnabled ? 'Mute gentle chimes' : 'Enable gentle chimes'}
          >
            {audioEnabled ? <Volume2 aria-hidden="true" /> : <VolumeX aria-hidden="true" />}
          </button>

          {canSaveFilm && (
            <button
              type="button"
              className={`trip-film__save${isRecording ? ' is-recording' : ''}`}
              onClick={saveFilm}
              disabled={isRecording}
              aria-label={isRecording ? 'Recording weekend film' : 'Save film clip'}
            >
              <Download aria-hidden="true" />
              {isRecording ? 'Recording…' : 'Save Film'}
            </button>
          )}
        </div>
      </div>

      <div className="trip-film__chapters" role="group" aria-label="Jump to film scene">
        {SCENES.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            className={`trip-film__chapter${activeScene === idx ? ' is-active' : ''}`}
            aria-current={activeScene === idx ? 'true' : undefined}
            onClick={() => {
              setHasStarted(true);
              const offset = idx === 0 ? 0.6 : Math.min(s.duration * 0.45, XFADE + 0.35);
              seekTo(s.start + offset);
            }}
          >
            <span className="trip-film__chapter-num">{s.num}</span>
            <span className="trip-film__chapter-label">{s.label}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

export default TripFilmPlayer;
