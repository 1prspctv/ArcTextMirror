import { useState } from 'react';
import TextControls from '../TextControls';

export default function TextControlsExample() {
  const [text, setText] = useState('Hello World');
  const [animate, setAnimate] = useState(false);

  return (
    <div className="w-full min-h-[300px] bg-background p-8 flex items-center justify-center">
      <TextControls
        text={text}
        onTextChange={setText}
        animate={animate}
        onAnimateChange={setAnimate}
      />
    </div>
  );
}
