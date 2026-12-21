import React, { useMemo, useState } from 'react';
import type {
  CityId,
  DinnerOption,
  ExperienceOption,
  ExperienceSlot,
  HotelOption,
  MapPoint,
} from '../data/types';

export type MapPinKind = 'hotel' | 'dinner' | 'experience';

export interface CityMapProps {
  cityId: CityId;
  hotels: HotelOption[];
  dinners: DinnerOption[];
  experiences: ExperienceOption[];
  selectedHotelId?: string | null;
  selectedDinnerId?: string | null;
  selectedExperienceIds?: string[];
  compact?: boolean;
  onSelectPin?: (kind: MapPinKind, id: string) => void;
}

interface NormalizedPin {
  id: string;
  kind: MapPinKind;
  name: string;
  shortName: string;
  neighborhood: string;
  point: MapPoint;
  selected: boolean;
  slot?: ExperienceSlot;
  isBrittanyPick?: boolean;
}

function shortenVenueName(name: string): string {
  if (name.length <= 24) return name;
  const cleaned = name
    .replace(/\s*\([^)]*\)\s*/g, ' ')
    .replace(/^Saturday\s+/i, '')
    .replace(/^Golden-Hour\s+/i, '')
    .replace(/^Private\s+/i, '')
    .trim();
  if (cleaned.length <= 24) return cleaned;
  const split = cleaned.split(/\s+[&·—–]\s+/)[0];
  if (split.length <= 24) return split;
  return `${cleaned.slice(0, 22).trimEnd()}…`;
}

function computeQuadraticArc(
  from: { x: number; y: number },
  to: { x: number; y: number },
  bendSign = 1
): string {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const dist = Math.hypot(dx, dy);
  if (dist < 1) return `M ${from.x} ${from.y} L ${to.x} ${to.y}`;
  const midX = (from.x + to.x) / 2;
  const midY = (from.y + to.y) / 2;
  const offset = Math.min(46, Math.max(16, dist * 0.18)) * bendSign;
  const nx = -dy / dist;
  const ny = dx / dist;
  const cx = midX + nx * offset;
  const cy = midY + ny * offset;
  return `M ${from.x.toFixed(1)} ${from.y.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${to.x.toFixed(1)} ${to.y.toFixed(1)}`;
}

function getKindColor(kind: MapPinKind): string {
  switch (kind) {
    case 'hotel':
      return 'var(--kind-hotel, #1c342b)';
    case 'dinner':
      return 'var(--kind-dinner, #7c2329)';
    case 'experience':
      return 'var(--kind-experience, #b8924a)';
  }
}

function getKindLabel(kind: MapPinKind): string {
  switch (kind) {
    case 'hotel':
      return 'Suite';
    case 'dinner':
      return 'Dinner';
    case 'experience':
      return 'Moment';
  }
}

function PinGlyph({ kind }: { kind: MapPinKind }) {
  if (kind === 'hotel') {
    // Classic hotel monogram "H" with subtle serif crossbars
    return (
      <g fill="none" stroke="#FBF7F0" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M-4.5 -5.5 V5.5 M4.5 -5.5 V5.5 M-4.5 0 H4.5" />
        <path d="M-6.2 -5.5 H-2.8 M2.8 -5.5 H6.2 M-6.2 5.5 H-2.8 M2.8 5.5 H6.2" strokeWidth="1.3" />
      </g>
    );
  }
  if (kind === 'dinner') {
    // Fork & knife dining emblem
    return (
      <g fill="none" stroke="#FBF7F0" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
        <path d="M-4 -6 V-1.5 C-4 0 -2.5 0.5 -2.5 1.8 V6" />
        <path d="M-5.7 -6 V-2.4 M-2.3 -6 V-2.4" />
        <path d="M3.4 -6 C5.2 -4.2 5.2 -0.5 3.4 1.2 V6 M3.4 -6 V6" />
      </g>
    );
  }
  // 4-point editorial compass sparkle
  return (
    <path
      d="M0 -6.8 L1.7 -1.7 L6.8 0 L1.7 1.7 L0 6.8 L-1.7 1.7 L-6.8 0 L-1.7 -1.7 Z"
      fill="#FBF7F0"
    />
  );
}

function LondonCartography() {
  return (
    <g className="city-map__geography" aria-hidden="true">
      {/* Subtle vintage editorial grid / meridian hairlines */}
      <g stroke="var(--rule, rgba(23,32,28,0.12))" strokeWidth="0.7" opacity="0.55">
        <line x1="160" y1="24" x2="160" y2="616" strokeDasharray="2 6" />
        <line x1="340" y1="24" x2="340" y2="616" strokeDasharray="2 6" />
        <line x1="520" y1="24" x2="520" y2="616" strokeDasharray="2 6" />
        <line x1="700" y1="24" x2="700" y2="616" strokeDasharray="2 6" />
        <line x1="860" y1="24" x2="860" y2="616" strokeDasharray="2 6" />
        <line x1="24" y1="160" x2="976" y2="160" strokeDasharray="2 6" />
        <line x1="24" y1="320" x2="976" y2="320" strokeDasharray="2 6" />
        <line x1="24" y1="480" x2="976" y2="480" strokeDasharray="2 6" />
      </g>

      {/* Delicate major arterial road strokes (Marylebone Rd, Oxford St, Piccadilly, Holborn, Strand) */}
      <g fill="none" stroke="rgba(120, 108, 86, 0.24)" strokeWidth="1.4" strokeLinecap="round">
        {/* Marylebone Rd -> Euston -> Clerkenwell -> Old St */}
        <path d="M 110 218 Q 270 198 425 204 T 680 215 T 895 224" />
        {/* Notting Hill Gate -> Bayswater -> Oxford St -> Holborn -> Cheapside */}
        <path d="M 80 288 Q 250 284 425 294 T 635 282 T 860 302" />
        {/* Piccadilly -> Shaftesbury -> Strand -> Fleet St */}
        <path d="M 355 375 Q 470 358 565 362 T 735 352" />
        {/* Regent St / Baker St / Edgware north-south avenues */}
        <path d="M 358 110 L 392 385 L 430 530" />
        <path d="M 512 160 L 502 440" />
        <path d="M 665 130 L 682 425" />
        <path d="M 795 125 L 780 435" />
      </g>

      {/* Royal Parks — muted sage botanical wash */}
      <g fill="rgba(110, 131, 117, 0.22)" stroke="rgba(110, 131, 117, 0.42)" strokeWidth="1">
        {/* Regent's Park */}
        <path d="M 365 92 C 400 78, 466 84, 480 116 C 492 145, 472 174, 434 176 C 392 178, 355 156, 356 122 C 356 106, 358 96, 365 92 Z" />
        {/* Hyde Park & Kensington Gardens */}
        <path d="M 218 338 C 258 328, 336 334, 362 356 C 374 378, 362 418, 326 426 C 282 434, 224 426, 206 398 C 194 378, 200 344, 218 338 Z" />
        {/* Serpentine Lake inside Hyde Park */}
        <path
          d="M 255 374 Q 290 386 334 394"
          fill="none"
          stroke="rgba(108, 136, 138, 0.55)"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        {/* Green Park */}
        <path d="M 388 388 L 444 378 L 436 422 L 394 426 Z" />
        {/* St James's Park */}
        <path d="M 452 414 C 475 404, 514 408, 524 424 C 520 442, 484 452, 456 444 Z" />
        {/* Battersea Park hint south of Pimlico */}
        <path d="M 295 574 C 335 562, 382 568, 392 596 C 362 612, 312 612, 295 574 Z" opacity="0.7" />
      </g>

      {/* River Thames — antique engraved water band + double bank strokes */}
      <path
        id="london-thames-path"
        d="M -20 578 C 105 564, 235 542, 335 554 C 415 564, 468 552, 502 504 C 524 472, 542 440, 594 428 C 656 414, 725 426, 788 446 C 856 468, 926 474, 1020 462"
        fill="none"
        stroke="rgba(104, 132, 132, 0.28)"
        strokeWidth="30"
        strokeLinecap="round"
      />
      <path
        d="M -20 578 C 105 564, 235 542, 335 554 C 415 564, 468 552, 502 504 C 524 472, 542 440, 594 428 C 656 414, 725 426, 788 446 C 856 468, 926 474, 1020 462"
        fill="none"
        stroke="rgba(104, 132, 132, 0.5)"
        strokeWidth="22"
        strokeLinecap="round"
      />
      <path
        d="M -20 578 C 105 564, 235 542, 335 554 C 415 564, 468 552, 502 504 C 524 472, 542 440, 594 428 C 656 414, 725 426, 788 446 C 856 468, 926 474, 1020 462"
        fill="none"
        stroke="rgba(251, 247, 240, 0.45)"
        strokeWidth="1.2"
        strokeDasharray="10 14"
      />

      {/* Bridges */}
      <g stroke="rgba(90, 82, 68, 0.45)" strokeWidth="2">
        <line x1="528" y1="448" x2="554" y2="464" />
        <line x1="604" y1="414" x2="612" y2="444" />
        <line x1="696" y1="412" x2="690" y2="442" />
        <line x1="762" y1="424" x2="752" y2="454" />
      </g>

      {/* Curved River Thames label */}
      <text
        fill="rgba(46, 72, 70, 0.72)"
        fontSize="10.5"
        fontFamily="var(--font-display, Georgia, serif)"
        fontStyle="italic"
        letterSpacing="5.5"
      >
        <textPath href="#london-thames-path" startOffset="14%">
          RIVER THAMES
        </textPath>
      </text>
      <text
        fill="rgba(46, 72, 70, 0.72)"
        fontSize="10.5"
        fontFamily="var(--font-display, Georgia, serif)"
        fontStyle="italic"
        letterSpacing="5.5"
      >
        <textPath href="#london-thames-path" startOffset="73%">
          THAMES
        </textPath>
      </text>

      {/* Park labels */}
      <g
        fill="rgba(56, 78, 64, 0.75)"
        fontSize="9.5"
        fontFamily="var(--font-display, Georgia, serif)"
        fontStyle="italic"
        textAnchor="middle"
      >
        <text x="422" y="134">Regent’s Park</text>
        <text x="285" y="370">Hyde Park</text>
        <text x="416" y="408" fontSize="8.5">Green Park</text>
        <text x="488" y="432" fontSize="8.5">St James’s</text>
      </g>

      {/* Editorial Neighborhood Labels */}
      <g
        fill="var(--ink-muted, #66706b)"
        fontSize="10.5"
        fontFamily="var(--font-body, sans-serif)"
        fontWeight="600"
        letterSpacing="2.4"
        textAnchor="middle"
        opacity="0.82"
      >
        <text x="150" y="196">NOTTING HILL</text>
        <text x="315" y="246">MARYLEBONE</text>
        <text x="385" y="348">MAYFAIR</text>
        <text x="498" y="218">FITZROVIA</text>
        <text x="515" y="392">SOHO</text>
        <text x="678" y="192">CLERKENWELL</text>
        <text x="842" y="196">SHOREDITCH</text>
        <text x="280" y="488">SOUTH KENSINGTON</text>
        <text x="418" y="518">PIMLICO</text>
        <text x="720" y="534">SOUTH BANK</text>
      </g>
    </g>
  );
}

function ParisCartography() {
  return (
    <g className="city-map__geography" aria-hidden="true">
      {/* Subtle archival grid hairlines */}
      <g stroke="var(--rule, rgba(43,31,25,0.12))" strokeWidth="0.7" opacity="0.55">
        <line x1="160" y1="24" x2="160" y2="616" strokeDasharray="2 6" />
        <line x1="340" y1="24" x2="340" y2="616" strokeDasharray="2 6" />
        <line x1="520" y1="24" x2="520" y2="616" strokeDasharray="2 6" />
        <line x1="700" y1="24" x2="700" y2="616" strokeDasharray="2 6" />
        <line x1="860" y1="24" x2="860" y2="616" strokeDasharray="2 6" />
        <line x1="24" y1="160" x2="976" y2="160" strokeDasharray="2 6" />
        <line x1="24" y1="320" x2="976" y2="320" strokeDasharray="2 6" />
        <line x1="24" y1="480" x2="976" y2="480" strokeDasharray="2 6" />
      </g>

      {/* Haussmann Grand Boulevards & Rue de Rivoli hairlines */}
      <g fill="none" stroke="rgba(130, 108, 86, 0.24)" strokeWidth="1.4" strokeLinecap="round">
        {/* Rue de Rivoli -> Faubourg Saint-Antoine */}
        <path d="M 165 360 Q 370 356 540 385 T 890 452" />
        {/* Grands Boulevards arc */}
        <path d="M 275 266 Q 450 250 618 278 T 745 435" />
        {/* Boulevard Saint-Germain (Left Bank) */}
        <path d="M 245 454 Q 405 478 585 504" />
        {/* Boulevard de Sébastopol / Magenta north-south axis */}
        <path d="M 548 110 L 535 590" />
        {/* Boulevard de Clichy / Rochechouart */}
        <path d="M 335 190 Q 470 175 615 186" />
      </g>

      {/* Parisian Gardens & Parks */}
      <g fill="rgba(116, 134, 114, 0.23)" stroke="rgba(116, 134, 114, 0.42)" strokeWidth="1">
        {/* Bois de Boulogne western edge hint */}
        <path d="M 14 255 C 62 248, 92 288, 82 355 C 74 405, 42 426, 14 420 Z" opacity="0.75" />
        {/* Jardin des Tuileries */}
        <path d="M 300 354 L 398 360 L 394 390 L 296 382 Z" />
        {/* Palais-Royal Garden rectangle */}
        <rect x="424" y="316" width="24" height="34" rx="2" />
        {/* Jardin du Luxembourg */}
        <path d="M 436 516 C 464 508, 506 514, 514 548 C 510 578, 464 584, 436 566 Z" />
        {/* Jardin des Plantes */}
        <path d="M 606 522 L 672 544 L 656 582 L 594 558 Z" />
        {/* Parc des Buttes-Chaumont subtle accent */}
        <path d="M 785 156 C 824 148, 858 172, 846 206 C 826 226, 782 216, 774 186 Z" opacity="0.7" />
      </g>

      {/* Canal Saint-Martin winding through 10e toward Bastille */}
      <path
        d="M 736 108 C 708 164, 672 214, 656 266 C 646 302, 672 370, 676 462"
        fill="none"
        stroke="rgba(104, 132, 132, 0.36)"
        strokeWidth="7.5"
        strokeLinecap="round"
      />

      {/* River Seine — passing right by the Seine boat pier (472, 412) and splitting around Île de la Cité & Île Saint-Louis */}
      <path
        id="paris-seine-path"
        d="M -20 492 C 88 452, 178 408, 286 398 C 378 390, 445 404, 496 420 C 578 446, 654 476, 738 524 C 824 574, 916 600, 1020 618"
        fill="none"
        stroke="rgba(104, 132, 132, 0.25)"
        strokeWidth="30"
        strokeLinecap="round"
      />
      <path
        d="M -20 492 C 88 452, 178 408, 286 398 C 378 390, 445 404, 496 420 C 578 446, 654 476, 738 524 C 824 574, 916 600, 1020 618"
        fill="none"
        stroke="rgba(104, 132, 132, 0.48)"
        strokeWidth="22"
        strokeLinecap="round"
      />
      {/* Widened river channel splitting around Île de la Cité & Île Saint-Louis */}
      <path
        d="M 488 416 C 524 408, 568 418, 594 434 C 618 448, 638 462, 654 474 C 626 480, 588 470, 558 458 C 524 446, 496 436, 488 416 Z"
        fill="rgba(104, 132, 132, 0.48)"
      />

      {/* Île de la Cité & Île Saint-Louis parchment islands */}
      <path
        d="M 498 421 C 524 416, 558 424, 574 436 C 556 444, 520 440, 498 428 Z"
        fill="var(--bg, #f6f1e8)"
        stroke="rgba(104, 132, 132, 0.55)"
        strokeWidth="1.2"
      />
      <path
        d="M 586 442 C 605 440, 626 449, 636 460 C 620 465, 598 459, 585 450 Z"
        fill="var(--bg, #f6f1e8)"
        stroke="rgba(104, 132, 132, 0.55)"
        strokeWidth="1.2"
      />

      {/* River Seine centerline shimmer */}
      <path
        d="M -20 492 C 88 452, 178 408, 286 398 C 365 390, 428 400, 476 413"
        fill="none"
        stroke="rgba(251, 247, 240, 0.45)"
        strokeWidth="1.2"
        strokeDasharray="10 14"
      />
      <path
        d="M 660 480 C 740 526, 840 578, 1020 618"
        fill="none"
        stroke="rgba(251, 247, 240, 0.45)"
        strokeWidth="1.2"
        strokeDasharray="10 14"
      />

      {/* Curved River Seine Label */}
      <text
        fill="rgba(46, 72, 70, 0.72)"
        fontSize="10.5"
        fontFamily="var(--font-display, Georgia, serif)"
        fontStyle="italic"
        letterSpacing="5.5"
      >
        <textPath href="#paris-seine-path" startOffset="12%">
          LA SEINE
        </textPath>
      </text>
      <text
        fill="rgba(46, 72, 70, 0.72)"
        fontSize="10.5"
        fontFamily="var(--font-display, Georgia, serif)"
        fontStyle="italic"
        letterSpacing="5.5"
      >
        <textPath href="#paris-seine-path" startOffset="73%">
          LA SEINE
        </textPath>
      </text>

      {/* Park & Island Labels */}
      <g
        fill="rgba(56, 78, 64, 0.75)"
        fontSize="9.2"
        fontFamily="var(--font-display, Georgia, serif)"
        fontStyle="italic"
        textAnchor="middle"
      >
        <text x="348" y="376">Tuileries</text>
        <text x="476" y="548">Luxembourg</text>
        <text x="536" y="432" fontSize="7.6" fill="var(--ink-muted, #7a6c62)">
          Île de la Cité
        </text>
      </g>

      {/* Editorial Neighborhood / Arrondissement Labels */}
      <g
        fill="var(--ink-muted, #7a6c62)"
        fontSize="10.2"
        fontFamily="var(--font-body, sans-serif)"
        fontWeight="600"
        letterSpacing="2.2"
        textAnchor="middle"
        opacity="0.82"
      >
        <text x="482" y="62">SAINT-OUEN</text>
        <text x="378" y="168">9e · PIGALLE</text>
        <text x="690" y="218">10e · CANAL</text>
        <text x="435" y="256">2e</text>
        <text x="366" y="328">1er</text>
        <text x="582" y="314">LE MARAIS</text>
        <text x="812" y="366">11e · CHARONNE</text>
        <text x="342" y="502">SAINT-GERMAIN</text>
      </g>
    </g>
  );
}

export const CityMap: React.FC<CityMapProps> = ({
  cityId,
  hotels,
  dinners,
  experiences,
  selectedHotelId = null,
  selectedDinnerId = null,
  selectedExperienceIds = [],
  compact = false,
  onSelectPin,
}) => {
  const [hoveredPinKey, setHoveredPinKey] = useState<string | null>(null);

  const selectedExpSet = useMemo(
    () => new Set(selectedExperienceIds),
    [selectedExperienceIds]
  );

  const allPins = useMemo<NormalizedPin[]>(() => {
    const hotelPins: NormalizedPin[] = hotels.map((h) => ({
      id: h.id,
      kind: 'hotel',
      name: h.name,
      shortName: shortenVenueName(h.name),
      neighborhood: h.mapPoint.neighborhood || h.neighborhood,
      point: h.mapPoint,
      selected: h.id === selectedHotelId,
    }));

    const dinnerPins: NormalizedPin[] = dinners.map((d) => ({
      id: d.id,
      kind: 'dinner',
      name: d.name,
      shortName: shortenVenueName(d.name),
      neighborhood: d.mapPoint.neighborhood || d.neighborhood,
      point: d.mapPoint,
      selected: d.id === selectedDinnerId,
      isBrittanyPick: d.isBrittanyPick,
    }));

    const expPins: NormalizedPin[] = experiences.map((e) => ({
      id: e.id,
      kind: 'experience',
      name: e.name,
      shortName: shortenVenueName(e.name),
      neighborhood: e.mapPoint.neighborhood || e.neighborhood,
      point: e.mapPoint,
      selected: selectedExpSet.has(e.id),
      slot: e.slot,
    }));

    return [...hotelPins, ...dinnerPins, ...expPins];
  }, [hotels, dinners, experiences, selectedHotelId, selectedDinnerId, selectedExpSet]);

  const unselectedPins = useMemo(
    () => allPins.filter((p) => !p.selected),
    [allPins]
  );

  const selectedPins = useMemo(
    () => allPins.filter((p) => p.selected),
    [allPins]
  );

  // Build ordered route arcs starting from the selected hotel
  const routeArcs = useMemo(() => {
    const selectedHotel = selectedPins.find((p) => p.kind === 'hotel');
    const selectedDinner = selectedPins.find((p) => p.kind === 'dinner');
    const friPm = selectedPins.filter(
      (p) => p.kind === 'experience' && p.slot === 'friday-afternoon'
    );
    const flexExp = selectedPins.filter(
      (p) => p.kind === 'experience' && p.slot === 'flexible'
    );
    const satAm = selectedPins.filter(
      (p) => p.kind === 'experience' && p.slot === 'saturday-morning'
    );

    const orderedStops = [
      ...(selectedHotel ? [selectedHotel] : []),
      ...friPm,
      ...flexExp,
      ...(selectedDinner ? [selectedDinner] : []),
      ...satAm,
    ];

    if (orderedStops.length < 2) return [];

    const arcs: { id: string; d: string; from: NormalizedPin; to: NormalizedPin }[] = [];
    for (let i = 0; i < orderedStops.length - 1; i++) {
      const from = orderedStops[i];
      const to = orderedStops[i + 1];
      arcs.push({
        id: `${from.id}->${to.id}`,
        d: computeQuadraticArc(from.point, to.point, i % 2 === 0 ? 1 : -1),
        from,
        to,
      });
    }
    return arcs;
  }, [selectedPins]);

  const activeHoverPin = useMemo(() => {
    if (!hoveredPinKey) return null;
    return allPins.find((p) => `${p.kind}:${p.id}` === hoveredPinKey) ?? null;
  }, [allPins, hoveredPinKey]);

  // Compute smart label positions for selected pins so labels avoid edges, pins & other labels
  const labelOffsets = useMemo(() => {
    const offsets = new Map<string, { dx: number; dy: number; anchor: 'start' | 'middle' | 'end' }>();
    const placedBoxes: { x1: number; y1: number; x2: number; y2: number }[] = [];

    const candidates: { dx: number; dy: number; anchor: 'start' | 'middle' | 'end'; bias: number }[] = [
      { dx: 0, dy: -28, anchor: 'middle', bias: 0 },
      { dx: 0, dy: 34, anchor: 'middle', bias: 2 },
      { dx: 28, dy: 0, anchor: 'start', bias: 4 },
      { dx: -28, dy: 0, anchor: 'end', bias: 4 },
      { dx: 24, dy: -24, anchor: 'start', bias: 6 },
      { dx: -24, dy: -24, anchor: 'end', bias: 6 },
      { dx: 24, dy: 30, anchor: 'start', bias: 8 },
      { dx: -24, dy: 30, anchor: 'end', bias: 8 },
    ];

    const boxesOverlap = (
      a: { x1: number; y1: number; x2: number; y2: number },
      b: { x1: number; y1: number; x2: number; y2: number },
      pad = 4
    ) => !(a.x2 + pad <= b.x1 || a.x1 - pad >= b.x2 || a.y2 + pad <= b.y1 || a.y1 - pad >= b.y2);

    selectedPins.forEach((pin) => {
      const key = `${pin.kind}:${pin.id}`;
      const estWidth = Math.max(76, pin.shortName.length * 6.9 + 20);
      const pillHalfH = 11;

      let best = candidates[0];
      let bestScore = Number.POSITIVE_INFINITY;
      let bestBox = { x1: 0, y1: 0, x2: 0, y2: 0 };

      for (const cand of candidates) {
        const localRectX =
          cand.anchor === 'start'
            ? cand.dx - 8
            : cand.anchor === 'end'
              ? cand.dx - estWidth + 8
              : cand.dx - estWidth / 2;

        const box = {
          x1: pin.point.x + localRectX,
          y1: pin.point.y + cand.dy - pillHalfH,
          x2: pin.point.x + localRectX + estWidth,
          y2: pin.point.y + cand.dy + pillHalfH,
        };

        let score = cand.bias;

        // Keep comfortably inside the archival double border (16..984 x 16..624)
        if (box.x1 < 24 || box.x2 > 976 || box.y1 < 24 || box.y2 > 616) {
          score += 5000;
        }

        // Strongly avoid overlapping ANY selected pin's medallion (including neighbors below/above)
        for (const other of selectedPins) {
          const pinBox = {
            x1: other.point.x - 20,
            y1: other.point.y - 20,
            x2: other.point.x + 20,
            y2: other.point.y + 20,
          };
          if (boxesOverlap(box, pinBox, 3)) {
            score += 1000;
          }
        }

        // Avoid overlapping already-placed selected pin labels
        for (const placed of placedBoxes) {
          if (boxesOverlap(box, placed, 5)) {
            score += 400;
          }
        }

        if (score < bestScore) {
          bestScore = score;
          best = cand;
          bestBox = box;
        }
      }

      placedBoxes.push(bestBox);
      offsets.set(key, { dx: best.dx, dy: best.dy, anchor: best.anchor });
    });

    return offsets;
  }, [selectedPins]);

  const handleActivatePin = (pin: NormalizedPin) => {
    setHoveredPinKey(`${pin.kind}:${pin.id}`);
    onSelectPin?.(pin.kind, pin.id);
  };

  const pinScale = compact ? 1.24 : 1;

  return (
    <div
      className={`city-map ${compact ? 'city-map--compact' : ''}`}
      data-city-map={cityId}
    >
      {!compact && (
        <div className="city-map__header">
          <div className="city-map__title-group">
            <span className="city-map__eyebrow">Archival Cartography</span>
            <h3 className="city-map__title">
              {cityId === 'london'
                ? 'Central London · West to East'
                : 'Paris · Right & Left Bank'}
            </h3>
          </div>
          <div className="city-map__status" aria-live="polite">
            {activeHoverPin ? (
              <span className="city-map__hover-pill">
                <span
                  className="city-map__dot"
                  style={{ backgroundColor: getKindColor(activeHoverPin.kind) }}
                />
                <strong>{activeHoverPin.name}</strong>
                <span>· {activeHoverPin.neighborhood}</span>
              </span>
            ) : (
              <span className="city-map__hint">
                {selectedPins.length > 0
                  ? `${selectedPins.length} pinned on your route · tap any marker to inspect`
                  : 'Tap any marker to explore neighbourhoods'}
              </span>
            )}
          </div>
        </div>
      )}

      <div className="city-map__stage">
        <svg
          className="city-map__svg"
          viewBox="0 0 1000 640"
          role="img"
          aria-label={`Interactive vintage editorial map of ${cityId === 'london' ? 'London' : 'Paris'} showing curated hotels, dinners, and experiences`}
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <radialGradient id={`map-vignette-${cityId}`} cx="50%" cy="46%" r="64%">
              <stop offset="0%" stopColor="rgba(255,255,255,0.22)" />
              <stop offset="78%" stopColor="rgba(184,146,74,0.04)" />
              <stop offset="100%" stopColor="rgba(23,32,28,0.11)" />
            </radialGradient>
            <filter id={`pin-shadow-${cityId}`} x="-40%" y="-40%" width="180%" height="180%">
              <feDropShadow dx="0" dy="3" stdDeviation="3.2" floodColor="#17201c" floodOpacity="0.28" />
            </filter>
          </defs>

          {/* Warm Archival Parchment Base */}
          <rect
            x="0"
            y="0"
            width="1000"
            height="640"
            fill="var(--bg-alt, #f3ece0)"
          />
          <rect
            x="0"
            y="0"
            width="1000"
            height="640"
            fill={`url(#map-vignette-${cityId})`}
          />

          {/* City-Specific Vintage Cartography */}
          {cityId === 'london' ? <LondonCartography /> : <ParisCartography />}

          {/* Dashed Walking / Transit Route Arcs starting from Selected Hotel */}
          {routeArcs.length > 0 && (
            <g className="city-map__routes" fill="none">
              {routeArcs.map((arc) => (
                <g key={arc.id}>
                  <path
                    d={arc.d}
                    stroke="rgba(251, 247, 240, 0.72)"
                    strokeWidth={compact ? 5.2 : 4.2}
                    strokeLinecap="round"
                  />
                  <path
                    className="city-map__route"
                    d={arc.d}
                    stroke="var(--primary, #1c342b)"
                    strokeWidth={compact ? 2.8 : 2.2}
                    strokeDasharray="7 7"
                    strokeLinecap="round"
                    opacity="0.88"
                  />
                </g>
              ))}
            </g>
          )}

          {/* Unselected Venue Dots (all curated venues visible in context) */}
          <g className="city-map__unselected-pins">
            {unselectedPins.map((pin) => {
              const key = `${pin.kind}:${pin.id}`;
              const isHovered = hoveredPinKey === key;
              const dotColor = getKindColor(pin.kind);
              return (
                <g
                  key={key}
                  className={`city-map__pin city-map__pin--${pin.kind} ${isHovered ? 'is-hovered' : ''}`}
                  transform={`translate(${pin.point.x}, ${pin.point.y})`}
                  role="button"
                  tabIndex={0}
                  aria-label={`${pin.name} (${getKindLabel(pin.kind)}, ${pin.neighborhood})`}
                  style={{ cursor: onSelectPin ? 'pointer' : 'default' }}
                  onMouseEnter={() => setHoveredPinKey(key)}
                  onMouseLeave={() => setHoveredPinKey((prev) => (prev === key ? null : prev))}
                  onFocus={() => setHoveredPinKey(key)}
                  onBlur={() => setHoveredPinKey((prev) => (prev === key ? null : prev))}
                  onClick={() => handleActivatePin(pin)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleActivatePin(pin);
                    }
                  }}
                >
                  {/* Generous invisible iPad touch target */}
                  <circle r={compact ? 24 : 20} fill="transparent" />
                  {isHovered && (
                    <circle
                      r={13 * pinScale}
                      fill={dotColor}
                      opacity="0.18"
                    />
                  )}
                  <circle
                    r={(isHovered ? 7.5 : 5.6) * pinScale}
                    fill={isHovered ? dotColor : 'var(--surface, #fffdf9)'}
                    stroke={dotColor}
                    strokeWidth={isHovered ? 2.2 : 2}
                    opacity={isHovered ? 1 : 0.85}
                  />
                  {!isHovered && (
                    <circle r={2.2 * pinScale} fill={dotColor} opacity="0.9" />
                  )}
                </g>
              );
            })}
          </g>

          {/* Selected Venue Pins (prominent animated medallions + labels) */}
          <g className="city-map__selected-pins">
            {selectedPins.map((pin) => {
              const key = `${pin.kind}:${pin.id}`;
              const color = getKindColor(pin.kind);
              const offset = labelOffsets.get(key) ?? { dx: 0, dy: -26, anchor: 'middle' as const };
              const estWidth = Math.max(76, pin.shortName.length * 6.9 + 20);
              const rectX =
                offset.anchor === 'start'
                  ? offset.dx - 8
                  : offset.anchor === 'end'
                    ? offset.dx - estWidth + 8
                    : offset.dx - estWidth / 2;

              return (
                <g
                  key={key}
                  className={`city-map__pin city-map__pin--selected city-map__pin--${pin.kind}`}
                  transform={`translate(${pin.point.x}, ${pin.point.y})`}
                  role="button"
                  tabIndex={0}
                  aria-label={`Selected ${getKindLabel(pin.kind)}: ${pin.name} in ${pin.neighborhood}`}
                  style={{ cursor: onSelectPin ? 'pointer' : 'default' }}
                  onMouseEnter={() => setHoveredPinKey(key)}
                  onMouseLeave={() => setHoveredPinKey((prev) => (prev === key ? null : prev))}
                  onFocus={() => setHoveredPinKey(key)}
                  onBlur={() => setHoveredPinKey((prev) => (prev === key ? null : prev))}
                  onClick={() => handleActivatePin(pin)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleActivatePin(pin);
                    }
                  }}
                >
                  {/* Generous iPad touch target */}
                  <circle r={26} fill="transparent" />

                  {/* Animated pulse halo */}
                  <circle
                    className="city-map__pin-pulse"
                    r={18 * pinScale}
                    fill="none"
                    stroke={color}
                    strokeWidth="2"
                    opacity="0.45"
                  />

                  {/* Sculpted medallion pin */}
                  <g
                    transform={`scale(${pinScale})`}
                    filter={`url(#pin-shadow-${cityId})`}
                  >
                    <circle r="15.5" fill="#FBF7F0" />
                    <circle r="13.5" fill={color} />
                    <circle
                      r="11.4"
                      fill="none"
                      stroke="rgba(251, 247, 240, 0.35)"
                      strokeWidth="0.9"
                    />
                    <PinGlyph kind={pin.kind} />
                  </g>

                  {/* Crisp editorial callout pill */}
                  {!compact && (
                    <g transform={`translate(0, ${offset.dy})`} pointerEvents="none">
                      <rect
                        x={rectX}
                        y={-11}
                        width={estWidth}
                        height={22}
                        rx="4"
                        fill="rgba(255, 253, 249, 0.94)"
                        stroke={color}
                        strokeWidth="1"
                      />
                      <text
                        x={offset.dx}
                        y={3.5}
                        textAnchor={offset.anchor}
                        fill="var(--ink, #17201c)"
                        fontSize="11"
                        fontWeight="600"
                        fontFamily="var(--font-body, sans-serif)"
                      >
                        {pin.shortName}
                      </text>
                    </g>
                  )}
                </g>
              );
            })}
          </g>

          {/* Hover Tooltip for Unselected Pin (when not compact) */}
          {!compact && activeHoverPin && !activeHoverPin.selected && (
            <g
              className="city-map__tooltip"
              transform={`translate(${Math.min(840, Math.max(160, activeHoverPin.point.x))}, ${
                activeHoverPin.point.y < 95
                  ? activeHoverPin.point.y + 30
                  : activeHoverPin.point.y - 26
              })`}
              pointerEvents="none"
            >
              <rect
                x={-Math.max(82, activeHoverPin.shortName.length * 4 + 28)}
                y={-15}
                width={Math.max(164, activeHoverPin.shortName.length * 8 + 56)}
                height={30}
                rx="4"
                fill="var(--primary, #1c342b)"
                opacity="0.96"
              />
              <text
                x="0"
                y="4"
                textAnchor="middle"
                fill="#FBF7F0"
                fontSize="11.5"
                fontWeight="500"
                fontFamily="var(--font-body, sans-serif)"
              >
                {activeHoverPin.shortName} · {activeHoverPin.neighborhood}
              </text>
            </g>
          )}

          {/* Subtle Engraved Compass Rose (bottom-left) */}
          {!compact && (
            <g
              className="city-map__compass"
              transform="translate(66, 574)"
              opacity="0.72"
              aria-hidden="true"
            >
              <circle
                r="22"
                fill="rgba(251, 247, 240, 0.55)"
                stroke="var(--accent, #b8924a)"
                strokeWidth="0.9"
              />
              <circle
                r="17"
                fill="none"
                stroke="var(--accent, #b8924a)"
                strokeWidth="0.5"
                strokeDasharray="2 3"
              />
              <path
                d="M0 -15 L3.2 -3.2 L15 0 L3.2 3.2 L0 15 L-3.2 3.2 L-15 0 L-3.2 -3.2 Z"
                fill="none"
                stroke="var(--accent-deep, #8e6d31)"
                strokeWidth="0.9"
              />
              <path d="M0 -15 L3.2 -3.2 L0 0 Z" fill="var(--accent-deep, #8e6d31)" />
              <text
                x="0"
                y="-26"
                textAnchor="middle"
                fontSize="9"
                fontFamily="var(--font-mono, monospace)"
                fill="var(--ink-muted, #66706b)"
                letterSpacing="1"
              >
                N
              </text>
            </g>
          )}

          {/* Archival Double Border Frame */}
          <rect
            x="10"
            y="10"
            width="980"
            height="620"
            fill="none"
            stroke="var(--rule-brass, rgba(184,146,74,0.55))"
            strokeWidth="1.2"
            pointerEvents="none"
          />
          <rect
            x="16"
            y="16"
            width="968"
            height="608"
            fill="none"
            stroke="var(--rule, rgba(23,32,28,0.16))"
            strokeWidth="0.75"
            pointerEvents="none"
          />
        </svg>
      </div>

      {/* Subtle Editorial Legend */}
      <div className="city-map__legend" aria-label="Map legend">
        <span className="city-map__legend-item">
          <span
            className="city-map__legend-swatch city-map__legend-swatch--hotel"
            style={{ backgroundColor: 'var(--kind-hotel, #1c342b)' }}
          />
          <span>Suite (H)</span>
        </span>
        <span className="city-map__legend-item">
          <span
            className="city-map__legend-swatch city-map__legend-swatch--dinner"
            style={{ backgroundColor: 'var(--kind-dinner, #7c2329)' }}
          />
          <span>Dinner</span>
        </span>
        <span className="city-map__legend-item">
          <span
            className="city-map__legend-swatch city-map__legend-swatch--experience"
            style={{ backgroundColor: 'var(--kind-experience, #b8924a)' }}
          />
          <span>Moments</span>
        </span>
        {!compact && (
          <span className="city-map__legend-item city-map__legend-item--route">
            <span className="city-map__legend-dash" />
            <span>Curated Route</span>
          </span>
        )}
      </div>
    </div>
  );
};

export default CityMap;
