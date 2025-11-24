import { Card } from "@/components/ui/card";

const About = () => {
  return (
    <section id="about" className="py-32 bg-background relative overflow-hidden">
      {/* Decorative circle */}
      <div className="absolute left-[-200px] top-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-primary/20 blur-3xl" />
      
      <div className="container mx-auto px-8 md:px-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="animate-fade-in">
              <span className="text-xs tracking-[0.3em] uppercase text-primary font-light mb-6 block">
                About Me
              </span>
              <h2 className="text-5xl md:text-6xl font-bold mb-8 leading-tight">
                Mabusha<br />Maake
              </h2>
              <div className="w-16 h-[2px] bg-primary mb-8"></div>
            </div>
            
            <div className="space-y-6 animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <p className="text-muted-foreground leading-relaxed font-light">
                Resourceful Data Engineer with a strong foundation in Python, SQL, and secure 
                application development. I specialize in designing and deploying scalable ETL 
                and ELT pipelines that transform disparate data into actionable insights.
              </p>
              <p className="text-muted-foreground leading-relaxed font-light">
                Currently pursuing a Bachelor of Computer Science in Data Science at Eduvos, 
                while working as a Junior Full Stack Developer at Growth Hub, where I develop 
                secure web applications and coordinate with software leads to integrate security 
                protocols and ETL pipeline development.
              </p>
              <p className="text-muted-foreground leading-relaxed font-light">
                Committed to continuous learning and delivering innovative, reliable data solutions 
                that drive business value.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
