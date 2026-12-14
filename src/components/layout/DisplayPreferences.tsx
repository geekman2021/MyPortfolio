import { Button } from "@/components/ui/button";
import { Languages } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTranslation } from "react-i18next";

export function DisplayPreferences() {
   const { i18n, t } = useTranslation();
   const currentLang = i18n.language.startsWith("fr") ? "fr" : "en";

   return (
      <div className="flex shrink-0 items-center gap-2">
         <div
            role="group"
            aria-label={t("currentLang")}
            className="flex h-9 items-center rounded-md border border-border p-0.5"
         >
            <Languages
               aria-hidden="true"
               className="mx-1.5 hidden h-4 w-4 text-muted-foreground sm:block"
            />
            {(["fr", "en"] as const).map((locale) => {
               const isActive = currentLang === locale;
               return (
                  <Button
                     key={locale}
                     variant="ghost"
                     size="sm"
                     aria-label={locale === "fr" ? "Français" : "English"}
                     aria-pressed={currentLang === locale}
                     onClick={() => i18n.changeLanguage(locale)}
                     className={cn(
                        "h-7 px-2 font-mono text-xs",
                        isActive
                           ? "bg-secondary text-foreground"
                           : "text-muted-foreground",
                     )}
                  >
                     {locale.toUpperCase()}
                  </Button>
               );
            })}
         </div>
         {/* <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="ghost" size="icon" className="h-9 w-9" aria-label={themeLabel} onClick={() => setTheme(isDark ? "light" : "dark")}>
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>
        </TooltipTrigger>
        <TooltipContent>{themeLabel}</TooltipContent>
      </Tooltip> */}
      </div>
   );
}
