type Pt = [number, number];
interface Spec { left: Pt[]; lines: Pt[][]; stitch: Pt[][]; centre: string[] }

/** Technical flat drawings: the product visual used until photography exists. */
const SPECS: Record<string, Spec> = {
  tee: {
    left: [[172, 66], [148, 76], [84, 112], [52, 178], [86, 196], [124, 158], [128, 408], [200, 408]],
    lines: [[[148, 76], [124, 158]]],
    stitch: [[[128, 394], [200, 394]], [[60, 168], [92, 186]]],
    centre: ['M172 66 Q200 108 228 66', 'M172 66 Q200 80 228 66'],
  },
  jacket: {
    left: [[178, 58], [150, 68], [94, 92], [64, 300], [98, 308], [122, 150], [124, 424], [200, 424]],
    lines: [[[132, 300], [136, 372], [172, 372], [172, 300], [132, 300]], [[66, 286], [100, 294]]],
    stitch: [[[124, 210], [200, 210]], [[130, 410], [200, 410]]],
    centre: ['M178 58 L172 36 Q200 28 228 36 L222 58', 'M200 44 V424', 'M196 52 h8 v10 h-8 z'],
  },
  trouser: {
    left: [[142, 56], [134, 112], [124, 260], [114, 452], [180, 452], [192, 196], [200, 184]],
    lines: [[[142, 76], [200, 76]], [[142, 92], [160, 108], [166, 134]]],
    stitch: [[[114, 436], [180, 436]], [[150, 270], [146, 436]]],
    centre: ['M200 56 V184'],
  },
  short: {
    left: [[142, 56], [134, 112], [128, 210], [122, 310], [184, 310], [192, 196], [200, 184]],
    lines: [[[142, 76], [200, 76]], [[142, 92], [160, 108], [166, 134]]],
    stitch: [[[122, 296], [184, 296]]],
    centre: ['M200 56 V184'],
  },
  crew: {
    left: [[172, 62], [148, 72], [90, 98], [54, 350], [92, 358], [122, 176], [126, 410], [200, 410]],
    lines: [[[126, 388], [200, 388]], [[56, 330], [90, 338]]],
    stitch: [[[148, 72], [122, 176]]],
    centre: ['M170 62 Q200 106 230 62', 'M174 66 Q200 98 226 66'],
  },
  overshirt: {
    left: [[180, 56], [152, 68], [90, 94], [60, 330], [96, 338], [120, 160], [122, 404], [200, 404]],
    lines: [[[136, 196], [136, 244], [172, 244], [172, 196], [136, 196]], [[62, 316], [96, 324]]],
    stitch: [[[122, 390], [200, 390]]],
    centre: ['M180 56 L162 90 L200 114 L238 90 L220 56 Q200 68 180 56', 'M200 114 V404', 'M200 150 h0.1 M200 200 h0.1 M200 250 h0.1 M200 300 h0.1 M200 350 h0.1'],
  },
};

const mirror = (pts: Pt[]): Pt[] => pts.map(([x, y]) => [400 - x, y]);
const poly = (pts: Pt[]) => 'M' + pts.map((p) => p.join(' ')).join(' L');

export function TechFlat({ type, className }: { type: string; className?: string }) {
  const spec = SPECS[type] ?? SPECS.tee!;
  const right = mirror(spec.left).reverse().slice(1);
  const outline = poly([...spec.left, ...right]) + ' Z';
  const xs = spec.left.map((p) => p[0]);
  const ys = spec.left.map((p) => p[1]);
  const minX = Math.min(...xs), maxX = 400 - minX, minY = Math.min(...ys, 36), maxY = Math.max(...ys);
  const dimY = minY - 18, dimX = maxX + 24;

  return (
    <svg viewBox="0 0 400 500" role="img" aria-label={`Technical drawing, ${type}`} className={className} fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" strokeLinecap="round">
      <g className="flat">
        <path d={outline} pathLength={1} />
        {spec.lines.map((l, i) => <path key={`l${i}`} d={poly(l)} pathLength={1} />)}
        {spec.lines.map((l, i) => <path key={`m${i}`} d={poly(mirror(l))} pathLength={1} />)}
        {spec.centre.map((d, i) => <path key={`c${i}`} d={d} pathLength={1} />)}
        {spec.stitch.map((l, i) => <path key={`s${i}`} className="stitch" opacity="0.6" d={poly(l)} />)}
        {spec.stitch.map((l, i) => <path key={`t${i}`} className="stitch" opacity="0.6" d={poly(mirror(l))} />)}
      </g>
      <g strokeWidth="0.7" opacity="0.55">
        <path d={`M${minX} ${dimY} H${maxX} M${minX} ${dimY - 4} V${dimY + 4} M${maxX} ${dimY - 4} V${dimY + 4}`} />
        <path d={`M${dimX} ${minY} V${maxY} M${dimX - 4} ${minY} H${dimX + 4} M${dimX - 4} ${maxY} H${dimX + 4}`} />
        <text x={200} y={dimY - 6} textAnchor="middle" fontSize="9" fill="currentColor" stroke="none" fontFamily="var(--font-mono)">A</text>
        <text x={dimX + 8} y={(minY + maxY) / 2} fontSize="9" fill="currentColor" stroke="none" fontFamily="var(--font-mono)">B</text>
      </g>
    </svg>
  );
}
