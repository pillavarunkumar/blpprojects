/** Line drawings for the steps. Every line draws itself, in order, when the step arrives. */
type Line = [d: string, gold?: 1];
const box = (x: number, y: number, w: number, h: number, r = 0) => (r ? `M${x + r} ${y}h${w - 2 * r}q${r} 0 ${r} ${r}v${h - 2 * r}q0 ${r}-${r} ${r}h-${w - 2 * r}q-${r} 0-${r}-${r}v-${h - 2 * r}q0-${r} ${r}-${r}Z` : `M${x} ${y}h${w}v${h}h-${w}Z`);
const circle = (x: number, y: number, r: number) => `M${x} ${y - r}a${r} ${r} 0 1 1 0 ${2 * r}a${r} ${r} 0 1 1 0-${2 * r}`;
const ticks = (x: number, y: number, n: number, gap: number) => Array.from({ length: n }, (_, i) => `M${x + i * gap} ${y}v${i % 4 ? -6 : -11}`).join("");

const DRAWINGS: Record<string, Line[]> = {
  // A plot marked out with pegs, and a tape running along its front.
  "Talk to us": [
    ["M52 128 120 66h132l-26 62Z"], ["M52 128v-15M120 66V51M252 66V51M226 128v-15"],
    ["M120 51 100 58l20 6M252 51l20 6-20 7", 1],
    ["M110 112 140 84h62l-11 28Z", 1], ["M150 98h28", 1],
    [box(212, 146, 62, 58, 14)], [circle(243, 175, 16)], [circle(243, 175, 5), 1],
    ["M212 198H46v-13h166"], ["M46 180v24"], [ticks(58, 198, 14, 11), 1],
  ],
  // A floor plan on the board, with a compass drawing the door.
  Design: [
    [box(36, 42, 176, 148, 6)], ["M54 60h140v112H54Z"], ["M120 60v44M120 128v44M120 116H54M156 116h38"],
    ["M120 104a24 24 0 0 1 24 24h-24", 1], ["M64 70h34v20H64ZM64 78h34", 1], ["M160 70h24v32h-24Z", 1], [circle(86, 146, 11), 1], ["M152 152h32v10h-32Z", 1],
    [circle(260, 62, 8)], ["M260 54V40"], ["M256 69 230 176l-1 15 8-12 24-108"], ["M264 69 290 176l1 15-8-12-23-104"], ["M244 122q16 9 32 0", 1],
  ],
  // A quote: the work, line by line, with a pen ready to sign.
  "Clear quote": [
    [box(66, 32, 132, 176, 8)], ["M86 58h50"], ["M86 84h46M86 102h38M86 120h46"], ["M158 84h20M158 102h20M158 120h20", 1], ["M86 138h92"], [box(146, 148, 32, 16, 4), 1],
    ["M86 186q7-16 13-1t13-3 12 1 16-4", 1], ["M250 62 212 160l-3 24 18-16 38-98Z"], ["M212 160l15 8"], ["M245 75l15 7", 1],
  ],
  // The frame going up, floor by floor.
  Build: [
    ["M32 200h256"], [box(62, 124, 10, 76)], [box(124, 124, 10, 76)], [box(186, 124, 10, 76)], [box(50, 114, 158, 10)], [box(62, 70, 10, 44)], [box(124, 70, 10, 44)], [box(50, 60, 96, 10)],
    ["M65 60V46M69 60V46M127 60V46M131 60V46M189 114v-14M193 114v-14", 1], ["M72 188h52M72 176h52M72 164h52M72 152h28M98 200v-12M85 188v-12M111 188v-12M98 176v-12M85 164v-12", 1],
    ["M220 200l18-100M234 200l18-100"], ["M223 184h14M226 168h14M229 152h14M232 136h14M235 120h14"], ["M256 200q14-32 28 0", 1],
  ],
  // The finished house and its keys.
  Handover: [
    ["M28 196h264"], ["M66 196V108h116v88"], ["M54 108h142l-8-13H62Z"], ["M98 95V54h104v53"], ["M88 54h126l-8-12H96Z"], ["M182 124h46v72"],
    [box(80, 128, 34, 30), 1], ["M97 128v30", 1], [box(130, 132, 30, 64)], ["M152 164v5", 1], [box(114, 66, 30, 28), 1], [box(158, 66, 30, 28), 1], ["M129 66v28M173 66v28", 1],
    ["M194 196v-13h22v13M205 183v-13h22M194 183h33", 1],
    [circle(262, 116, 15)], [circle(262, 111, 4), 1], ["M262 131v42M262 160h11M262 171h9"],
  ],
};
export function Sketch({ of, className }: { of: string; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 320 240" fill="none" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" className={className}>
      {DRAWINGS[of]?.map(([d, gold], i) => <path key={i} d={d} pathLength={1} className="sketch-line" stroke={gold ? "var(--gold-line)" : "var(--heading)"} style={{ "--i": i } as React.CSSProperties} />)}
    </svg>
  );
}
