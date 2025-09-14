import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Palette, Download, Eye } from 'lucide-react';
import { cssTemplates, getTemplatesByCategory, getTemplateCategories, type CSSTemplate } from '@/data/cssTemplates';

interface TemplateSelectorProps {
  onTemplateApply: (css: string) => void;
  className?: string;
}

export default function TemplateSelector({ onTemplateApply, className = '' }: TemplateSelectorProps) {
  const [selectedTemplate, setSelectedTemplate] = useState<CSSTemplate | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const categories = getTemplateCategories();

  const handleApplyTemplate = (template: CSSTemplate) => {
    onTemplateApply(template.css);
    setIsOpen(false);
    console.log(`Applied template: ${template.name}`);
  };

  const categoryLabels = {
    modern: 'Modern',
    classic: 'Classic',
    minimal: 'Minimal',
    colorful: 'Colorful',
    gaming: 'Gaming'
  };

  const categoryDescriptions = {
    modern: 'Contemporary designs with gradients and modern aesthetics',
    classic: 'Timeless elegant designs with traditional styling',
    minimal: 'Clean, simple designs focused on readability',
    colorful: 'Vibrant, playful designs with bright colors',
    gaming: 'Bold gaming-inspired themes with neon effects'
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" data-testid="button-templates" className={className}>
          <Palette className="w-3 h-3 mr-1" />
          Templates
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Palette className="w-5 h-5" />
            CSS Template Gallery
          </DialogTitle>
        </DialogHeader>
        
        <Tabs defaultValue="modern" className="w-full">
          <TabsList className="grid w-full grid-cols-5">
            {categories.map(category => (
              <TabsTrigger key={category} value={category}>
                {categoryLabels[category]}
              </TabsTrigger>
            ))}
          </TabsList>
          
          {categories.map(category => (
            <TabsContent key={category} value={category} className="space-y-4">
              <div className="text-center space-y-2">
                <h3 className="text-lg font-semibold">{categoryLabels[category]} Templates</h3>
                <p className="text-sm text-muted-foreground">
                  {categoryDescriptions[category]}
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {getTemplatesByCategory(category).map(template => (
                  <Card key={template.id} className="hover-elevate cursor-pointer">
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-base">{template.name}</CardTitle>
                        <Badge variant="outline" className="text-xs">
                          {categoryLabels[template.category]}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="pb-2">
                      <p className="text-sm text-muted-foreground mb-3">
                        {template.description}
                      </p>
                      
                      {/* CSS Preview */}
                      <div className="bg-muted rounded p-2 text-xs font-mono max-h-24 overflow-hidden relative">
                        <pre className="whitespace-pre-wrap opacity-70">
                          {template.css.split('\\n').slice(0, 4).join('\\n')}
                        </pre>
                        {template.css.split('\\n').length > 4 && (
                          <div className="absolute bottom-0 left-0 right-0 h-4 bg-gradient-to-t from-muted to-transparent" />
                        )}
                      </div>
                    </CardContent>
                    <CardFooter className="pt-2">
                      <div className="flex gap-2 w-full">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setSelectedTemplate(template)}
                          className="flex-1"
                          data-testid={`button-preview-${template.id}`}
                        >
                          <Eye className="w-3 h-3 mr-1" />
                          Preview
                        </Button>
                        <Button
                          size="sm"
                          onClick={() => handleApplyTemplate(template)}
                          className="flex-1"
                          data-testid={`button-apply-${template.id}`}
                        >
                          <Download className="w-3 h-3 mr-1" />
                          Apply
                        </Button>
                      </div>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>

        {/* Template Preview Modal */}
        {selectedTemplate && (
          <Dialog open={!!selectedTemplate} onOpenChange={() => setSelectedTemplate(null)}>
            <DialogContent className="sm:max-w-2xl max-h-[80vh]">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <Eye className="w-5 h-5" />
                  Template Preview: {selectedTemplate.name}
                </DialogTitle>
              </DialogHeader>
              
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Badge variant="outline">{categoryLabels[selectedTemplate.category]}</Badge>
                  <span className="text-sm text-muted-foreground">
                    {selectedTemplate.description}
                  </span>
                </div>
                
                <div className="space-y-2">
                  <h4 className="font-medium">CSS Code:</h4>
                  <ScrollArea className="h-64 w-full rounded border">
                    <pre className="p-4 text-xs font-mono whitespace-pre-wrap">
                      {selectedTemplate.css}
                    </pre>
                  </ScrollArea>
                </div>
                
                <div className="flex justify-between">
                  <Button
                    variant="outline"
                    onClick={() => setSelectedTemplate(null)}
                    data-testid="button-close-preview"
                  >
                    Close
                  </Button>
                  <Button
                    onClick={() => {
                      handleApplyTemplate(selectedTemplate);
                      setSelectedTemplate(null);
                    }}
                    data-testid="button-apply-from-preview"
                  >
                    <Download className="w-3 h-3 mr-1" />
                    Apply Template
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        )}
      </DialogContent>
    </Dialog>
  );
}