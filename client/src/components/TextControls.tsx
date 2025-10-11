import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { X, RotateCw, Palette, Gauge } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';

interface TextControlsProps {
  text: string;
  onTextChange: (text: string) => void;
  animate: boolean;
  onAnimateChange: (animate: boolean) => void;
  animationSpeed: number;
  onAnimationSpeedChange: (speed: number) => void;
  color: string;
  onColorChange: (color: string) => void;
  secondaryColor: string;
  onSecondaryColorChange: (color: string) => void;
}

const presetColors = [
  { name: 'Blue', value: '#1434CB' },
  { name: 'White', value: '#FFFFFF' },
  { name: 'Yellow', value: '#FCC015' },
  { name: 'Light Blue', value: '#C7EDFF' },
  { name: 'Light Green', value: '#D6F2C4' },
  { name: 'Cream', value: '#FFEF99' },
  { name: 'Pink', value: '#FFB0D4' },
  { name: 'Sky Blue', value: '#2B94F5' },
  { name: 'Green', value: '#40996B' },
  { name: 'Orange', value: '#F7A105' },
  { name: 'Red', value: '#D65168' },
];

export default function TextControls({ 
  text, 
  onTextChange, 
  animate, 
  onAnimateChange,
  animationSpeed,
  onAnimationSpeedChange,
  color,
  onColorChange,
  secondaryColor,
  onSecondaryColorChange
}: TextControlsProps) {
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

      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Palette className="h-4 w-4 text-muted-foreground" />
          <Label className="text-sm font-medium">Primary Color</Label>
        </div>
        <div className="grid grid-cols-4 gap-2">
          {presetColors.map((preset) => (
            <button
              key={preset.name}
              data-testid={`button-color-${preset.name.toLowerCase().replace(' ', '-')}`}
              onClick={() => onColorChange(preset.value)}
              className="h-10 rounded-md border border-white/20 hover-elevate active-elevate-2 transition-all"
              style={{ backgroundColor: preset.value }}
              title={preset.name}
            >
              {color === preset.value && (
                <div className="w-full h-full flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-background border-2 border-foreground" />
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Palette className="h-4 w-4 text-muted-foreground" />
          <Label className="text-sm font-medium">Secondary Color</Label>
        </div>
        <div className="grid grid-cols-4 gap-2">
          {presetColors.map((preset) => (
            <button
              key={preset.name}
              data-testid={`button-secondary-color-${preset.name.toLowerCase().replace(' ', '-')}`}
              onClick={() => onSecondaryColorChange(preset.value)}
              className="h-10 rounded-md border border-white/20 hover-elevate active-elevate-2 transition-all"
              style={{ backgroundColor: preset.value }}
              title={preset.name}
            >
              {secondaryColor === preset.value && (
                <div className="w-full h-full flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-background border-2 border-foreground" />
                </div>
              )}
            </button>
          ))}
        </div>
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

      {animate && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Gauge className="h-4 w-4 text-muted-foreground" />
              <Label htmlFor="speed-slider" className="text-sm font-medium">
                Animation Speed
              </Label>
            </div>
            <span className="text-xs text-muted-foreground" data-testid="text-speed-value">
              {animationSpeed.toFixed(1)}x
            </span>
          </div>
          <Slider
            id="speed-slider"
            data-testid="slider-speed"
            value={[animationSpeed]}
            onValueChange={(values) => onAnimationSpeedChange(values[0])}
            min={0.1}
            max={3}
            step={0.1}
            className="w-full"
          />
        </div>
      )}
    </div>
  );
}
