import { Moon, Sun, Languages } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useLanguage } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/utils";

export function DisplayPreferences() {
  const { resolvedTheme, setTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const isDark = resolvedTheme !== "light";
  const themeLabel = t(isDark ? "Switch to light theme" : "Switch to dark theme");
  return (
    <div className="flex shrink-0 items-center gap-2">
      <div role="group" aria-label={t("Language")} className="flex h-9 items-center rounded-md border border-border p-0.5">
        <Languages aria-hidden="true" className="mx-1.5 hidden h-4 w-4 text-muted-foreground sm:block" />
        {(["fr", "en"] as const).map((locale) => (
          <Button key={locale} variant="ghost" size="sm" aria-label={locale === "fr" ? "Français" : "English"} aria-pressed={language === locale}
            onClick={() => setLanguage(locale)}
            className={cn("h-7 px-2 font-mono text-xs", language === locale ? "bg-secondary text-foreground" : "text-muted-foreground")}>
            {locale.toUpperCase()}
          </Button>
        ))}
      </div>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="ghost" size="icon" className="h-9 w-9" aria-label={themeLabel} onClick={() => setTheme(isDark ? "light" : "dark")}>
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>
        </TooltipTrigger>
        <TooltipContent>{themeLabel}</TooltipContent>
      </Tooltip>
    </div>
  );
}