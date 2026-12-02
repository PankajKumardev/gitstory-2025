import { memo } from 'react';

// Each repository gets the same cover in the shortlist and its solo reveal.
export const ProjectArtwork = memo(function ProjectArtwork({ name }: { name: string }) {
  let hash = 2166136261;
  for (const c of name) hash = Math.imul(hash ^ c.charCodeAt(0), 16777619) >>> 0;
  const palette = [['#15243b','#9bc4ed'],['#281c21','#e5afb2'],['#242316','#dbcb93'],['#142825','#b2d1c3']];
  const [paper, ink] = palette[hash % palette.length];
  const phase = (hash % 360) * Math.PI / 180;
  const lobes = 2 + hash % 4;
  return <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="repo-art">
    <rect width="320" height="200" fill={paper} />
    <g transform={`translate(159 99) rotate(${hash % 80 - 40})`} fill="none" stroke={ink} strokeWidth=".95">
      {Array.from({ length: 65 }, (_, i) => {
        const t = i / 64;
        const points = Array.from({length: 145}, (_, j) => {
          const a = j * Math.PI / 72;
          const r = 62 + 17 * Math.cos(lobes * a + phase + t * 4);
          const x = r * Math.cos(a) * (1.25 - .28 * t) + 37 * (t - .5);
          const y = r * Math.sin(a) * (.35 + .5 * t) + 45 * (t - .5);
          return x.toFixed(1) + ',' + y.toFixed(1);
        });
        return <polygon key={i} points={points.join(' ')} opacity={.48 + .48 * t} />;
      })}
    </g>
  </svg>;
});
