import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Monitor, Copy, ExternalLink, CheckCircle } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

interface OBSGuideProps {
  className?: string;
}

export default function OBSGuide({ className = '' }: OBSGuideProps) {
  const [copiedStep, setCopiedStep] = useState<string | null>(null);

  const copyToClipboard = (text: string, step: string) => {
    navigator.clipboard.writeText(text);
    setCopiedStep(step);
    setTimeout(() => setCopiedStep(null), 2000);
  };

  const obsSteps = [
    {
      id: 'add-source',
      title: 'Add Browser Source',
      description: 'In OBS, add a new Browser Source to your scene',
      steps: [
        'In OBS Studio, right-click in your Sources panel',
        'Select "Add" → "Browser Source"',
        'Name it "YouTube Chat" and click OK'
      ]
    },
    {
      id: 'configure-source',
      title: 'Configure Browser Source',
      description: 'Set up the browser source with the correct URL and dimensions',
      url: 'https://www.youtube.com/live_chat?v=YOUR_VIDEO_ID&embed_domain=localhost',
      settings: {
        width: 400,
        height: 600,
        fps: 30
      }
    },
    {
      id: 'apply-css',
      title: 'Apply Custom CSS',
      description: 'Add your custom CSS to style the chat overlay',
      css: `/* Paste your custom CSS here */`
    }
  ];

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" data-testid="button-obs-guide" className={className}>
          <Monitor className="w-3 h-3 mr-1" />
          OBS Setup
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Monitor className="w-5 h-5" />
            OBS Studio Setup Guide
          </DialogTitle>
        </DialogHeader>
        
        <Tabs defaultValue="quick-start" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="quick-start">Quick Start</TabsTrigger>
            <TabsTrigger value="detailed">Detailed Guide</TabsTrigger>
            <TabsTrigger value="troubleshooting">Troubleshooting</TabsTrigger>
          </TabsList>
          
          <TabsContent value="quick-start" className="space-y-4">
            <Alert>
              <CheckCircle className="h-4 w-4" />
              <AlertDescription>
                <strong>Quick Setup:</strong> Follow these 3 steps to add YouTube chat to your OBS scene.
              </AlertDescription>
            </Alert>

            <div className="grid gap-4">
              {obsSteps.map((step, index) => (
                <Card key={step.id}>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-base">
                      <Badge variant="outline">{index + 1}</Badge>
                      {step.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-sm text-muted-foreground">{step.description}</p>
                    
                    {step.id === 'add-source' && (
                      <ul className="text-sm space-y-1 ml-4">
                        {step.steps?.map((substep, idx) => (
                          <li key={idx}>• {substep}</li>
                        ))}
                      </ul>
                    )}

                    {step.id === 'configure-source' && (
                      <div className="space-y-3">
                        <div>
                          <label className="text-sm font-medium">URL:</label>
                          <div className="flex items-center gap-2 mt-1">
                            <code className="flex-1 text-xs bg-muted p-2 rounded">
                              {step.url}
                            </code>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => copyToClipboard(step.url!, 'url')}
                              data-testid="button-copy-url"
                            >
                              {copiedStep === 'url' ? <CheckCircle className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                            </Button>
                          </div>
                          <p className="text-xs text-muted-foreground mt-1">
                            Replace YOUR_VIDEO_ID with your actual YouTube video/stream ID
                          </p>
                        </div>
                        
                        <div className="grid grid-cols-3 gap-2 text-sm">
                          <div>
                            <label className="font-medium">Width:</label>
                            <p>{step.settings?.width}px</p>
                          </div>
                          <div>
                            <label className="font-medium">Height:</label>
                            <p>{step.settings?.height}px</p>
                          </div>
                          <div>
                            <label className="font-medium">FPS:</label>
                            <p>{step.settings?.fps}</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {step.id === 'apply-css' && (
                      <div className="space-y-2">
                        <p className="text-sm">1. In the Browser Source properties, scroll down to "Custom CSS"</p>
                        <p className="text-sm">2. Copy your CSS from the editor and paste it into the Custom CSS field</p>
                        <p className="text-sm">3. Click OK to apply the changes</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="detailed" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Detailed Setup Instructions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm">
                <div>
                  <h4 className="font-medium mb-2">Prerequisites:</h4>
                  <ul className="space-y-1 ml-4">
                    <li>• OBS Studio installed (v28+ recommended)</li>
                    <li>• Active YouTube livestream or scheduled stream</li>
                    <li>• Chat enabled on your YouTube stream</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-medium mb-2">Step-by-step process:</h4>
                  <ol className="space-y-3 ml-4">
                    <li>
                      <strong>1. Create Browser Source:</strong>
                      <p className="text-muted-foreground">Right-click in Sources → Add → Browser Source → Create New</p>
                    </li>
                    <li>
                      <strong>2. Configure URL:</strong>
                      <p className="text-muted-foreground">
                        Use YouTube's embed chat URL: <code>https://www.youtube.com/live_chat?v=VIDEO_ID&embed_domain=localhost</code>
                      </p>
                    </li>
                    <li>
                      <strong>3. Set Dimensions:</strong>
                      <p className="text-muted-foreground">Width: 400px, Height: 600px (adjust as needed)</p>
                    </li>
                    <li>
                      <strong>4. Apply Custom CSS:</strong>
                      <p className="text-muted-foreground">Paste your CSS code in the Custom CSS field to style the chat</p>
                    </li>
                    <li>
                      <strong>5. Position & Size:</strong>
                      <p className="text-muted-foreground">Drag and resize the source in your scene to fit your layout</p>
                    </li>
                  </ol>
                </div>

                <Alert>
                  <CheckCircle className="h-4 w-4" />
                  <AlertDescription>
                    <strong>Pro Tip:</strong> Test your chat overlay before going live by using a scheduled stream or previous stream URL.
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="troubleshooting" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Common Issues & Solutions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3 text-sm">
                  <div className="border-l-4 border-yellow-500 pl-4">
                    <h4 className="font-medium">Chat not loading</h4>
                    <p className="text-muted-foreground">• Verify the video ID is correct</p>
                    <p className="text-muted-foreground">• Ensure the stream has chat enabled</p>
                    <p className="text-muted-foreground">• Check if the stream is live or scheduled</p>
                  </div>
                  
                  <div className="border-l-4 border-blue-500 pl-4">
                    <h4 className="font-medium">CSS not applying</h4>
                    <p className="text-muted-foreground">• Make sure CSS is pasted in the Custom CSS field, not the URL</p>
                    <p className="text-muted-foreground">• Check for CSS syntax errors</p>
                    <p className="text-muted-foreground">• Try refreshing the browser source</p>
                  </div>
                  
                  <div className="border-l-4 border-green-500 pl-4">
                    <h4 className="font-medium">Chat appearing too large/small</h4>
                    <p className="text-muted-foreground">• Adjust Width/Height in browser source properties</p>
                    <p className="text-muted-foreground">• Use Transform → Fit to Screen if needed</p>
                    <p className="text-muted-foreground">• Modify CSS font-size variables</p>
                  </div>
                  
                  <div className="border-l-4 border-red-500 pl-4">
                    <h4 className="font-medium">Performance issues</h4>
                    <p className="text-muted-foreground">• Reduce FPS to 15-20 for chat sources</p>
                    <p className="text-muted-foreground">• Consider using "Shutdown source when not visible"</p>
                    <p className="text-muted-foreground">• Use Hardware Acceleration if available</p>
                  </div>
                </div>

                <Alert>
                  <ExternalLink className="h-4 w-4" />
                  <AlertDescription>
                    Need more help? Check the{' '}
                    <Button
                      variant="ghost"
                      className="p-0 h-auto underline"
                      onClick={() => window.open('https://obsproject.com/wiki/', '_blank')}
                    >
                      OBS Documentation
                    </Button>
                    {' '}or{' '}
                    <Button
                      variant="ghost" 
                      className="p-0 h-auto underline"
                      onClick={() => window.open('https://support.google.com/youtube/answer/2853856', '_blank')}
                    >
                      YouTube Live Chat Help
                    </Button>
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}