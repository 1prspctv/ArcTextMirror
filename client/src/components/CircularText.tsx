import { useEffect, useRef } from 'react';

interface CircularTextProps {
  text: string;
  radius: number;
  fontSize: number;
  opacity: number;
  rotation?: number;
  mirrored?: boolean;
  color?: string;
}

export default function CircularText({ 
  text, 
  radius, 
  fontSize, 
  opacity, 
  rotation = 0, 
  mirrored = false,
  color = 'hsl(280 80% 65%)'
}: CircularTextProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const size = (radius + fontSize) * 2;
    
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    canvas.style.width = `${size}px`;
    canvas.style.height = `${size}px`;
    
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, size, size);

    const centerX = size / 2;
    const centerY = size / 2;

    if (!text) return;

    const repetitions = Math.max(3, Math.min(4, Math.ceil(60 / text.length)));
    const fullText = (text + '  ').repeat(repetitions);
    const totalAngle = Math.PI * 2;
    const angleStep = totalAngle / fullText.length;

    ctx.font = `500 ${fontSize}px 'DM Sans', 'Inter', sans-serif`;
    ctx.fillStyle = `${color} / ${opacity})`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.letterSpacing = '0.02em';

    const direction = mirrored ? -1 : 1;

    for (let i = 0; i < fullText.length; i++) {
      const char = fullText[i];
      const angle = i * angleStep * direction + rotation;
      
      const x = centerX + radius * Math.cos(angle - Math.PI / 2);
      const y = centerY + radius * Math.sin(angle - Math.PI / 2);

      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      if (mirrored) {
        ctx.scale(-1, 1);
      }
      ctx.fillText(char, 0, 0);
      ctx.restore();
    }
  }, [text, radius, fontSize, opacity, rotation, mirrored, color]);

  const size = (radius + fontSize) * 2;

  return (
    <canvas
      ref={canvasRef}
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
      style={{ width: size, height: size }}
    />
  );
}
