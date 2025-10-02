import { useState } from "react";
import { Button } from "@/components/ui/button";
import { CountdownCard } from "@/components/CountdownCard";
import { ThemeCustomizer, type ThemeSettings } from "@/components/ThemeCustomizer";
import { AddCountdownDialog, type CountdownFormData } from "@/components/AddCountdownDialog";
import { EmptyState } from "@/components/EmptyState";
import { Plus, Settings, Moon, Sun } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

interface Countdown {
  id: string;
  name: string;
  targetDate: string;
  theme: string;
  fontFamily: string;
  customBgColor?: string;
  customTextColor?: string;
  customAccentColor?: string;
}

export default function Home() {
  const [countdowns, setCountdowns] = useState<Countdown[]>([]);
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [themeSettings, setThemeSettings] = useState<ThemeSettings>({
    theme: "midnight",
    fontFamily: "Inter",
  });
  const [isDarkMode, setIsDarkMode] = useState(true);

  const handleAddCountdown = (data: CountdownFormData) => {
    if (countdowns.length >= 3) {
      alert("Maximum 3 countdowns allowed");
      return;
    }

    const newCountdown: Countdown = {
      id: Date.now().toString(),
      name: data.name,
      targetDate: data.targetDate!.toISOString(),
      ...themeSettings,
    };

    setCountdowns([...countdowns, newCountdown]);
    setAddDialogOpen(false);
  };

  const handleEditCountdown = (id: string) => {
    setEditingId(id);
    const countdown = countdowns.find((c) => c.id === id);
    if (countdown) {
      setThemeSettings({
        theme: countdown.theme,
        fontFamily: countdown.fontFamily,
        customBgColor: countdown.customBgColor,
        customTextColor: countdown.customTextColor,
        customAccentColor: countdown.customAccentColor,
      });
    }
  };

  const handleDeleteCountdown = (id: string) => {
    if (confirm("Are you sure you want to delete this countdown?")) {
      setCountdowns(countdowns.filter((c) => c.id !== id));
    }
  };

  const handleThemeChange = (newSettings: ThemeSettings) => {
    setThemeSettings(newSettings);
    
    if (editingId) {
      setCountdowns(
        countdowns.map((c) =>
          c.id === editingId
            ? { ...c, ...newSettings }
            : c
        )
      );
    }
  };

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle("dark");
  };

  return (
    <div className="min-h-screen bg-background transition-colors">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-chart-2/10 pointer-events-none" />

      <div className="relative">
        <header className="border-b border-border/50 backdrop-blur-sm bg-background/80 sticky top-0 z-50">
          <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold" data-testid="text-app-title">
                Countdown Timers
              </h1>
              <p className="text-sm text-muted-foreground" data-testid="text-app-subtitle">
                {countdowns.length}/3 countdowns created
              </p>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleDarkMode}
                data-testid="button-toggle-theme"
              >
                {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </Button>

              {countdowns.length > 0 && (
                <>
                  <Sheet onOpenChange={(open) => {
                    if (!open) {
                      setEditingId(null);
                    }
                  }}>
                    <SheetTrigger asChild>
                      <Button variant="outline" className="gap-2" data-testid="button-open-customizer">
                        <Settings className="w-4 h-4" />
                        Customize
                      </Button>
                    </SheetTrigger>
                    <SheetContent>
                      <SheetHeader>
                        <SheetTitle>Theme Customizer</SheetTitle>
                      </SheetHeader>
                      <div className="mt-6">
                        {!editingId && (
                          <div className="mb-4 p-4 bg-muted rounded-lg">
                            <p className="text-sm font-medium mb-2">Select a countdown to customize:</p>
                            <div className="space-y-2">
                              {countdowns.map((countdown) => (
                                <Button
                                  key={countdown.id}
                                  variant={editingId === countdown.id ? "default" : "outline"}
                                  className="w-full justify-start"
                                  onClick={() => handleEditCountdown(countdown.id)}
                                  data-testid={`button-select-countdown-${countdown.id}`}
                                >
                                  {countdown.name}
                                </Button>
                              ))}
                            </div>
                          </div>
                        )}
                        {editingId && (
                          <div className="mb-4 p-3 bg-primary/10 rounded-lg border border-primary/20">
                            <p className="text-sm font-medium">
                              Editing: {countdowns.find(c => c.id === editingId)?.name}
                            </p>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="mt-2"
                              onClick={() => setEditingId(null)}
                              data-testid="button-deselect-countdown"
                            >
                              Select different countdown
                            </Button>
                          </div>
                        )}
                        <ThemeCustomizer settings={themeSettings} onChange={handleThemeChange} />
                      </div>
                    </SheetContent>
                  </Sheet>

                  <Button
                    onClick={() => setAddDialogOpen(true)}
                    disabled={countdowns.length >= 3}
                    className="gap-2"
                    data-testid="button-add-countdown"
                  >
                    <Plus className="w-4 h-4" />
                    Add Countdown
                  </Button>
                </>
              )}
            </div>
          </div>
        </header>

        <main className="max-w-6xl mx-auto px-4 py-8">
          {countdowns.length === 0 ? (
            <EmptyState onCreateClick={() => setAddDialogOpen(true)} />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {countdowns.map((countdown) => (
                <CountdownCard
                  key={countdown.id}
                  {...countdown}
                  onEdit={handleEditCountdown}
                  onDelete={handleDeleteCountdown}
                />
              ))}
            </div>
          )}
        </main>
      </div>

      <AddCountdownDialog
        open={addDialogOpen}
        onOpenChange={setAddDialogOpen}
        onSubmit={handleAddCountdown}
        mode="add"
      />
    </div>
  );
}
