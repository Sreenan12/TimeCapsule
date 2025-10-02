import { useState } from "react";
import { ThemeCustomizer, type ThemeSettings } from "../ThemeCustomizer";

export default function ThemeCustomizerExample() {
  const [settings, setSettings] = useState<ThemeSettings>({
    theme: "midnight",
    fontFamily: "Inter",
  });

  return (
    <ThemeCustomizer
      settings={settings}
      onChange={(newSettings) => {
        console.log("Theme settings changed:", newSettings);
        setSettings(newSettings);
      }}
      onClose={() => console.log("Customizer closed")}
    />
  );
}
