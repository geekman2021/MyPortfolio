import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { CodeDivider } from "@/components/ui/CodeDivider";
import { CodeLabel } from "@/components/ui/CodeLabel";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { TypingCursor } from "@/components/ui/TypingCursor";
import { ArrowRight } from "lucide-react";
import { projects } from "@/data/project.data";
import { useTranslation } from "react-i18next";

export default function Home() {
   const { t } = useTranslation();
   return (
      <Layout>
         {/* Hero Section */}
         <section className="relative min-h-[80vh] flex items-center bg-grid">
            <div className="container">
               <div className="max-w-3xl opacity-0 animate-fade-in-up">
                  {/* Code-style label */}
                  <CodeLabel className="mb-6">{t("home.badge")}</CodeLabel>

                  {/* Headline with typing cursor */}
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
                     {t("home.titleLine1")}
                     <br />
                     <span className="text-muted-foreground">
                        {t("home.titleLine2")}
                     </span>
                     {/* <TypingCursor /> */}
                  </h1>

                  {/* Subheadline */}
                  <p className="text-lg text-muted-foreground mb-8 max-w-xl leading-relaxed opacity-0 animate-fade-in-up stagger-1">
                     {t("home.intro")}
                  </p>

                  {/* CTA */}
                  <div className="opacity-0 animate-fade-in-up stagger-2">
                     <Button
                        asChild
                        size="lg"
                        className="font-mono transition-transform hover:scale-105"
                     >
                        <Link to="/work">
                           {t("home.viewWork")}
                           <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                     </Button>
                  </div>
               </div>
            </div>
         </section>

         {/* Featured Projects */}
         <section className="py-20">
            <div className="container">
               <div className="opacity-0 animate-fade-in-up">
                  <CodeDivider label={t("home.featuredWork")} />
               </div>

               <div className="grid gap-6 md:grid-cols-2">
                  {projects.map((project, index) => (
                     <div
                        key={t(project.name)}
                        className={`opacity-0 animate-fade-in-up stagger-${index + 1}`}
                     >
                        <ProjectCard
                           name={t(`projects.${project.slug}.name`)}
                           slug={project.slug}
                           description={t(
                              `projects.${project.slug}.description`,
                           )}
                           stack={project.stack}
                           impact={t(`projects.${project.slug}.impact`)}
                           className="hover-lift"
                        />
                     </div>
                  ))}
               </div>

               {/* View All Link */}
               <div className="mt-12 text-center opacity-0 animate-fade-in-up stagger-4">
                  <Link
                     to="/work"
                     className="inline-flex items-center font-mono text-sm text-muted-foreground hover:text-primary transition-colors link-underline"
                  >
                     {/* <span className="text-primary mr-2">{"//"}</span> */}
                     {t("home.viewAll")}
                     <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
               </div>
            </div>
         </section>
      </Layout>
   );
}
