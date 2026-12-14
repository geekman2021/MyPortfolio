import { Layout } from "@/components/layout/Layout";
import { CodeDivider } from "@/components/ui/CodeDivider";
import { CodeLabel } from "@/components/ui/CodeLabel";
import { TechTag } from "@/components/ui/TechTag";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useTranslation } from "react-i18next";

export default function Styleguide() {
   const { t } = useTranslation();
   return (
      <Layout>
         <section className="py-20">
            <div className="container">
               {/* Page Header */}
               <div className="max-w-2xl mb-12">
                  <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                     {t("Styleguide")}
                  </h1>
                  <p className="text-muted-foreground leading-relaxed">
                     {t(
                        "Design system documentation. A reference for colors, typography, and reusable components that make up this portfolio.",
                     )}
                  </p>
               </div>

               {/* Colors */}
               <CodeDivider label={t("Colors")} />
               <div className="grid gap-4 md:grid-cols-4 mb-16">
                  <div className="space-y-2">
                     <div className="h-20 rounded-lg bg-background border border-border" />
                     <p className="font-mono text-xs text-muted-foreground">
                        --background
                     </p>
                     <p className="font-mono text-xs text-foreground">
                        {t("Deep Black")}
                     </p>
                  </div>
                  <div className="space-y-2">
                     <div className="h-20 rounded-lg bg-card border border-border" />
                     <p className="font-mono text-xs text-muted-foreground">
                        --card
                     </p>
                     <p className="font-mono text-xs text-foreground">
                        {t("Graphite")}
                     </p>
                  </div>
                  <div className="space-y-2">
                     <div className="h-20 rounded-lg bg-primary" />
                     <p className="font-mono text-xs text-muted-foreground">
                        --primary
                     </p>
                     <p className="font-mono text-xs text-foreground">
                        {t("Neon Green")}
                     </p>
                  </div>
                  <div className="space-y-2">
                     <div className="h-20 rounded-lg bg-muted border border-border" />
                     <p className="font-mono text-xs text-muted-foreground">
                        --muted
                     </p>
                     <p className="font-mono text-xs text-foreground">
                        {t("Subtle Gray")}
                     </p>
                  </div>
               </div>

               {/* Typography */}
               <CodeDivider label={t("Typography")} />
               <div className="space-y-8 mb-16">
                  <div className="space-y-4">
                     <p className="font-mono text-xs text-primary">
                        {t("/* Headings - Inter */")}
                     </p>
                     <h1 className="text-4xl font-bold">{t("Heading 1")}</h1>
                     <h2 className="text-3xl font-bold">{t("Heading 2")}</h2>
                     <h3 className="text-2xl font-semibold">
                        {t("Heading 3")}
                     </h3>
                     <h4 className="text-xl font-semibold">{t("Heading 4")}</h4>
                  </div>
                  <div className="space-y-4">
                     <p className="font-mono text-xs text-primary">
                        {t("/* Body - Inter */")}
                     </p>
                     <p className="text-base text-foreground">
                        {t(
                           "Body text in regular weight. Used for paragraphs and main content.",
                        )}
                     </p>
                     <p className="text-sm text-muted-foreground">
                        {t(
                           "Smaller muted text for secondary information and descriptions.",
                        )}
                     </p>
                  </div>
                  <div className="space-y-4">
                     <p className="font-mono text-xs text-primary">
                        {t("/* Mono - JetBrains Mono */")}
                     </p>
                     <p className="font-mono text-base">
                        {t("Monospace text for code and technical details.")}
                     </p>
                     <p className="font-mono text-sm text-muted-foreground">
                        {t("// Comments and syntax-style elements")}
                     </p>
                  </div>
               </div>

               {/* Buttons */}
               <CodeDivider label={t("Buttons")} />
               <div className="flex flex-wrap gap-4 mb-16">
                  <Button>{t("Primary Button")}</Button>
                  <Button variant="secondary">{t("Secondary")}</Button>
                  <Button variant="outline">{t("Outline")}</Button>
                  <Button variant="ghost">{t("Ghost")}</Button>
                  <Button variant="link">{t("Link")}</Button>
               </div>

               {/* Cards */}
               <CodeDivider label={t("Cards")} />
               <div className="grid gap-4 md:grid-cols-2 mb-16">
                  <Card>
                     <CardHeader>
                        <CardTitle>{t("Card Title")}</CardTitle>
                     </CardHeader>
                     <CardContent>
                        <p className="text-sm text-muted-foreground">
                           {t(
                              "Card content with muted text for descriptions and supporting information.",
                           )}
                        </p>
                     </CardContent>
                  </Card>
                  <Card className="border-primary/50">
                     <CardHeader>
                        <CardTitle>{t("Highlighted Card")}</CardTitle>
                     </CardHeader>
                     <CardContent>
                        <p className="text-sm text-muted-foreground">
                           {t(
                              "Card with accent border for emphasis and interactive states.",
                           )}
                        </p>
                     </CardContent>
                  </Card>
               </div>

               {/* Labels & Tags */}
               <CodeDivider label={t("Labels & Tags")} />
               <div className="space-y-6">
                  <div className="space-y-2">
                     <p className="font-mono text-xs text-muted-foreground">
                        {t("Code Labels")}
                     </p>
                     <div className="flex flex-wrap gap-4">
                        <CodeLabel>{t("Featured")}</CodeLabel>
                        <CodeLabel>{t("New")}</CodeLabel>
                        <CodeLabel>{t("In Progress")}</CodeLabel>
                     </div>
                  </div>
                  <div className="space-y-2">
                     <p className="font-mono text-xs text-muted-foreground">
                        {t("Tech Tags")}
                     </p>
                     <div className="flex flex-wrap gap-2">
                        <TechTag>{t("React")}</TechTag>
                        <TechTag>{t("TypeScript")}</TechTag>
                        <TechTag>{t("Node.js")}</TechTag>
                        <TechTag>{t("PostgreSQL")}</TechTag>
                     </div>
                  </div>
               </div>
            </div>
         </section>
      </Layout>
   );
}
