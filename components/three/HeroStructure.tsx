'use client';

import { useCallback, useState } from 'react';
import Scene3D from './Scene3D';

/**
 * Drop-in backdrop for the existing hero. It positions itself absolutely and
 * sits behind the copy, so the hero section only needs `relative` and its
 * text needs to be above z-0.
 *
 * The gradient below the canvas is not a placeholder — it is what mobile and
 * reduced-motion visitors actually see, so it has to stand on its own.
 */
export default function HeroStructure() {
  const [built, setBuilt] = useState(false);
  const onHandle = useCallback(() => setBuilt(true), []);
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20"
        style={{
          background: `
            radial-gradient(58% 50% at 70% 42%, rgba(200,164,92,.15), rgba(0,0,0,0) 68%),
            repeating-linear-gradient(180deg, rgba(200,164,92,.045) 0 1px, rgba(0,0,0,0) 1px 15px),
            linear-gradient(180deg,#08201a 0%,#061710 100%)`,
        }}
      />
      {/* Blueprint: a structure drawn in thin gold rules on arrival (SVG/CSS, instant).
          Once the browser is idle the 3D tower loads, builds itself and the blueprint fades.
          Reduced-motion and no-WebGL visitors keep the blueprint. */}
      <svg
        aria-hidden="true"
        className={`hero-frame pointer-events-none absolute inset-0 -z-10 h-full w-full${built ? ' is-built' : ''}`}
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMax slice"
      >
        <g fill="none" stroke="#c8a45c" strokeWidth="1" vectorEffect="non-scaling-stroke">
          {Array.from({ length: 9 }, (_, i) => {
            const y = 760 - i * 70;
            const inset = i * 14;
            return (
              <line
                key={`f${i}`}
                className="hf-floor"
                pathLength={1}
                x1={360 + inset}
                x2={840 - inset}
                y1={y}
                y2={y}
                style={{ animationDelay: `${0.15 + i * 0.12}s` }}
              />
            );
          })}
          {[0, 1, 2, 3, 4, 5, 6].map((i) => {
            const xb = 360 + i * 80;
            const xt = 472 + i * 42.7;
            return (
              <line
                key={`c${i}`}
                className="hf-col"
                pathLength={1}
                x1={xb}
                y1={760}
                x2={xt}
                y2={200}
                style={{ animationDelay: `${1 + i * 0.08}s` }}
              />
            );
          })}
        </g>
      </svg>
      <Scene3D variant="structure" defer onHandle={onHandle} className="absolute inset-0 -z-10 overflow-hidden" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'linear-gradient(180deg,rgba(6,23,16,.45),rgba(6,23,16,.12) 45%,#061710)',
        }}
      />
      {/* wide screens: angle the scrim so the copy column stays legible */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 hidden lg:block"
        style={{
          background:
            'linear-gradient(96deg,#061710 2%,rgba(6,23,16,.85) 30%,rgba(6,23,16,.05) 56%,rgba(6,23,16,0) 70%)',
        }}
      />
    </>
  );
}
