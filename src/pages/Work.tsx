import { Layout } from "@/components/layout/Layout";
import { CodeDivider } from "@/components/ui/CodeDivider";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { projects } from "@/data/project.data";

export default function Work() {
   return (
      <Layout>
         <section className="py-20">
            <div className="container">
               {/* Page Header */}
               <div className="max-w-2xl mb-12 opacity-0 animate-fade-in-up">
                  <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                     Work
                  </h1>
                  <p className="text-muted-foreground leading-relaxed">
                     A selection of projects showcasing systems engineering,
                     product development, and technical problem-solving. Each
                     project represents real challenges solved with measurable
                     impact.
                  </p>
               </div>

               <div className="opacity-0 animate-fade-in-up stagger-1">
                  <CodeDivider label="Projects" />
               </div>

               {/* Projects Grid */}
               <div className="grid gap-8">
                  {projects.map((project, index) => (
                     <div
                        key={project.name}
                        className={`opacity-0 animate-fade-in-up stagger-${Math.min(index + 2, 4)}`}
                     >
                        <ProjectCard
                           name={project.name}
                           slug={project.slug}
                           description={project.description}
                           stack={project.stack}
                           impact={project.impact}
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
