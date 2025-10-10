import InfinityMirror from '../InfinityMirror';

export default function InfinityMirrorExample() {
  return (
    <div className="w-full h-[600px] bg-background">
      <InfinityMirror 
        text="Infinity" 
        animate={true} 
        animationSpeed={1}
        color="#2B94F5"
      />
    </div>
  );
}
