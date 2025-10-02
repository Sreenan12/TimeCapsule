import { useState } from "react";
import { AddCountdownDialog } from "../AddCountdownDialog";
import { Button } from "@/components/ui/button";

export default function AddCountdownDialogExample() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <Button onClick={() => setOpen(true)}>Open Add Countdown Dialog</Button>
      <AddCountdownDialog
        open={open}
        onOpenChange={setOpen}
        onSubmit={(data) => {
          console.log("Countdown submitted:", data);
          setOpen(false);
        }}
        mode="add"
      />
    </div>
  );
}
