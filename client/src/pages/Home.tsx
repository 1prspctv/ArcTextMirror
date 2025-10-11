import { useState, useEffect, useRef } from 'react';
import InfinityMirror from '@/components/InfinityMirror';
import TextControls from '@/components/TextControls';
import ThemeToggle from '@/components/ThemeToggle';
import { Button } from '@/components/ui/button';
import { Monitor, LogOut } from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';
import { useLocation } from 'wouter';

export default function Home() {
  const [text, setText] = useState('Infinity Mirror');
  const [animate, setAnimate] = useState(true);
  const [animationSpeed, setAnimationSpeed] = useState(0.3);
  const [color, setColor] = useState('#1434CB');
  const [secondaryColor, setSecondaryColor] = useState('#FFFFFF');
  const displayWindowRef = useRef<Window | null>(null);
  const { logoutMutation, user } = useAuth();
  const [, setLocation] = useLocation();

  const handleLogout = () => {
    logoutMutation.mutate(undefined, {
      onSuccess: () => {
        setLocation('/auth');
      }
    });
  };

  // Send updates to display window whenever state changes
  useEffect(() => {
    if (displayWindowRef.current && !displayWindowRef.current.closed) {
      displayWindowRef.current.postMessage({
        type: 'UPDATE_DISPLAY',
        text,
        animate,
        animationSpeed,
        color,
        secondaryColor
      }, '*');
    }
  }, [text, animate, animationSpeed, color, secondaryColor]);

  // Listen for state requests from display window
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data.type === 'REQUEST_STATE' && displayWindowRef.current) {
        displayWindowRef.current.postMessage({
          type: 'UPDATE_DISPLAY',
          text,
          animate,
          animationSpeed,
          color,
          secondaryColor
        }, '*');
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [text, animate, animationSpeed, color, secondaryColor]);

  const openDisplayWindow = () => {
    const displayWindow = window.open('/display', '_blank', 'width=1920,height=1080');
    if (displayWindow) {
      displayWindowRef.current = displayWindow;
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="w-full border-b border-border p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h1 className="text-xl font-semibold" data-testid="text-app-title">
            Infinity Mirror Text
          </h1>
          {user && (
            <span className="text-sm text-muted-foreground" data-testid="text-username">
              @{user.username}
            </span>
          )}
        </div>
        <div className="flex items-center gap-3">
          <Button 
            onClick={openDisplayWindow}
            variant="outline"
            size="sm"
            data-testid="button-open-display"
          >
            <Monitor className="w-4 h-4 mr-2" />
            Open Display Window
          </Button>
          <ThemeToggle />
          <Button
            onClick={handleLogout}
            variant="ghost"
            size="sm"
            data-testid="button-logout"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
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
            secondaryColor={secondaryColor}
            onSecondaryColorChange={setSecondaryColor}
          />
        </aside>

        <main className="flex-1 p-6 lg:p-8 flex items-center justify-center">
          <div className="w-full max-w-3xl rounded-2xl border border-white/10 bg-card overflow-hidden">
            <InfinityMirror 
              text={text} 
              animate={animate} 
              animationSpeed={animationSpeed}
              color={color}
              secondaryColor={secondaryColor}
            />
          </div>
        </main>
      </div>
    </div>
  );
}
