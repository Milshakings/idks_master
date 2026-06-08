// src/components/icons/pink-character-mascot.tsx
import type { SVGProps } from 'react';

export function PinkCharacterMascot(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 200 200"
      aria-labelledby="pinkMascotTitle"
      role="img"
      {...props}
    >
      <title id="pinkMascotTitle">Friendly Pink Character Mascot</title>
      <g transform="translate(100 100)">
        {/* Limbs - drawn first to be behind the body */}
        {/* Left Arm (viewer's left, raised) */}
        <path d="M -45 -25 Q -75 -55 -95 -45" stroke="hsl(var(--primary))" fill="none" strokeWidth="12" strokeLinecap="round" />
        {/* Right Arm (viewer's right, outward) */}
        <path d="M 50 15 Q 85 25 95 0" stroke="hsl(var(--primary))" fill="none" strokeWidth="12" strokeLinecap="round" />
        {/* Left Leg (viewer's left, stepping) */}
        <path d="M -35 65 Q -60 95 -50 105" stroke="hsl(var(--primary))" fill="none" strokeWidth="12" strokeLinecap="round" />
        {/* Right Leg (viewer's right, bent) */}
        <path d="M 25 60 Q 55 85 75 70" stroke="hsl(var(--primary))" fill="none" strokeWidth="12" strokeLinecap="round" />

        {/* Body - rounded, slightly irregular */}
        <path
          d="M 0 -70 
             C 40 -70, 60 -50, 65 -20
             C 70 10, 50 50, 40 70
             C 20 80, -20 80, -40 70
             C -50 50, -70 10, -65 -20
             C -60 -50, -40 -70, 0 -70 Z"
          fill="hsl(var(--primary))"
        />
        
        {/* Face */}
        {/* Left Eye (closed, happy) */}
        <path d="M -35 -10 Q -22.5 -0 -10 -10" stroke="hsl(var(--foreground))" fill="none" strokeWidth="5" strokeLinecap="round" />
        {/* Right Eye (closed, happy) */}
        <path d="M 10 -10 Q 22.5 -0 35 -10" stroke="hsl(var(--foreground))" fill="none" strokeWidth="5" strokeLinecap="round" />
        {/* Mouth (smiling) */}
        <path d="M -15 20 Q 0 30 15 20" stroke="hsl(var(--foreground))" fill="none" strokeWidth="5" strokeLinecap="round" />
      </g>
    </svg>
  );
}
