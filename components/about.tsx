import { Card, CardContent } from "@/components/ui/card";
import { Code, Palette, Zap } from "lucide-react";

export function About() {
  const highlights = [
    {
      icon: <Code className="w-6 h-6" />,
      title: "Clean Code",
      description:
        "Writing maintainable, scalable code that follows best practices",
    },
    {
      icon: <Palette className="w-6 h-6" />,
      title: "Design Focus",
      description:
        "Translating designs into pixel-perfect, responsive interfaces",
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Performance",
      description:
        "Optimizing for speed and user experience across all devices",
    },
  ];

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-playfair font-bold text-3xl sm:text-4xl lg:text-5xl text-foreground mb-4">
              About Me
            </h2>
            <div className="w-20 h-1 bg-primary mx-auto mb-8"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-lg text-muted-foreground leading-relaxed">
                Maruf Hasan is a passionate frontend developer with over 4 years
                of experience creating digital experiences that users love. I
                specialize in React, Next.js, and modern web technologies,
                always staying up-to-date with the latest trends and best
                practices.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                When I&apos;m not coding, you&apos;ll find me exploring new
                design trends, contributing to open-source projects, or sharing
                knowledge with the developer community. I believe in the power
                of collaboration and continuous learning.
              </p>
              <div className="flex flex-wrap gap-3 pt-4">
                {[
                  { name: "React", icon: <Code className="h-3 w-3" /> },
                  { name: "Next.js", icon: <Code className="h-3 w-3" /> },
                  { name: "TypeScript", icon: <Code className="h-3 w-3" /> },
                  {
                    name: "Tailwind CSS",
                    icon: <Palette className="h-3 w-3" />,
                  },
                  { name: "Supabase", icon: <Zap className="h-3 w-3" /> },
                  { name: "Node.js", icon: <Code className="h-3 w-3" /> },
                ].map((tech) => (
                  <div
                    key={tech.name}
                    className="flex items-center space-x-2 bg-primary/10 text-primary px-3 py-2 rounded-md border border-primary/20 hover:bg-primary/20 transition-colors duration-200"
                  >
                    {tech.icon}
                    <span className="text-sm font-medium">{tech.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              {highlights.map((highlight, index) => (
                <Card
                  key={index}
                  className="border-none shadow-sm hover:shadow-md transition-shadow duration-300"
                >
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                        {highlight.icon}
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg text-foreground mb-2">
                          {highlight.title}
                        </h3>
                        <p className="text-muted-foreground">
                          {highlight.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
