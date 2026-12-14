import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { CodeDivider } from "@/components/ui/CodeDivider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Github, Linkedin, Mail, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useTranslation } from "react-i18next";

const socialLinks = [
   {
      href: "https://github.com/geekman2021",
      icon: Github,
      label: "GitHub",
      handle: "The Rak",
   },
   {
      href: "https://www.linkedin.com/in/arnaud-rakotonirina-008b88252/",
      icon: Linkedin,
      label: "LinkedIn",
      handle: "Arnaud RAKOTONIRINA",
   },
   {
      href: "mailto:rakotonirinaarnaud108@gmail.com",
      icon: Mail,
      label: "Email",
      handle: "rakotonirinaarnaud108@gmail.com",
   },
];

export default function Contact() {
   const { t } = useTranslation();
   const { toast } = useToast();
   const [isSubmitting, setIsSubmitting] = useState(false);

   const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      setIsSubmitting(true);

      // Simulate form submission
      await new Promise((resolve) => setTimeout(resolve, 1000));

      toast({
         title: t("contact.toastDescription"),
         description: t("."),
      });

      setIsSubmitting(false);
      (e.target as HTMLFormElement).reset();
   };

   return (
      <Layout>
         <section className="py-20">
            <div className="container">
               {/* Page Header */}
               <div className="max-w-2xl mb-12">
                  <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                     {t("contact.title")}
                  </h1>
                  <p className="text-muted-foreground leading-relaxed">
                     {t("contact.intro")}
                  </p>
               </div>

               <div className="grid gap-16 lg:grid-cols-2">
                  {/* Contact Form */}
                  <div className="min-w-0">
                     <CodeDivider label={t("contact.sendTitle")} />

                     <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                           <Label htmlFor="name" className="font-mono text-sm">
                              {t("contact.nameLabel")}
                           </Label>
                           <Input
                              id="name"
                              name="name"
                              placeholder={t("contact.namePlaceholder")}
                              required
                              className="bg-card border-border font-mono text-sm"
                           />
                        </div>

                        <div className="space-y-2">
                           <Label htmlFor="email" className="font-mono text-sm">
                              {t("contact.emailLabel")}
                           </Label>
                           <Input
                              id="email"
                              name="email"
                              type="email"
                              placeholder={t("contact.emailPlaceholder")}
                              required
                              className="bg-card border-border font-mono text-sm"
                           />
                        </div>

                        <div className="space-y-2">
                           <Label
                              htmlFor="message"
                              className="font-mono text-sm"
                           >
                              {t("Message")}
                           </Label>
                           <Textarea
                              id="message"
                              name="message"
                              placeholder={t("contact.messagePlaceholder")}
                              rows={6}
                              required
                              className="bg-card border-border font-mono text-sm resize-none"
                           />
                        </div>

                        <Button
                           type="submit"
                           disabled={isSubmitting}
                           className="font-mono"
                        >
                           {isSubmitting ? (
                              t("contact.send")
                           ) : (
                              <>
                                 {t("contact.send")}
                                 <Send className="ml-2 h-4 w-4" />
                              </>
                           )}
                        </Button>
                     </form>
                  </div>

                  {/* Social Links */}
                  <div className="min-w-0">
                     <CodeDivider label={t("contact.connectTitle")} />

                     <div className="space-y-6">
                        {socialLinks.map((link) => (
                           <a
                              key={link.label}
                              href={link.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-4 p-4 bg-card border border-border rounded-lg hover:border-primary/50 transition-colors group"
                           >
                              <div className="flex shrink-0 items-center justify-center w-12 h-12 bg-secondary rounded-lg group-hover:bg-primary/10 transition-colors">
                                 <link.icon className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                              </div>
                              <div className="min-w-0">
                                 <p className="font-mono text-sm text-foreground group-hover:text-primary transition-colors">
                                    {t(link.label)}
                                 </p>
                                 <p className="font-mono text-xs text-muted-foreground [overflow-wrap:anywhere]">
                                    {link.handle}
                                 </p>
                              </div>
                           </a>
                        ))}
                     </div>

                     {/* Availability */}
                     <div className="mt-8 p-4 bg-card border border-border rounded-lg">
                        <p className="font-mono text-xs text-muted-foreground mb-2">
                           {t("contact.availabilityLabel")}
                        </p>
                        <p className="text-sm text-foreground">
                           {t("contact.availabilityText")}
                        </p>
                     </div>
                  </div>
               </div>
            </div>
         </section>
      </Layout>
   );
}
