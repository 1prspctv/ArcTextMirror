import { useState, useEffect } from 'react';
import CircularText from './CircularText';

interface InfinityMirrorProps {
  text: string;
  animate?: boolean;
  animationSpeed?: number;
  color?: string;
}

export default function InfinityMirror({ 
  text, 
  animate = false, 
  animationSpeed = 1,
  color = '#1434CB'
}: InfinityMirrorProps) {
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    if (!animate) return;

    const interval = setInterval(() => {
      setRotation((prev) => (prev + 0.01 * animationSpeed) % (Math.PI * 2));
    }, 16);

    return () => clearInterval(interval);
  }, [animate, animationSpeed]);

  const circles = [
    { radius: 200, fontSize: 48, opacity: 1 },
    { radius: 160, fontSize: 38, opacity: 0.85 },
    { radius: 125, fontSize: 30, opacity: 0.7 },
    { radius: 95, fontSize: 23, opacity: 0.55 },
    { radius: 70, fontSize: 17, opacity: 0.4 },
    { radius: 50, fontSize: 13, opacity: 0.3 },
    { radius: 35, fontSize: 10, opacity: 0.2 },
  ];

  // Calculate separator line positions (midpoints between circles)
  const separatorLines = [];
  for (let i = 0; i < circles.length - 1; i++) {
    const radius = (circles[i].radius + circles[i + 1].radius) / 2;
    separatorLines.push(radius);
  }

  const maxRadius = circles[0].radius + circles[0].fontSize;

  return (
    <div className="relative w-full h-full min-h-[500px] flex items-center justify-center">
      {/* SVG for separator circles */}
      <svg 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        width={maxRadius * 2}
        height={maxRadius * 2}
        style={{ pointerEvents: 'none' }}
      >
        {separatorLines.map((radius, index) => (
          <circle
            key={index}
            cx={maxRadius}
            cy={maxRadius}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="0.5"
            opacity="0.3"
            className="text-foreground"
          />
        ))}
      </svg>

      {text ? (
        circles.map((circle, index) => (
          <CircularText
            key={index}
            text={text}
            radius={circle.radius}
            fontSize={circle.fontSize}
            opacity={circle.opacity}
            rotation={rotation}
            mirrored={index % 2 === 1}
            color={color}
          />
        ))
      ) : (
        <p className="text-muted-foreground text-lg" data-testid="text-placeholder">
          Start typing to create your infinity mirror...
        </p>
      )}
    </div>
  );
}
