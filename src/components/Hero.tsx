import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import angelHero from "@/assets/angel-hero.jpg";

const Hero = () => {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-start overflow-hidden bg-background"
    >
      {/* Large red circle with angel image */}
      <div 
        className="absolute right-[15%] top-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full overflow-hidden"
        style={{ zIndex: 1 }}
      >
        <div 
          className="w-full h-full rounded-full bg-primary opacity-90 blur-sm absolute inset-0"
        />
        <img 
          src={angelHero} 
          alt="Angel" 
          className="w-full h-full object-cover rounded-full mix-blend-overlay opacity-80"
        />
      </div>
      
      <div className="container mx-auto px-8 md:px-16 z-10 relative">
        <div className="max-w-2xl animate-fade-in">
          <div className="mb-8">
            <span className="text-xs tracking-[0.3em] uppercase text-muted-foreground font-light">
              Our Version
            </span>
          </div>
          
          <h1 className="text-7xl md:text-8xl lg:text-9xl font-bold mb-8 tracking-tight leading-none">
            <span className="text-foreground">DATA</span>
          </h1>
          
          <p className="text-base md:text-lg text-muted-foreground mb-12 leading-relaxed max-w-md font-light">
            Building modern and scalable data solutions, the key to successful innovation and insights.
          </p>
          
          <Button 
            variant="outline"
            size="lg"
            className="rounded-full border-foreground/20 hover:border-primary hover:bg-primary/5 px-8 group"
            onClick={() => scrollToSection('about')}
          >
            <span className="mr-3">See More</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
      
      {/* Slide indicator */}
      <div className="absolute bottom-12 left-8 md:left-16 z-10 flex items-center gap-4">
        <span className="text-sm text-foreground font-light">01</span>
        <div className="w-24 h-[1px] bg-foreground/30"></div>
        <span className="text-sm text-muted-foreground font-light">03</span>
      </div>
    </section>
  );
};

export default Hero;
