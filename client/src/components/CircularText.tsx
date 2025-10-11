import { useEffect, useRef } from 'react';

interface CircularTextProps {
  text: string;
  radius: number;
  fontSize: number;
  opacity: number;
  rotation?: number;
  mirrored?: boolean;
  color?: string;
  secondaryColor?: string;
  repetitions?: number;
}

export default function CircularText({ 
  text, 
  radius, 
  fontSize, 
  opacity, 
  rotation = 0, 
  mirrored = false,
  color = '#1434CB',
  secondaryColor = '#FFFFFF',
  repetitions: forcedRepetitions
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

    // Start with the desired font size
    let adjustedFontSize = fontSize;
    let textWidth = 0;
    let repetitions = forcedRepetitions || 4;
    let spacingWidth = 0;
    
    // Calculate circumference
    const circumference = 2 * Math.PI * radius;
    
    // If repetitions is forced (for alignment), just calculate the adjusted font size
    if (forcedRepetitions) {
      // Iteratively reduce font size if text would overlap with forced repetitions
      for (let attempt = 0; attempt < 10; attempt++) {
        ctx.font = `600 ${adjustedFontSize}px 'Open Sans', sans-serif`;
        const textMetrics = ctx.measureText(text);
        textWidth = textMetrics.width;
        
        const avgCharWidth = textWidth / text.length;
        spacingWidth = avgCharWidth * 0.5;
        
        const totalTextWidth = repetitions * textWidth;
        const totalGapWidth = repetitions * spacingWidth;
        const totalRequired = totalTextWidth + totalGapWidth;
        
        if (totalRequired <= circumference) {
          break;
        }
        
        adjustedFontSize *= 0.9;
      }
    } else {
      // Calculate repetitions and font size
      for (let attempt = 0; attempt < 10; attempt++) {
        ctx.font = `600 ${adjustedFontSize}px 'Open Sans', sans-serif`;
        const textMetrics = ctx.measureText(text);
        textWidth = textMetrics.width;
        
        const avgCharWidth = textWidth / text.length;
        spacingWidth = avgCharWidth * 0.5;
        const fullTextWidth = textWidth + spacingWidth;
        
        const maxRepetitions = Math.floor(circumference / fullTextWidth);
        
        // Start with at least 4, no upper limit
        repetitions = Math.max(4, maxRepetitions);
        if (repetitions % 2 !== 0) {
          repetitions = repetitions + 1; // Round up to keep even
        }
        
        const totalTextWidth = repetitions * textWidth;
        const totalGapWidth = repetitions * spacingWidth;
        const totalRequired = totalTextWidth + totalGapWidth;
        
        if (totalRequired <= circumference) {
          break;
        }
        
        adjustedFontSize *= 0.9;
      }
    }
    
    // Update font with final adjusted size
    ctx.font = `600 ${adjustedFontSize}px 'Open Sans', sans-serif`;
    
    // Measure each character's width for proper spacing
    const charWidths: number[] = [];
    for (let i = 0; i < text.length; i++) {
      const charWidth = ctx.measureText(text[i]).width;
      charWidths.push(charWidth);
    }
    
    // Add letter spacing based on adjusted font size
    const letterSpacing = adjustedFontSize * 0.05;
    
    // Calculate total text width with letter spacing
    let singleTextWidth = 0;
    for (let i = 0; i < charWidths.length; i++) {
      singleTextWidth += charWidths[i];
      if (i < charWidths.length - 1) {
        singleTextWidth += letterSpacing;
      }
    }
    
    // Calculate total width needed for all text instances
    const totalTextWidth = singleTextWidth * repetitions;
    
    // Calculate remaining space and divide equally between instances
    const remainingSpace = circumference - totalTextWidth;
    const gapWidth = remainingSpace / repetitions;
    
    ctx.fillStyle = color;
    ctx.globalAlpha = opacity;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Render text with uniform spacing between instances
    let currentAngle = 0;
    
    for (let rep = 0; rep < repetitions; rep++) {
      // Add half the gap at the start of each instance
      const gapAngle = gapWidth / circumference * Math.PI * 2;
      currentAngle += gapAngle / 2;
      
      // Alternate colors between repetitions
      const currentColor = rep % 2 === 0 ? color : secondaryColor;
      ctx.fillStyle = currentColor;
      
      // Render each character in this instance
      for (let i = 0; i < text.length; i++) {
        const char = text[i];
        const charWidth = charWidths[i];
        
        // Calculate angle based on character width
        const charAngle = charWidth / circumference * Math.PI * 2;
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
        
        // Add letter spacing between characters (except after the last character)
        if (i < text.length - 1) {
          const spacingAngle = letterSpacing / circumference * Math.PI * 2;
          currentAngle += spacingAngle;
        }
      }
      
      // Add half the gap at the end of each instance
      currentAngle += gapAngle / 2;
    }
  }, [text, radius, fontSize, opacity, rotation, mirrored, color, secondaryColor, forcedRepetitions]);

  const size = (radius + fontSize) * 2;

  return (
    <canvas
      ref={canvasRef}
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
      style={{ width: size, height: size }}
    />
  );
}
