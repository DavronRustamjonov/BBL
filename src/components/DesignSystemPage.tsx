import { useState } from "react";
import { ArrowLeft, Copy, Check, Palette, Type, Layout, Layers, Zap, Moon, Sun, Monitor } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "./ui/tabs";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Checkbox } from "./ui/checkbox";
import { Switch } from "./ui/switch";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Slider } from "./ui/slider";
import { Label } from "./ui/label";
import { Separator } from "./ui/separator";
import { toast } from "sonner@2.0.3";
import { Toaster } from "./ui/sonner";
import { Footer } from "./Footer";
import { ThemeSwitcher } from "./ThemeSwitcher";

interface DesignSystemPageProps {
  onNavigateHome: () => void;
}

export function DesignSystemPage({ onNavigateHome }: DesignSystemPageProps) {
  const [copiedColor, setCopiedColor] = useState<string | null>(null);

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedColor(label);
    toast.success("Copied to clipboard!", { description: `${label}: ${text}` });
    setTimeout(() => setCopiedColor(null), 2000);
  };

  const colorTokens = {
    light: [
      { name: "Primary", var: "--primary", value: "#4CAF50", usage: "Main brand color, CTA buttons" },
      { name: "Primary Hover", var: "--primary-hover", value: "#45A049", usage: "Hover state for primary" },
      { name: "Primary Light", var: "--primary-light", value: "#E8F5E9", usage: "Backgrounds, badges" },
      { name: "Secondary", var: "--secondary", value: "#FFA726", usage: "Accent color, highlights" },
      { name: "Secondary Hover", var: "--secondary-hover", value: "#FB8C00", usage: "Hover state for secondary" },
      { name: "Accent", var: "--accent", value: "#FFF9E6", usage: "Soft backgrounds" },
      { name: "Background", var: "--background", value: "#FEFDFB", usage: "Page background" },
      { name: "Surface", var: "--surface", value: "#FFFFFF", usage: "Card surfaces" },
      { name: "Muted", var: "--muted", value: "#F5F7F6", usage: "Subtle backgrounds" },
      { name: "Destructive", var: "--destructive", value: "#E74C3C", usage: "Error, delete actions" },
      { name: "Success", var: "--success", value: "#4CAF50", usage: "Success messages" },
      { name: "Warning", var: "--warning", value: "#FFA726", usage: "Warning messages" },
      { name: "Info", var: "--info", value: "#2196F3", usage: "Info messages" },
    ],
    dark: [
      { name: "Primary", var: "--primary", value: "#66BB6A", usage: "Main brand color (dark mode)" },
      { name: "Primary Hover", var: "--primary-hover", value: "#81C784", usage: "Hover state for primary" },
      { name: "Primary Light", var: "--primary-light", value: "#2C3E2D", usage: "Backgrounds, badges" },
      { name: "Secondary", var: "--secondary", value: "#FFB74D", usage: "Accent color (dark mode)" },
      { name: "Secondary Hover", var: "--secondary-hover", value: "#FFCA28", usage: "Hover state for secondary" },
      { name: "Accent", var: "--accent", value: "#3D4A45", usage: "Soft backgrounds" },
      { name: "Background", var: "--background", value: "#1A1F1E", usage: "Page background" },
      { name: "Surface", var: "--surface", value: "#242B2A", usage: "Card surfaces" },
      { name: "Muted", var: "--muted", value: "#2C3432", usage: "Subtle backgrounds" },
      { name: "Destructive", var: "--destructive", value: "#EF5350", usage: "Error, delete actions" },
    ],
  };

  const textColorTokens = {
    light: [
      { name: "Text Primary", var: "--text-primary", value: "rgba(0, 0, 0, 0.9)", usage: "Headings & important content", class: "text-theme-primary" },
      { name: "Text Secondary", var: "--text-secondary", value: "rgba(0, 0, 0, 0.6)", usage: "Descriptions & less prominent content", class: "text-theme-secondary" },
      { name: "Text Accent", var: "--text-accent", value: "#1A73E8", usage: "Links & interactive elements", class: "text-theme-accent" },
      { name: "Text Disabled", var: "--text-disabled", value: "rgba(0, 0, 0, 0.3)", usage: "Disabled states", class: "text-theme-disabled" },
      { name: "Text Muted", var: "--text-muted", value: "#95A5A6", usage: "Subtle content", class: "text-theme-muted" },
      { name: "Background Primary", var: "--background-primary", value: "#FFFFFF", usage: "Primary backgrounds", class: "bg-theme-primary" },
      { name: "Background Secondary", var: "--background-secondary", value: "#F4F4F4", usage: "Secondary backgrounds", class: "bg-theme-secondary" },
    ],
    dark: [
      { name: "Text Primary", var: "--text-primary", value: "rgba(255, 255, 255, 0.9)", usage: "Headings & important content", class: "text-theme-primary" },
      { name: "Text Secondary", var: "--text-secondary", value: "rgba(255, 255, 255, 0.6)", usage: "Descriptions & less prominent content", class: "text-theme-secondary" },
      { name: "Text Accent", var: "--text-accent", value: "#8AB4F8", usage: "Links & interactive elements", class: "text-theme-accent" },
      { name: "Text Disabled", var: "--text-disabled", value: "rgba(255, 255, 255, 0.3)", usage: "Disabled states", class: "text-theme-disabled" },
      { name: "Text Muted", var: "--text-muted", value: "#7A8C82", usage: "Subtle content", class: "text-theme-muted" },
      { name: "Background Primary", var: "--background-primary", value: "#000000", usage: "Primary backgrounds", class: "bg-theme-primary" },
      { name: "Background Secondary", var: "--background-secondary", value: "#1A1A1A", usage: "Secondary backgrounds", class: "bg-theme-secondary" },
    ],
  };

  const spacingTokens = [
    { name: "spacing-1", value: "0.25rem (4px)", usage: "Tiny gaps" },
    { name: "spacing-2", value: "0.5rem (8px)", usage: "Small gaps" },
    { name: "spacing-3", value: "0.75rem (12px)", usage: "Medium gaps" },
    { name: "spacing-4", value: "1rem (16px)", usage: "Default spacing" },
    { name: "spacing-6", value: "1.5rem (24px)", usage: "Large spacing" },
    { name: "spacing-8", value: "2rem (32px)", usage: "Section spacing" },
    { name: "spacing-12", value: "3rem (48px)", usage: "Large sections" },
    { name: "spacing-16", value: "4rem (64px)", usage: "Hero sections" },
  ];

  const radiusTokens = [
    { name: "radius-xs", value: "0.25rem (4px)", example: "4px" },
    { name: "radius-sm", value: "0.5rem (8px)", example: "8px" },
    { name: "radius-md", value: "0.75rem (12px)", example: "12px" },
    { name: "radius-lg", value: "1rem (16px)", example: "16px" },
    { name: "radius-xl", value: "1.5rem (24px)", example: "24px" },
    { name: "radius-full", value: "9999px", example: "9999px" },
  ];

  const typographyScale = [
    { name: "Display", var: "--text-display", value: "3.5rem (56px)", weight: "600", usage: "Hero headings" },
    { name: "H1", var: "--text-h1", value: "2.5rem (40px)", weight: "600", usage: "Main page headings" },
    { name: "H2", var: "--text-h2", value: "2rem (32px)", weight: "600", usage: "Section headings" },
    { name: "H3", var: "--text-h3", value: "1.75rem (28px)", weight: "500", usage: "Sub-sections" },
    { name: "H4", var: "--text-h4", value: "1.5rem (24px)", weight: "500", usage: "Card headings" },
    { name: "H5", var: "--text-h5", value: "1.25rem (20px)", weight: "500", usage: "Small headings" },
    { name: "Body", var: "--text-body", value: "1rem (16px)", weight: "400", usage: "Body text" },
    { name: "Subtitle", var: "--text-subtitle", value: "0.875rem (14px)", weight: "400", usage: "Subtitles" },
    { name: "Caption", var: "--text-caption", value: "0.75rem (12px)", weight: "400", usage: "Captions, labels" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Toaster />

      {/* Header */}
      <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-sm border-b border-border shadow-sm">
        <div className="container mx-auto px-4 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" onClick={onNavigateHome} className="gap-2">
                <ArrowLeft className="w-4 h-4" />
                Back
              </Button>
              <Separator orientation="vertical" className="h-8" />
              <div>
                <h2>Rizq AI Design System</h2>
                <p className="text-sm text-muted-foreground">
                  Complete component library & style guide
                </p>
              </div>
            </div>
            <ThemeSwitcher />
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="py-12 lg:py-20 bg-gradient-primary text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <Badge variant="secondary" className="mb-4">v1.0.0</Badge>
          <h1 className="mb-4">Rizq AI Design System</h1>
          <p className="text-lg max-w-2xl mx-auto opacity-90">
            A comprehensive, production-ready design system with tokens, components, and templates built for real-world implementation.
          </p>
          <div className="flex items-center justify-center gap-4 mt-8">
            <Button variant="secondary" size="lg">
              View on GitHub
            </Button>
            <Button variant="outline" size="lg" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
              Download Figma Kit
            </Button>
          </div>
        </div>
      </section>

      <main className="container mx-auto px-4 lg:px-8 py-12">
        <Tabs defaultValue="colors" className="space-y-8">
          <TabsList className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 h-auto bg-muted p-2">
            <TabsTrigger value="colors" className="gap-2">
              <Palette className="w-4 h-4" />
              <span className="hidden sm:inline">Colors</span>
            </TabsTrigger>
            <TabsTrigger value="typography" className="gap-2">
              <Type className="w-4 h-4" />
              <span className="hidden sm:inline">Typography</span>
            </TabsTrigger>
            <TabsTrigger value="spacing" className="gap-2">
              <Layout className="w-4 h-4" />
              <span className="hidden sm:inline">Spacing</span>
            </TabsTrigger>
            <TabsTrigger value="buttons" className="gap-2">
              <Zap className="w-4 h-4" />
              <span className="hidden sm:inline">Buttons</span>
            </TabsTrigger>
            <TabsTrigger value="forms" className="gap-2">
              <Layers className="w-4 h-4" />
              <span className="hidden sm:inline">Forms</span>
            </TabsTrigger>
            <TabsTrigger value="cards" className="gap-2">
              <Layers className="w-4 h-4" />
              <span className="hidden sm:inline">Cards</span>
            </TabsTrigger>
            <TabsTrigger value="components" className="gap-2">
              <Layers className="w-4 h-4" />
              <span className="hidden sm:inline">Components</span>
            </TabsTrigger>
          </TabsList>

          {/* Colors Tab */}
          <TabsContent value="colors" className="space-y-8">
            <div>
              <h2 className="mb-4">Color System</h2>
              <p className="text-muted-foreground mb-8">
                Our color palette is designed for accessibility and consistency across light and dark themes.
              </p>

              <div className="grid lg:grid-cols-2 gap-8">
                {/* Light Theme */}
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="flex items-center gap-2">
                          <Sun className="w-5 h-5" />
                          Light Theme
                        </CardTitle>
                        <CardDescription>Default color palette</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {colorTokens.light.map((color) => (
                      <div
                        key={color.var}
                        className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer group"
                        onClick={() => copyToClipboard(color.value, color.name)}
                      >
                        <div
                          className="w-12 h-12 rounded-lg border border-border flex-shrink-0"
                          style={{ backgroundColor: color.value }}
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <p className="text-sm truncate">{color.name}</p>
                            {copiedColor === color.name ? (
                              <Check className="w-3 h-3 text-success" />
                            ) : (
                              <Copy className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                            )}
                          </div>
                          <p className="text-xs text-muted-foreground">{color.value}</p>
                          <p className="text-xs text-muted-foreground">{color.usage}</p>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Dark Theme */}
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="flex items-center gap-2">
                          <Moon className="w-5 h-5" />
                          Dark Theme
                        </CardTitle>
                        <CardDescription>Optimized for dark mode</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {colorTokens.dark.map((color) => (
                      <div
                        key={color.var}
                        className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer group"
                        onClick={() => copyToClipboard(color.value, color.name)}
                      >
                        <div
                          className="w-12 h-12 rounded-lg border border-border flex-shrink-0"
                          style={{ backgroundColor: color.value }}
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <p className="text-sm truncate">{color.name}</p>
                            {copiedColor === color.name ? (
                              <Check className="w-3 h-3 text-success" />
                            ) : (
                              <Copy className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                            )}
                          </div>
                          <p className="text-xs text-muted-foreground">{color.value}</p>
                          <p className="text-xs text-muted-foreground">{color.usage}</p>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Typography Tab */}
          <TabsContent value="typography" className="space-y-8">
            <div>
              <h2 className="mb-4">Typography Scale</h2>
              <p className="text-muted-foreground mb-8">
                A harmonious type scale for clear hierarchy and readability.
              </p>

              <Card>
                <CardContent className="pt-6 space-y-6">
                  {typographyScale.map((type) => (
                    <div key={type.var} className="space-y-2">
                      <div className="flex items-baseline justify-between gap-4 flex-wrap">
                        <div className="flex-1">
                          <p style={{ fontSize: type.value.split(" ")[0], fontWeight: type.weight }}>
                            {type.name} - The quick brown fox
                          </p>
                        </div>
                        <div className="text-sm text-muted-foreground text-right">
                          <p>{type.value}</p>
                          <p>Weight: {type.weight}</p>
                        </div>
                      </div>
                      <p className="text-xs text-muted-foreground">{type.usage}</p>
                      <Separator />
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Spacing Tab */}
          <TabsContent value="spacing" className="space-y-8">
            <div>
              <h2 className="mb-4">Spacing System</h2>
              <p className="text-muted-foreground mb-8">
                Consistent spacing tokens for layouts and components (based on 4px grid).
              </p>

              <div className="grid sm:grid-cols-2 gap-6">
                {spacingTokens.map((token) => (
                  <Card key={token.name}>
                    <CardContent className="pt-6">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <code className="text-sm bg-muted px-2 py-1 rounded">var(--{token.name})</code>
                          <span className="text-sm text-muted-foreground">{token.value}</span>
                        </div>
                        <div className="bg-primary h-8" style={{ width: token.value.split(" ")[0] }} />
                        <p className="text-xs text-muted-foreground">{token.usage}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card className="mt-8">
                <CardHeader>
                  <CardTitle>Border Radius</CardTitle>
                  <CardDescription>Rounded corner tokens</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {radiusTokens.map((token) => (
                      <div key={token.name} className="space-y-2">
                        <div
                          className="w-full h-20 bg-primary"
                          style={{ borderRadius: token.example }}
                        />
                        <code className="text-xs bg-muted px-2 py-1 rounded block">--{token.name}</code>
                        <p className="text-xs text-muted-foreground">{token.value}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Buttons Tab */}
          <TabsContent value="buttons" className="space-y-8">
            <div>
              <h2 className="mb-4">Button Components</h2>
              <p className="text-muted-foreground mb-8">
                Buttons with multiple variants, sizes, and states.
              </p>

              <div className="grid lg:grid-cols-2 gap-8">
                <Card>
                  <CardHeader>
                    <CardTitle>Variants</CardTitle>
                    <CardDescription>Different button styles for various contexts</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex flex-wrap gap-3">
                      <Button variant="default">Primary</Button>
                      <Button variant="secondary">Secondary</Button>
                      <Button variant="outline">Outline</Button>
                      <Button variant="ghost">Ghost</Button>
                      <Button variant="destructive">Destructive</Button>
                      <Button variant="link">Link</Button>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Sizes</CardTitle>
                    <CardDescription>Button size options</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <Button size="sm">Small</Button>
                      <Button size="default">Default</Button>
                      <Button size="lg">Large</Button>
                      <Button size="icon">
                        <Zap className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>With Icons</CardTitle>
                    <CardDescription>Buttons with icon combinations</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex flex-wrap gap-3">
                      <Button className="gap-2">
                        <Check className="w-4 h-4" />
                        Icon Left
                      </Button>
                      <Button variant="outline" className="gap-2">
                        Icon Right
                        <ArrowLeft className="w-4 h-4 rotate-180" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>States</CardTitle>
                    <CardDescription>Disabled and loading states</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex flex-wrap gap-3">
                      <Button disabled>Disabled</Button>
                      <Button className="gap-2">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Loading...
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Forms Tab */}
          <TabsContent value="forms" className="space-y-8">
            <div>
              <h2 className="mb-4">Form Components</h2>
              <p className="text-muted-foreground mb-8">
                Complete form elements with validation states.
              </p>

              <div className="grid lg:grid-cols-2 gap-8">
                <Card>
                  <CardHeader>
                    <CardTitle>Input Fields</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="input-default">Default Input</Label>
                      <Input id="input-default" placeholder="Enter text..." />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="input-disabled">Disabled Input</Label>
                      <Input id="input-disabled" placeholder="Disabled" disabled />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="textarea">Textarea</Label>
                      <Textarea id="textarea" placeholder="Enter message..." rows={4} />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Select & Dropdowns</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label>Select Option</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Choose an option" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="option1">Option 1</SelectItem>
                          <SelectItem value="option2">Option 2</SelectItem>
                          <SelectItem value="option3">Option 3</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Checkboxes & Radio</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-3">
                      <Label>Checkboxes</Label>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="checkbox1" />
                        <label htmlFor="checkbox1" className="text-sm cursor-pointer">
                          Option 1
                        </label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="checkbox2" />
                        <label htmlFor="checkbox2" className="text-sm cursor-pointer">
                          Option 2
                        </label>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <Label>Radio Group</Label>
                      <RadioGroup defaultValue="radio1">
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="radio1" id="radio1" />
                          <Label htmlFor="radio1" className="cursor-pointer">Radio 1</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="radio2" id="radio2" />
                          <Label htmlFor="radio2" className="cursor-pointer">Radio 2</Label>
                        </div>
                      </RadioGroup>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Switches & Sliders</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="switch1">Enable notifications</Label>
                      <Switch id="switch1" />
                    </div>
                    <div className="space-y-2">
                      <Label>Slider</Label>
                      <Slider defaultValue={[50]} max={100} step={1} />
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Cards Tab */}
          <TabsContent value="cards" className="space-y-8">
            <div>
              <h2 className="mb-4">Card Components</h2>
              <p className="text-muted-foreground mb-8">
                Versatile card layouts for content organization.
              </p>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Simple Card</CardTitle>
                    <CardDescription>Basic card with header and content</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      This is a simple card component with a title, description, and content area.
                    </p>
                  </CardContent>
                </Card>

                <Card className="hover-lift cursor-pointer">
                  <CardHeader>
                    <CardTitle>Hoverable Card</CardTitle>
                    <CardDescription>Interactive card with hover effect</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      Hover over this card to see the lift animation.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Stat Card</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl">2,847</span>
                      <Badge variant="secondary" className="gap-1">
                        +12.5%
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">Total users this month</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Components Tab */}
          <TabsContent value="components" className="space-y-8">
            <div>
              <h2 className="mb-4">UI Components</h2>
              <p className="text-muted-foreground mb-8">
                Additional components for rich interfaces.
              </p>

              <div className="grid gap-8">
                <Card>
                  <CardHeader>
                    <CardTitle>Badges</CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-wrap gap-3">
                    <Badge>Default</Badge>
                    <Badge variant="secondary">Secondary</Badge>
                    <Badge variant="outline">Outline</Badge>
                    <Badge variant="destructive">Destructive</Badge>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Notifications</CardTitle>
                    <CardDescription>Toast notifications with different variants</CardDescription>
                  </CardHeader>
                  <CardContent className="flex flex-wrap gap-3">
                    <Button onClick={() => toast.success("Success!", { description: "Operation completed successfully." })}>
                      Success Toast
                    </Button>
                    <Button variant="destructive" onClick={() => toast.error("Error!", { description: "Something went wrong." })}>
                      Error Toast
                    </Button>
                    <Button variant="outline" onClick={() => toast.info("Info", { description: "Here's some information." })}>
                      Info Toast
                    </Button>
                    <Button variant="secondary" onClick={() => toast.warning("Warning", { description: "Please be careful." })}>
                      Warning Toast
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Theme-Adaptive Text Colors Section */}
          <TabsContent value="colors" className="space-y-8">
            <div>
              <h2 className="mb-4">Theme-Adaptive Text Colors</h2>
              <p className="text-muted-foreground mb-8">
                Semantic text colors that automatically adapt between Light, Dark, and System themes.
                These ensure perfect contrast and readability in any theme mode.
              </p>

              <div className="grid lg:grid-cols-2 gap-8">
                {/* Light Theme Text Colors */}
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="flex items-center gap-2">
                          <Sun className="w-5 h-5" />
                          Light Theme Text
                        </CardTitle>
                        <CardDescription>Text colors for light mode</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {textColorTokens.light.map((color) => (
                      <div
                        key={color.var}
                        className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer group"
                        onClick={() => copyToClipboard(color.class, color.name)}
                      >
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <p className="text-sm truncate">{color.name}</p>
                            {copiedColor === color.name ? (
                              <Check className="w-3 h-3 text-success" />
                            ) : (
                              <Copy className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                            )}
                          </div>
                          <div className="flex items-center gap-2 mb-1">
                            <code className="text-xs bg-muted px-2 py-0.5 rounded">{color.class}</code>
                          </div>
                          <p className="text-xs text-muted-foreground mb-2">{color.value}</p>
                          <div
                            className="px-3 py-2 rounded border border-border bg-white"
                          >
                            <p
                              className="text-sm"
                              style={{ color: color.value }}
                            >
                              {color.usage}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Dark Theme Text Colors */}
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="flex items-center gap-2">
                          <Moon className="w-5 h-5" />
                          Dark Theme Text
                        </CardTitle>
                        <CardDescription>Text colors for dark mode</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {textColorTokens.dark.map((color) => (
                      <div
                        key={color.var}
                        className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer group"
                        onClick={() => copyToClipboard(color.class, color.name)}
                      >
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <p className="text-sm truncate">{color.name}</p>
                            {copiedColor === color.name ? (
                              <Check className="w-3 h-3 text-success" />
                            ) : (
                              <Copy className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                            )}
                          </div>
                          <div className="flex items-center gap-2 mb-1">
                            <code className="text-xs bg-muted px-2 py-0.5 rounded">{color.class}</code>
                          </div>
                          <p className="text-xs text-muted-foreground mb-2">{color.value}</p>
                          <div
                            className="px-3 py-2 rounded border border-border"
                            style={{ backgroundColor: "#242B2A" }}
                          >
                            <p
                              className="text-sm"
                              style={{ color: color.value }}
                            >
                              {color.usage}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>

              {/* Usage Example */}
              <Card className="mt-8">
                <CardHeader>
                  <CardTitle>Usage Examples</CardTitle>
                  <CardDescription>How to use theme-adaptive text colors</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="mb-3">Live Examples</h4>
                    <div className="space-y-4 p-4 bg-muted/30 rounded-lg">
                      <p className="text-theme-primary">This is primary text - most readable and prominent (text-theme-primary)</p>
                      <p className="text-theme-secondary">This is secondary text - for descriptions (text-theme-secondary)</p>
                      <p className="text-theme-accent">This is accent text - for links and interactions (text-theme-accent)</p>
                      <p className="text-theme-disabled">This is disabled text - for unavailable content (text-theme-disabled)</p>
                      <p className="text-theme-muted">This is muted text - for subtle content (text-theme-muted)</p>
                    </div>
                  </div>

                  <div>
                    <h4 className="mb-3">Code Example</h4>
                    <pre className="bg-muted p-4 rounded-lg text-sm overflow-x-auto">
                      <code>{`/* Using Tailwind classes */
<h1 className="text-theme-primary">
  Main Heading
</h1>

<p className="text-theme-secondary">
  This is a description with secondary text.
</p>

<a className="text-theme-accent hover:underline">
  Click here to learn more
</a>

<span className="text-theme-disabled">
  This feature is currently disabled
</span>

/* Using CSS variables directly */
.my-heading {
  color: var(--text-primary);
}

.my-description {
  color: var(--text-secondary);
}

.my-link {
  color: var(--text-accent);
}`}</code>
                    </pre>
                  </div>

                  <div>
                    <h4 className="mb-3">Theme Switching</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Toggle between Light/Dark themes using the theme switcher in the header to see how text colors automatically adapt!
                    </p>
                    <div className="p-4 bg-card border border-border rounded-lg space-y-2">
                      <h3 className="text-theme-primary">Automatic Theme Adaptation</h3>
                      <p className="text-theme-secondary">
                        All text colors automatically switch when you change themes. No manual adjustments needed!
                      </p>
                      <Button variant="outline" className="mt-2">
                        <Monitor className="w-4 h-4 mr-2" />
                        Switch to System Theme
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Implementation Guide */}
        <Card className="mt-12">
          <CardHeader>
            <CardTitle>Implementation Guide</CardTitle>
            <CardDescription>How to use the design system in your project</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <h4>Using CSS Variables</h4>
              <pre className="bg-muted p-4 rounded-lg text-sm overflow-x-auto">
                <code>{`/* Use design tokens in your CSS */
.my-component {
  background-color: var(--primary);
  color: var(--primary-foreground);
  padding: var(--spacing-4);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-md);
}`}</code>
              </pre>
            </div>

            <div className="space-y-2">
              <h4>Using Tailwind Classes</h4>
              <pre className="bg-muted p-4 rounded-lg text-sm overflow-x-auto">
                <code>{`{/* Use Tailwind utility classes */}
<div className="bg-primary text-primary-foreground p-4 rounded-md shadow-md">
  Your content here
</div>`}</code>
              </pre>
            </div>

            <div className="space-y-2">
              <h4>Importing Components</h4>
              <pre className="bg-muted p-4 rounded-lg text-sm overflow-x-auto">
                <code>{`import { Button } from "./components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "./components/ui/card";

export function MyComponent() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Hello World</CardTitle>
      </CardHeader>
      <CardContent>
        <Button>Click me</Button>
      </CardContent>
    </Card>
  );
}`}</code>
              </pre>
            </div>
          </CardContent>
        </Card>
      </main>

      <Footer onNavigate={onNavigateHome} />
    </div>
  );
}