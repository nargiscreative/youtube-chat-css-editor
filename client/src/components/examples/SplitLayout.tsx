import SplitLayout from '../SplitLayout';
import { Card } from '@/components/ui/card';

export default function SplitLayoutExample() {
  const leftPanel = (
    <Card className="h-full flex items-center justify-center">
      <div className="text-center">
        <h3 className="font-semibold">Left Panel</h3>
        <p className="text-muted-foreground">CSS Editor would go here</p>
      </div>
    </Card>
  );

  const rightPanel = (
    <Card className="h-full flex items-center justify-center">
      <div className="text-center">
        <h3 className="font-semibold">Right Panel</h3>
        <p className="text-muted-foreground">Chat Preview would go here</p>
      </div>
    </Card>
  );

  return (
    <div className="h-96">
      <SplitLayout 
        leftPanel={leftPanel}
        rightPanel={rightPanel}
      />
    </div>
  );
}