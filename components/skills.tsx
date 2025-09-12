import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  Code2,
  Database,
  Palette,
  Globe,
  Server,
  GitBranch,
  Figma,
  Smartphone,
  Eye,
  Shield,
} from "lucide-react";

export function Skills() {
  const skillCategories = [
    {
      title: "Frontend Technologies",
      icon: <Code2 className="h-5 w-5" />,
      skills: [
        {
          name: "React/Next.js",
          level: 95,
          icon: <Globe className="h-4 w-4" />,
        },
        { name: "TypeScript", level: 90, icon: <Code2 className="h-4 w-4" /> },
        {
          name: "Tailwind CSS",
          level: 92,
          icon: <Palette className="h-4 w-4" />,
        },
        {
          name: "JavaScript (ES6+)",
          level: 94,
          icon: <Code2 className="h-4 w-4" />,
        },
      ],
    },
    {
      title: "Backend & Tools",
      icon: <Server className="h-5 w-5" />,
      skills: [
        { name: "Node.js", level: 85, icon: <Server className="h-4 w-4" /> },
        { name: "GraphQL", level: 80, icon: <Database className="h-4 w-4" /> },
        {
          name: "Git/GitHub",
          level: 90,
          icon: <GitBranch className="h-4 w-4" />,
        },
        { name: "Docker", level: 75, icon: <Server className="h-4 w-4" /> },
      ],
    },
    {
      title: "Design & UX",
      icon: <Palette className="h-5 w-5" />,
      skills: [
        { name: "Figma", level: 88, icon: <Figma className="h-4 w-4" /> },
        {
          name: "Responsive Design",
          level: 95,
          icon: <Smartphone className="h-4 w-4" />,
        },
        {
          name: "UI/UX Principles",
          level: 85,
          icon: <Eye className="h-4 w-4" />,
        },
        {
          name: "Accessibility",
          level: 82,
          icon: <Shield className="h-4 w-4" />,
        },
      ],
    },
  ];

  return (
    <section id="skills" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-playfair font-bold text-3xl sm:text-4xl lg:text-5xl text-foreground mb-4">
            Skills & Expertise
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-8"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-12">
            I&apos;m constantly learning and improving my skills to stay current
            with the latest technologies and best practices in web development.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <Card key={index} className="border-none shadow-lg">
              <CardHeader>
                <CardTitle className="text-xl font-playfair text-center flex items-center justify-center space-x-2">
                  {category.icon}
                  <span>{category.title}</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center space-x-2">
                        {skill.icon}
                        <span className="text-sm font-medium text-foreground">
                          {skill.name}
                        </span>
                      </div>
                      <span className="text-sm text-muted-foreground">
                        {skill.level}%
                      </span>
                    </div>
                    <Progress value={skill.level} className="h-2" />
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
