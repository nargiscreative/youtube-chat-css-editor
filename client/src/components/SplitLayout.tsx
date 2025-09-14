import { ReactNode, useState } from 'react';
// @ts-ignore - react-split doesn't have proper TypeScript definitions
import Split from 'react-split';

interface SplitLayoutProps {
  leftPanel: ReactNode;
  rightPanel: ReactNode;
  className?: string;
}

export default function SplitLayout({ leftPanel, rightPanel, className = '' }: SplitLayoutProps) {
  const [sizes, setSizes] = useState([50, 50]);

  return (
    <div className={`h-full ${className}`}>
      <Split
        sizes={sizes}
        minSize={300}
        expandToMin={false}
        gutterSize={4}
        gutterAlign="center"
        snapOffset={30}
        dragInterval={1}
        direction="horizontal"
        cursor="col-resize"
        onDragEnd={(newSizes: number[]) => setSizes(newSizes)}
        style={{
          display: 'flex',
          height: '100%'
        }}
        gutterStyle={(dimension, gutterSize) => ({
          backgroundColor: 'hsl(var(--border))',
          cursor: 'col-resize',
        })}
      >
        <div className="h-full overflow-hidden">
          {leftPanel}
        </div>
        <div className="h-full overflow-hidden">
          {rightPanel}
        </div>
      </Split>
    </div>
  );
}