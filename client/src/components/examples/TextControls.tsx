import { useState } from 'react';
import TextControls from '../TextControls';

export default function TextControlsExample() {
  const [text, setText] = useState('Hello World');
  const [animate, setAnimate] = useState(true);
  const [animationSpeed, setAnimationSpeed] = useState(1);
  const [color, setColor] = useState('hsl(280 80% 65%');

  return (
    <div className="w-full min-h-[500px] bg-background p-8 flex items-center justify-center">
      <TextControls
        text={text}
        onTextChange={setText}
        animate={animate}
        onAnimateChange={setAnimate}
        animationSpeed={animationSpeed}
        onAnimationSpeedChange={setAnimationSpeed}
        color={color}
        onColorChange={setColor}
      />
    </div>
  );
}
