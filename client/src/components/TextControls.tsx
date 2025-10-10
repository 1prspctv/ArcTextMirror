import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { X, RotateCw } from 'lucide-react';
import { Switch } from '@/components/ui/switch';

interface TextControlsProps {
  text: string;
  onTextChange: (text: string) => void;
  animate: boolean;
  onAnimateChange: (animate: boolean) => void;
}

export default function TextControls({ text, onTextChange, animate, onAnimateChange }: TextControlsProps) {
  return (
    <div className="w-full max-w-md space-y-6 p-6 rounded-xl border border-white/10 bg-white/5 backdrop-blur-md">
      <div className="space-y-2">
        <Label htmlFor="text-input" className="text-sm font-medium">
          Enter Your Text
        </Label>
        <div className="relative">
          <Input
            id="text-input"
            data-testid="input-text"
            type="text"
            value={text}
            onChange={(e) => onTextChange(e.target.value)}
            placeholder="Type something magical..."
            className="pr-10 bg-white/10 border-white/20 focus:border-primary text-base"
            maxLength={50}
          />
          {text && (
            <Button
              size="icon"
              variant="ghost"
              data-testid="button-clear"
              onClick={() => onTextChange('')}
              className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7"
            >
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>
        {text && (
          <p className="text-xs text-muted-foreground text-right" data-testid="text-character-count">
            {text.length} / 50 characters
          </p>
        )}
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <RotateCw className="h-4 w-4 text-muted-foreground" />
          <Label htmlFor="animate-switch" className="text-sm font-medium cursor-pointer">
            Animate Rotation
          </Label>
        </div>
        <Switch
          id="animate-switch"
          data-testid="switch-animate"
          checked={animate}
          onCheckedChange={onAnimateChange}
        />
      </div>
    </div>
  );
}
