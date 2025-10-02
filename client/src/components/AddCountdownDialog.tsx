import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";

export interface CountdownFormData {
  name: string;
  targetDate: Date | undefined;
}

export interface AddCountdownDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: CountdownFormData) => void;
  initialData?: CountdownFormData;
  mode?: "add" | "edit";
}

export function AddCountdownDialog({
  open,
  onOpenChange,
  onSubmit,
  initialData,
  mode = "add",
}: AddCountdownDialogProps) {
  const [name, setName] = useState(initialData?.name || "");
  const [date, setDate] = useState<Date | undefined>(initialData?.targetDate);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && date) {
      onSubmit({ name, targetDate: date });
      setName("");
      setDate(undefined);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md" data-testid="dialog-add-countdown">
        <DialogHeader>
          <DialogTitle>{mode === "add" ? "Create New Countdown" : "Edit Countdown"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Countdown Name</Label>
            <Input
              id="name"
              placeholder="e.g., My Birthday, Vacation Trip"
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={30}
              required
              data-testid="input-countdown-name"
            />
            <p className="text-xs text-muted-foreground">{name.length}/30 characters</p>
          </div>

          <div className="space-y-2">
            <Label>Target Date</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className="w-full justify-start text-left font-normal"
                  data-testid="button-select-date"
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date ? format(date, "PPP") : <span>Pick a date</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  initialFocus
                  disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
                  data-testid="calendar-target-date"
                />
              </PopoverContent>
            </Popover>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} data-testid="button-cancel">
              Cancel
            </Button>
            <Button type="submit" disabled={!name || !date} data-testid="button-submit-countdown">
              {mode === "add" ? "Create Countdown" : "Save Changes"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
