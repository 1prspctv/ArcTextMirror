import CircularText from '../CircularText';

export default function CircularTextExample() {
  return (
    <div className="relative w-full h-[400px] bg-background">
      <CircularText 
        text="Hello World" 
        radius={120} 
        fontSize={24} 
        opacity={1} 
        rotation={0}
      />
    </div>
  );
}
