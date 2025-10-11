import { useState, useEffect } from 'react';
import CircularText from './CircularText';

interface InfinityMirrorProps {
  text: string;
  animate?: boolean;
  animationSpeed?: number;
  color?: string;
  secondaryColor?: string;
}

export default function InfinityMirror({ 
  text, 
  animate = false, 
  animationSpeed = 1,
  color = '#1434CB',
  secondaryColor = '#FFFFFF'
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

  return (
    <div className="relative w-full h-full min-h-[500px] flex items-center justify-center">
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
            secondaryColor={secondaryColor}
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
