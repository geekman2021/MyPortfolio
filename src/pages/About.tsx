import { Layout } from "@/components/layout/Layout";
import { CodeDivider } from "@/components/ui/CodeDivider";
import { TechTag } from "@/components/ui/TechTag";
import portraitAsset from "@/assets/arnaud-portrait.jpg.asset.json";
import arnaudPortrait from "@/assets/Yarn-gemini.jfif";
import { stack } from "@/data/stack.data";
import { skills } from "@/data/skill.data";

export default function About() {
   return (
      <Layout>
         <section className="py-20">
            <div className="container">
               {/* Page Header */}
               <div className="max-w-3xl mb-12 opacity-0 animate-fade-in-up">
                  <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                     About
                  </h1>
               </div>

               <div className="grid gap-16 lg:grid-cols-3">
                  {/* Main Content */}
                  <div className="lg:col-span-2 space-y-6">
                     <div className="mb-8 opacity-0 animate-fade-in-up stagger-1">
                        <div className="relative w-40 h-52 md:w-48 md:h-64 rounded-lg overflow-hidden border-2 border-primary/30 transition-all duration-300 hover:border-primary">
                           <img
                              src={arnaudPortrait}
                              alt="Arnaud RAKOTONIRINA"
                              className="w-full h-full object-cover object-center"
                           />
                        </div>
                     </div>
                     <div className="opacity-0 animate-fade-in-up stagger-1">
                        <p className="text-lg text-foreground leading-relaxed">
                           I'm{" "}
                           <span className="text-primary font-medium">
                              Arnaud RAKOTONIRINA
                           </span>
                           ,a Full Stack Software Engineer with 3 years of
                           professional experience building and maintaining web
                           applications, backend services, and scalable software
                           solutions.
                        </p>
                     </div>
                     <div className="opacity-0 animate-fade-in-up stagger-2">
                        <p className="text-muted-foreground leading-relaxed">
                           I've worked on diverse projects, from business
                           applications to intelligent document processing
                           platforms, contributing to both frontend and backend
                           development. My experience includes designing REST
                           APIs, developing microservices, integrating cloud
                           services, and implementing AI-powered features.
                        </p>
                     </div>
                     <div className="opacity-0 animate-fade-in-up stagger-3">
                        <p className="text-muted-foreground leading-relaxed">
                           I enjoy solving technical challenges and transforming
                           business requirements into reliable, maintainable,
                           and efficient software. I'm particularly interested
                           in Java/Spring Boot, React, cloud technologies, and
                           AI integration.
                        </p>
                     </div>
                     {/* 
                     <div className="opacity-0 animate-fade-in-up stagger-3">
                        <p className="text-muted-foreground leading-relaxed">
                           My approach is driven by clean code, continuous
                           learning, and building solutions that deliver real
                           value while remaining adaptable to evolving business
                           needs.
                        </p>
                     </div> */}
                     {/* <div className="opacity-0 animate-fade-in-up stagger-4">
                        <CodeDivider label="Philosophy" />
                     </div>
                     <div className="space-y-4 font-mono text-sm opacity-0 animate-fade-in-up stagger-4">
                        <p className="text-muted-foreground transition-colors hover:text-foreground">
                           <span className="text-primary">{"//"}</span> Build
                           for reliability, not just speed
                        </p>
                        <p className="text-muted-foreground transition-colors hover:text-foreground">
                           <span className="text-primary">{"//"}</span> Measure
                           impact, not just output
                        </p>
                        <p className="text-muted-foreground transition-colors hover:text-foreground">
                           <span className="text-primary">{"//"}</span> Simplify
                           complexity, don't hide it
                        </p>
                        <p className="text-muted-foreground transition-colors hover:text-foreground">
                           <span className="text-primary">{"//"}</span> Document
                           decisions, not just code
                        </p>
                     </div> */}
                  </div>

                  {/* Sidebar */}
                  <div className="space-y-8">
                     {/* Skills */}
                     <div className="opacity-0 animate-fade-in-up stagger-2">
                        <h2 className="font-mono text-sm text-primary mb-4">
                           Skills{" "}
                        </h2>
                        <ul className="space-y-2">
                           {skills.map((skill) => (
                              <li
                                 key={skill}
                                 className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                              >
                                 <span className="text-primary mr-2">→</span>
                                 {skill}
                              </li>
                           ))}
                        </ul>
                     </div>

                     {/* Tech Stack */}
                     <div className="opacity-0 animate-fade-in-up stagger-3">
                        <h2 className="font-mono text-sm text-primary mb-4">
                           Stack{" "}
                        </h2>
                        <div className="flex flex-wrap gap-2">
                           {stack.map((tech) => (
                              <TechTag key={tech}>{tech}</TechTag>
                           ))}
                        </div>
                     </div>

                     {/* Experience */}
                     <div className="opacity-0 animate-fade-in-up stagger-4">
                        <h2 className="font-mono text-sm text-primary mb-4">
                           Experience{" "}
                        </h2>
                        <div className="space-y-3 text-sm text-muted-foreground">
                           <p>3 years of professional experience</p>
                           <p>Freelance Software Development</p>
                           <p>
                              Professional experience in an IT consulting
                              company
                           </p>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </section>
      </Layout>
   );
}
