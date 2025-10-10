import { useState } from 'react';
import InfinityMirror from '@/components/InfinityMirror';
import TextControls from '@/components/TextControls';
import ThemeToggle from '@/components/ThemeToggle';

export default function Home() {
  const [text, setText] = useState('Infinity Mirror');
  const [animate, setAnimate] = useState(false);
  const [animationSpeed, setAnimationSpeed] = useState(1);
  const [color, setColor] = useState('hsl(280 80% 65%');

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="w-full border-b border-border p-4 flex items-center justify-between">
        <h1 className="text-xl font-semibold" data-testid="text-app-title">
          Infinity Mirror Text
        </h1>
        <ThemeToggle />
      </header>

      <div className="flex-1 flex flex-col lg:flex-row">
        <aside className="w-full lg:w-[400px] p-6 lg:p-8 border-b lg:border-b-0 lg:border-r border-border flex items-start lg:items-center justify-center">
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
        </aside>

        <main className="flex-1 p-6 lg:p-8 flex items-center justify-center">
          <div className="w-full max-w-3xl rounded-2xl border border-white/10 bg-card overflow-hidden">
            <InfinityMirror 
              text={text} 
              animate={animate} 
              animationSpeed={animationSpeed}
              color={color}
            />
          </div>
        </main>
      </div>
    </div>
  );
}
