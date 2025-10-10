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
  color = '#1434CB'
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

    // Set font first to measure text accurately
    ctx.font = `600 ${fontSize}px 'Open Sans', sans-serif`;
    
    // Measure the actual width of the text with proper kerning
    const textMetrics = ctx.measureText(text);
    const textWidth = textMetrics.width;
    
    // Calculate circumference and spacing
    const circumference = 2 * Math.PI * radius;
    const spacingWidth = fontSize * 1.5; // Space between repetitions
    const fullTextWidth = textWidth + spacingWidth;
    
    // Calculate how many times we can fit the text around the circle
    const maxRepetitions = Math.floor(circumference / fullTextWidth);
    
    // Clamp between 1 and 6 repetitions
    const repetitions = Math.max(1, Math.min(6, maxRepetitions));
    
    // Create array of text segments with spacing
    const segments: string[] = [];
    for (let i = 0; i < repetitions; i++) {
      segments.push(text);
      if (i < repetitions - 1) {
        segments.push('  '); // Add spacing between repetitions
      }
    }
    const fullText = segments.join('');
    
    // Measure each character's width for proper spacing
    const charWidths: number[] = [];
    let totalWidth = 0;
    for (let i = 0; i < fullText.length; i++) {
      const charWidth = ctx.measureText(fullText[i]).width;
      charWidths.push(charWidth);
      totalWidth += charWidth;
    }
    
    // Add letter spacing
    const letterSpacing = fontSize * 0.05;
    totalWidth += letterSpacing * (fullText.length - 1);
    
    ctx.fillStyle = color;
    ctx.globalAlpha = opacity;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Calculate cumulative positions for proper kerning
    let currentAngle = 0;
    for (let i = 0; i < fullText.length; i++) {
      const char = fullText[i];
      const charWidth = charWidths[i];
      
      // Calculate angle based on character width
      const charAngle = (charWidth + letterSpacing) / circumference * Math.PI * 2;
      currentAngle += charAngle / 2;
      
      const angle = currentAngle + rotation;
      const x = centerX + radius * Math.cos(angle - Math.PI / 2);
      const y = centerY + radius * Math.sin(angle - Math.PI / 2);

      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      if (mirrored) {
        ctx.scale(1, -1);
      }
      ctx.fillText(char, 0, 0);
      ctx.restore();
      
      currentAngle += charAngle / 2;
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
