import { Layout } from "@/components/layout/Layout";
import { CodeDivider } from "@/components/ui/CodeDivider";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { projects } from "@/data/project.data";

import { useTranslation } from "react-i18next";

export default function Work() {
   const { t } = useTranslation();

   return (
      <Layout>
         <section className="py-20">
            <div className="container">
               {/* Page Header */}
               <div className="max-w-2xl mb-12 opacity-0 animate-fade-in-up">
                  <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                     {t("work.title")}
                  </h1>
                  <p className="text-muted-foreground leading-relaxed">
                     {t("work.intro")}
                  </p>
               </div>

               <div className="opacity-0 animate-fade-in-up stagger-1">
                  <CodeDivider label={t("projects")} />
               </div>

               {/* Projects Grid */}
               <div className="grid gap-8">
                  {projects.map((project, index) => (
                     <div
                        key={t(project.name)}
                        className={`opacity-0 animate-fade-in-up stagger-${Math.min(index + 2, 4)}`}
                     >
                        <ProjectCard
                           name={t(project.name)}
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
            </div>
         </section>
      </Layout>
   );
}
