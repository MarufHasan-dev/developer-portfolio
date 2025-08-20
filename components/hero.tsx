import { Button } from "@/components/ui/button";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center space-y-8">
          {/* Profile Image */}
          <div className="relative mx-auto w-32 h-32 sm:w-40 sm:h-40 lg:w-48 lg:h-48">
            <Image
              src="/profile-picture.jpg"
              alt="Maruf Hasan - Frontend Developer"
              fill
              className="rounded-full object-cover border-4 border-primary/20 shadow-xl"
              priority
            />
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary/20 to-accent/20 animate-pulse" />
          </div>

          {/* Main Content */}
          <div className="space-y-6">
            <h1 className="font-playfair font-bold text-4xl sm:text-5xl lg:text-7xl text-foreground">
              Maruf Hasan
            </h1>
            <p className="text-xl sm:text-2xl lg:text-3xl text-primary font-medium">
              Frontend Developer
            </p>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              I craft beautiful, responsive web experiences with modern
              technologies. Passionate about clean code, user experience, and
              bringing creative ideas to life.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex justify-center space-x-4">
            <Button
              variant="outline"
              size="icon"
              className="rounded-full bg-transparent"
            >
              <Github size={20} />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="rounded-full bg-transparent"
            >
              <Linkedin size={20} />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="rounded-full bg-transparent"
            >
              <Mail size={20} />
            </Button>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" className="px-8 py-3 text-lg">
              View My Work
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="relative flex items-center gap-2 px-6 py-3 text-lg bg-transparent"
            >
              {/* <ArrowDown size={16} className="animate-bounce" /> */}
              <span>Download Resume</span>
            </Button>
          </div>

          {/* Scroll Indicator */}
          <Link
            href="#about"
            className="absolute -bottom-15 left-1/2 transform -translate-x-1/2 animate-bounce"
          >
            <ArrowDown size={24} className="text-muted-foreground" />
          </Link>
        </div>
      </div>
    </section>
  );
}
