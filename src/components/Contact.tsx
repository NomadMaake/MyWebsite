import { Button } from "@/components/ui/button";
import { Mail, Linkedin, Github, ArrowUpRight } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-32 bg-secondary/30 relative overflow-hidden">
      {/* Decorative circle */}
      <div className="absolute right-[-150px] bottom-[-150px] w-[400px] h-[400px] rounded-full bg-primary/20 blur-3xl" />
      
      <div className="container mx-auto px-8 md:px-16 relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="mb-20 animate-fade-in">
            <span className="text-xs tracking-[0.3em] uppercase text-primary font-light mb-6 block">
              Get In Touch
            </span>
            <h2 className="text-5xl md:text-6xl font-bold mb-8">
              Let's Work<br />Together
            </h2>
            <p className="text-muted-foreground font-light text-lg max-w-2xl">
              Interested in collaborating on data engineering projects? Let's connect and 
              discuss how we can create innovative solutions together.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-1 mb-16">
            <a 
              href="mailto:contact@example.com"
              className="border border-border/30 p-8 hover:bg-card/20 transition-all duration-300 group hover-glow"
            >
              <div className="flex items-start justify-between mb-4">
                <Mail className="w-6 h-6 text-primary" />
                <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
              </div>
              <p className="text-sm tracking-[0.2em] uppercase text-muted-foreground mb-2 font-light">Email</p>
              <p className="text-foreground font-light">contact@example.com</p>
            </a>

            <a 
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-border/30 p-8 hover:bg-card/20 transition-all duration-300 group hover-glow"
            >
              <div className="flex items-start justify-between mb-4">
                <Linkedin className="w-6 h-6 text-primary" />
                <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
              </div>
              <p className="text-sm tracking-[0.2em] uppercase text-muted-foreground mb-2 font-light">LinkedIn</p>
              <p className="text-foreground font-light">Connect with me</p>
            </a>

            <a 
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-border/30 p-8 hover:bg-card/20 transition-all duration-300 group hover-glow"
            >
              <div className="flex items-start justify-between mb-4">
                <Github className="w-6 h-6 text-primary" />
                <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
              </div>
              <p className="text-sm tracking-[0.2em] uppercase text-muted-foreground mb-2 font-light">GitHub</p>
              <p className="text-foreground font-light">View my code</p>
            </a>

            <div className="border border-border/30 p-8 bg-card/10 flex items-center justify-center">
              <p className="text-muted-foreground font-light text-center">
                Open to new opportunities<br />and collaborations
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
