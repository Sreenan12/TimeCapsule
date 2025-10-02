import { Button } from "@/components/ui/button";
import { Clock } from "lucide-react";

export interface EmptyStateProps {
  onCreateClick: () => void;
}

export function EmptyState({ onCreateClick }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4" data-testid="container-empty-state">
      <div className="relative mb-8">
        <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl" />
        <div className="relative bg-card p-8 rounded-full border-2 border-primary/30">
          <Clock className="w-16 h-16 text-primary" />
        </div>
      </div>

      <h2 className="text-3xl font-bold mb-2 text-center" data-testid="text-empty-title">
        Create Your First Countdown
      </h2>
      <p className="text-muted-foreground text-center max-w-md mb-8" data-testid="text-empty-description">
        Start tracking your important events with beautiful, customizable countdown timers.
        Choose from multiple themes and make each countdown uniquely yours.
      </p>

      <Button size="lg" onClick={onCreateClick} className="gap-2" data-testid="button-create-first">
        <Clock className="w-5 h-5" />
        Create Countdown
      </Button>
    </div>
  );
}
