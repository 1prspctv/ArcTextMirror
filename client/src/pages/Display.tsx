import { useEffect, useState } from 'react';
import InfinityMirror from '@/components/InfinityMirror';
import { useLocation } from 'wouter';

export default function Display() {
  const [, setLocation] = useLocation();
  const [text, setText] = useState('Infinity Mirror');
  const [animate, setAnimate] = useState(true);
  const [animationSpeed, setAnimationSpeed] = useState(0.3);
  const [color, setColor] = useState('#1434CB');
  const [secondaryColor, setSecondaryColor] = useState('#FFFFFF');

  useEffect(() => {
    // Listen for updates from the main window
    const handleMessage = (event: MessageEvent) => {
      if (event.data.type === 'UPDATE_DISPLAY') {
        setText(event.data.text);
        setAnimate(event.data.animate);
        setAnimationSpeed(event.data.animationSpeed);
        setColor(event.data.color);
        setSecondaryColor(event.data.secondaryColor);
      }
    };

    window.addEventListener('message', handleMessage);
    
    // Request initial state from opener
    if (window.opener) {
      window.opener.postMessage({ type: 'REQUEST_STATE' }, '*');
    }

    return () => window.removeEventListener('message', handleMessage);
  }, []);

  return (
    <div className="w-screen h-screen bg-background flex items-center justify-center overflow-hidden">
      <InfinityMirror 
        text={text} 
        animate={animate} 
        animationSpeed={animationSpeed}
        color={color}
        secondaryColor={secondaryColor}
      />
    </div>
  );
}
