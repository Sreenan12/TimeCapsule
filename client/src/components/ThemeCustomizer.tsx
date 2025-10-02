import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Palette, Type, Sparkles } from "lucide-react";

export interface ThemeSettings {
  theme: string;
  fontFamily: string;
  customBgColor?: string;
  customTextColor?: string;
  customAccentColor?: string;
}

export interface ThemeCustomizerProps {
  settings: ThemeSettings;
  onChange: (settings: ThemeSettings) => void;
  onClose?: () => void;
}

const THEME_PRESETS = [
  { id: "midnight", name: "Midnight", bg: "#1a1d2e", accent: "#bb86fc" },
  { id: "ocean", name: "Ocean", bg: "#1a3a52", accent: "#4dd0e1" },
  { id: "sunset", name: "Sunset", bg: "#2b1f1a", accent: "#ff6e40" },
  { id: "forest", name: "Forest", bg: "#1a2e1f", accent: "#66bb6a" },
  { id: "neon", name: "Neon", bg: "#141414", accent: "#ff1493" },
  { id: "rose", name: "Rose", bg: "#2e1a25", accent: "#f48fb1" },
  { id: "minimal", name: "Minimal", bg: "#fafafa", accent: "#333333" },
  { id: "charcoal", name: "Charcoal", bg: "#0f0f0f", accent: "#a3a3a3" },
  { id: "deepspace", name: "Deep Space", bg: "#0a0e1a", accent: "#7c3aed" },
  { id: "latte", name: "Latte", bg: "#f5f0e8", accent: "#8b7355" },
  { id: "sand", name: "Sand", bg: "#e8dcc8", accent: "#c19a6b" },
  { id: "pearl", name: "Pearl", bg: "#f8f9fa", accent: "#6c757d" },
  { id: "slate", name: "Slate", bg: "#e2e8f0", accent: "#475569" },
  { id: "ivory", name: "Ivory", bg: "#fffff0", accent: "#d4af37" },
  { id: "graphite", name: "Graphite", bg: "#1c1c1c", accent: "#e5e5e5" },
  { id: "lavender", name: "Lavender", bg: "#2d1b3d", accent: "#c4a7e7" },
  { id: "sage", name: "Sage", bg: "#2a2f2a", accent: "#9dc183" },
  { id: "crimson", name: "Crimson", bg: "#1a0d0d", accent: "#dc2626" },
  { id: "navy", name: "Navy", bg: "#0c1628", accent: "#60a5fa" },
  { id: "emerald", name: "Emerald", bg: "#0d1f17", accent: "#10b981" },
  { id: "amber", name: "Amber", bg: "#1f1508", accent: "#f59e0b" },
  { id: "teal", name: "Teal", bg: "#0a1f1f", accent: "#14b8a6" },
  { id: "indigo", name: "Indigo", bg: "#0f0d28", accent: "#818cf8" },
  { id: "cream", name: "Cream", bg: "#fef7e6", accent: "#92400e" },
  { id: "mint", name: "Mint", bg: "#e8f5f0", accent: "#059669" },
  { id: "blush", name: "Blush", bg: "#fef2f2", accent: "#f43f5e" },
  { id: "steel", name: "Steel", bg: "#18181b", accent: "#71717a" },
];

const FONT_OPTIONS = [
  { id: "Inter", name: "Inter", preview: "Modern & Clean", category: "sans" },
  { id: "Poppins", name: "Poppins", preview: "Bold & Friendly", category: "sans" },
  { id: "Montserrat", name: "Montserrat", preview: "Strong Headlines", category: "sans" },
  { id: "Space Grotesk", name: "Space Grotesk", preview: "Geometric Bold", category: "sans" },
  { id: "Outfit", name: "Outfit", preview: "Contemporary Sans", category: "sans" },
  { id: "Plus Jakarta Sans", name: "Plus Jakarta Sans", preview: "Modern Display", category: "sans" },
  { id: "Playfair Display", name: "Playfair Display", preview: "Elegant Serif", category: "serif" },
  { id: "Merriweather", name: "Merriweather", preview: "Classic Serif", category: "serif" },
  { id: "Libre Baskerville", name: "Libre Baskerville", preview: "Traditional", category: "serif" },
  { id: "JetBrains Mono", name: "JetBrains Mono", preview: "Monospace", category: "mono" },
  { id: "Space Mono", name: "Space Mono", preview: "Retro Mono", category: "mono" },
  { id: "Source Code Pro", name: "Source Code Pro", preview: "Code Style", category: "mono" },
  { id: "IBM Plex Mono", name: "IBM Plex Mono", preview: "Tech Mono", category: "mono" },
  { id: "Roboto Mono", name: "Roboto Mono", preview: "Clean Mono", category: "mono" },
  { id: "Oxanium", name: "Oxanium", preview: "Futuristic", category: "display" },
];

export function ThemeCustomizer({ settings, onChange, onClose }: ThemeCustomizerProps) {
  return (
    <Card className="w-full max-w-md p-6" data-testid="card-theme-customizer">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold flex items-center gap-2">
          <Sparkles className="w-5 h-5" />
          Customize Theme
        </h2>
        {onClose && (
          <Button variant="ghost" size="sm" onClick={onClose} data-testid="button-close-customizer">
            Done
          </Button>
        )}
      </div>

      <Tabs defaultValue="themes" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="themes" data-testid="tab-themes">
            <Palette className="w-4 h-4 mr-2" />
            Themes
          </TabsTrigger>
          <TabsTrigger value="fonts" data-testid="tab-fonts">
            <Type className="w-4 h-4 mr-2" />
            Fonts
          </TabsTrigger>
          <TabsTrigger value="custom" data-testid="tab-custom">
            <Palette className="w-4 h-4 mr-2" />
            Custom
          </TabsTrigger>
        </TabsList>

        <TabsContent value="themes" className="space-y-4 mt-4">
          <div className="grid grid-cols-2 gap-3 max-h-96 overflow-y-auto pr-2">
            {THEME_PRESETS.map((preset) => (
              <button
                key={preset.id}
                onClick={() => onChange({ ...settings, theme: preset.id, customBgColor: undefined, customAccentColor: undefined })}
                className={`p-4 rounded-lg border-2 transition-all hover-elevate ${
                  settings.theme === preset.id && !settings.customBgColor ? "border-primary" : "border-border"
                }`}
                style={{ backgroundColor: preset.bg }}
                data-testid={`button-theme-${preset.id}`}
              >
                <div className="text-white text-sm font-medium mb-2">{preset.name}</div>
                <div className="h-2 rounded" style={{ backgroundColor: preset.accent }} />
              </button>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="fonts" className="space-y-3 mt-4 max-h-96 overflow-y-auto pr-2">
          <div className="space-y-2">
            <h3 className="text-sm font-medium text-muted-foreground">Sans-Serif (Modern & Bold)</h3>
            {FONT_OPTIONS.filter(f => f.category === "sans").map((font) => (
              <button
                key={font.id}
                onClick={() => onChange({ ...settings, fontFamily: font.id })}
                className={`w-full p-3 text-left rounded-lg border-2 transition-all hover-elevate ${
                  settings.fontFamily === font.id ? "border-primary" : "border-border"
                }`}
                style={{ fontFamily: font.id }}
                data-testid={`button-font-${font.id.replace(/\s+/g, '-').toLowerCase()}`}
              >
                <div className="font-semibold text-base">{font.name}</div>
                <div className="text-xs text-muted-foreground">{font.preview}</div>
              </button>
            ))}
          </div>
          
          <div className="space-y-2 pt-2">
            <h3 className="text-sm font-medium text-muted-foreground">Monospace (Numbers)</h3>
            {FONT_OPTIONS.filter(f => f.category === "mono").map((font) => (
              <button
                key={font.id}
                onClick={() => onChange({ ...settings, fontFamily: font.id })}
                className={`w-full p-3 text-left rounded-lg border-2 transition-all hover-elevate ${
                  settings.fontFamily === font.id ? "border-primary" : "border-border"
                }`}
                style={{ fontFamily: font.id }}
                data-testid={`button-font-${font.id.replace(/\s+/g, '-').toLowerCase()}`}
              >
                <div className="font-semibold text-base">{font.name}</div>
                <div className="text-xs text-muted-foreground">{font.preview}</div>
              </button>
            ))}
          </div>

          <div className="space-y-2 pt-2">
            <h3 className="text-sm font-medium text-muted-foreground">Serif & Display</h3>
            {FONT_OPTIONS.filter(f => f.category === "serif" || f.category === "display").map((font) => (
              <button
                key={font.id}
                onClick={() => onChange({ ...settings, fontFamily: font.id })}
                className={`w-full p-3 text-left rounded-lg border-2 transition-all hover-elevate ${
                  settings.fontFamily === font.id ? "border-primary" : "border-border"
                }`}
                style={{ fontFamily: font.id }}
                data-testid={`button-font-${font.id.replace(/\s+/g, '-').toLowerCase()}`}
              >
                <div className="font-semibold text-base">{font.name}</div>
                <div className="text-xs text-muted-foreground">{font.preview}</div>
              </button>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="custom" className="space-y-4 mt-4">
          <div className="space-y-3">
            <div>
              <Label htmlFor="bg-color" className="text-sm font-medium mb-2 block">
                Background Color
              </Label>
              <div className="flex gap-2">
                <Input
                  id="bg-color"
                  type="color"
                  value={settings.customBgColor || "#1a1d2e"}
                  onChange={(e) => onChange({ ...settings, customBgColor: e.target.value })}
                  className="w-20 h-10"
                  data-testid="input-bg-color"
                />
                <Input
                  type="text"
                  value={settings.customBgColor || ""}
                  onChange={(e) => onChange({ ...settings, customBgColor: e.target.value })}
                  placeholder="#1a1d2e"
                  className="flex-1"
                  data-testid="input-bg-color-text"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="text-color" className="text-sm font-medium mb-2 block">
                Text Color
              </Label>
              <div className="flex gap-2">
                <Input
                  id="text-color"
                  type="color"
                  value={settings.customTextColor || "#f2f2f2"}
                  onChange={(e) => onChange({ ...settings, customTextColor: e.target.value })}
                  className="w-20 h-10"
                  data-testid="input-text-color"
                />
                <Input
                  type="text"
                  value={settings.customTextColor || ""}
                  onChange={(e) => onChange({ ...settings, customTextColor: e.target.value })}
                  placeholder="#f2f2f2"
                  className="flex-1"
                  data-testid="input-text-color-text"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="accent-color" className="text-sm font-medium mb-2 block">
                Accent Color
              </Label>
              <div className="flex gap-2">
                <Input
                  id="accent-color"
                  type="color"
                  value={settings.customAccentColor || "#bb86fc"}
                  onChange={(e) => onChange({ ...settings, customAccentColor: e.target.value })}
                  className="w-20 h-10"
                  data-testid="input-accent-color"
                />
                <Input
                  type="text"
                  value={settings.customAccentColor || ""}
                  onChange={(e) => onChange({ ...settings, customAccentColor: e.target.value })}
                  placeholder="#bb86fc"
                  className="flex-1"
                  data-testid="input-accent-color-text"
                />
              </div>
            </div>

            <Button
              variant="outline"
              className="w-full"
              onClick={() =>
                onChange({
                  ...settings,
                  customBgColor: undefined,
                  customTextColor: undefined,
                  customAccentColor: undefined,
                })
              }
              data-testid="button-reset-custom"
            >
              Reset to Theme Preset
            </Button>
          </div>
        </TabsContent>
      </Tabs>
    </Card>
  );
}
