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
    { radius: 200, fontSize: 36, opacity: 1 },
    { radius: 165, fontSize: 30, opacity: 0.9 },
    { radius: 135, fontSize: 25, opacity: 0.8 },
    { radius: 110, fontSize: 21, opacity: 0.7 },
    { radius: 88, fontSize: 17, opacity: 0.6 },
    { radius: 70, fontSize: 14, opacity: 0.5 },
    { radius: 55, fontSize: 12, opacity: 0.4 },
    { radius: 42, fontSize: 10, opacity: 0.3 },
    { radius: 31, fontSize: 8, opacity: 0.2 },
  ];

  // Calculate repetitions based on the largest (outermost) circle
  const calculateRepetitions = () => {
    if (!text) return 4;
    
    const largestCircle = circles[0];
    const circumference = 2 * Math.PI * largestCircle.radius;
    
    // Rough estimate of text width (will be refined in CircularText)
    const estimatedCharWidth = largestCircle.fontSize * 0.6;
    const estimatedTextWidth = text.length * estimatedCharWidth;
    const spacingWidth = estimatedCharWidth * 0.5;
    const fullTextWidth = estimatedTextWidth + spacingWidth;
    
    const maxRepetitions = Math.floor(circumference / fullTextWidth);
    let repetitions = Math.max(4, Math.min(6, maxRepetitions));
    
    // Force to even number
    if (repetitions % 2 !== 0) {
      repetitions = Math.max(4, repetitions - 1);
    }
    
    return repetitions;
  };

  const repetitions = calculateRepetitions();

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
            repetitions={repetitions}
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
