'use client'

import { useState, type PointerEvent } from 'react';
import { SlideLayout } from '../SlideLayout';
import { GitStoryData } from '../../types';

function hourLabel(hour: number) {
  return `${hour % 12 || 12}:00 ${hour < 12 ? 'AM' : 'PM'}`;
}

export function ProductivitySlide({ data }: { data: GitStoryData }) {
  const { peakHour, hourlyEvents } = data.productivity;
  const [selected, setSelected] = useState<number | null>(null);
  const hour = selected ?? peakHour;
  const peakCount = hourlyEvents ? Math.max(0, ...hourlyEvents) : undefined;
  const available = peakCount !== 0;
  const count = hourlyEvents?.[hour];
  const angle = hour * Math.PI / 12;
  const hand = { x: 120 + 67 * Math.sin(angle), y: 120 - 67 * Math.cos(angle) };
  const detail = count === undefined ? '' : `${count} sampled ${count === 1 ? 'event' : 'events'}`;

  function inspectDial(event: PointerEvent<HTMLDivElement>) {
    if (!hourlyEvents || !available) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - bounds.left - bounds.width / 2;
    const y = event.clientY - bounds.top - bounds.height / 2;
    if (Math.hypot(x, y) < bounds.width * .12) return;
    setSelected((Math.round(Math.atan2(x, -y) * 12 / Math.PI) + 24) % 24);
  }

  return <SlideLayout gradientStart="#475569" gradientEnd="#111827">
    <section className="story-scene zone-scene">
      <div className="zone-dial" aria-hidden="true" data-story-inspect={hourlyEvents && available ? true : undefined}
        onPointerMove={inspectDial} onPointerDown={inspectDial}
        onPointerLeave={() => setSelected(null)}>
        <svg viewBox="0 0 240 240">
          <circle className="dial-rim" cx="120" cy="120" r="102" />
          <circle className="dial-orbit" cx="120" cy="120" r="69" />
          {Array.from({length: 24}, (_, h) => {
            const weight = peakCount ? (hourlyEvents?.[h] ?? 0) / peakCount : 0;
            return <line key={h} x1="120" x2="120" y1="31" y2={37 + 17 * weight}
              transform={`rotate(${h * 15} 120 120)`}
              className={h === hour && available ? 'dial-tick selected' : 'dial-tick'}
              strokeWidth={h % 6 === 0 ? 2.5 : 1.6} />;
          })}
          {available && <g className="zone-hand">
            <line x1="120" y1="120" x2={hand.x} y2={hand.y} />
            <circle cx={hand.x} cy={hand.y} r="4" /><circle cx="120" cy="120" r="3" />
          </g>}
          <g className="dial-label"><text x="120" y="14">00</text><text x="230" y="124">06</text><text x="120" y="236">12</text><text x="10" y="124">18</text></g>
        </svg>
      </div>
      <div className="zone-details">
        <p className="scene-label">The Zone · local time</p>
        <h1 className="scene-heading">{available ? hourLabel(hour) : 'A quiet clock.'}</h1>
        <p className="zone-readout">{available ? [hour === peakHour ? 'Peak hour' : 'Selected hour', detail].filter(Boolean).join(' · ') : 'No timed events available.'}</p>
        {hourlyEvents && available && <div className="hour-scrubber" data-story-inspect>
          <label htmlFor="zone-hour">Explore the hours</label>
          <input id="zone-hour" type="range" min="0" max="23" value={hour} aria-valuetext={`${hourLabel(hour)}, ${detail}`}
            onChange={e => setSelected(Number(e.target.value))}
            onPointerMove={e => {
              if (e.pointerType !== 'mouse' || e.buttons !== 0) return;
              const box = e.currentTarget.getBoundingClientRect();
              setSelected(Math.max(0, Math.min(23, Math.round(23 * (e.clientX - box.left) / box.width))));
            }}
            onPointerLeave={e => { if (document.activeElement !== e.currentTarget) setSelected(null); }}
            onBlur={() => setSelected(null)} />
          <div className="hour-axis" aria-hidden="true"><span>00h</span><span>12h</span><span>23h</span></div>
        </div>}
        <div className="zone-persona"><p className="scene-label">Your developer title</p><h2>{data.archetype}</h2>{data.roleNote && <p className="role-note">{data.roleNote}</p>}</div>
      </div>
    </section>
  </SlideLayout>;
}
