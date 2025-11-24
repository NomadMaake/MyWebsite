import { Card } from "@/components/ui/card";

const Experience = () => {
  const experiences = [
    {
      company: "Growth Hub",
      role: "Junior Full Stack Developer",
      period: "May 2024 - Present",
      description: "Developed secure web applications using Python and SQL to enhance data flow management. Coordinated with software leads to integrate security protocols and ETL pipeline development.",
      current: true
    },
    {
      company: "Forage",
      role: "Mastercard Cybersecurity Virtual Experience",
      period: "Dec 2024 - Jan 2025",
      description: "Analyzed phishing threats and developed internal awareness training. Enhanced simulated enterprise security posture by assessing and converting varied data into actionable insights."
    },
    {
      company: "Datacom",
      role: "Junior Cybersecurity Analyst Intern",
      period: "2024 - Dec 2024",
      description: "Conducted simulated investigations with Splunk, processing structured and unstructured data. Compiled comprehensive risk and vulnerability reports by parsing diverse data sets."
    }
  ];

  return (
    <section id="experience" className="py-32 bg-secondary/30">
      <div className="container mx-auto px-8 md:px-16">
        <div className="max-w-5xl mx-auto">
          <div className="mb-20 animate-fade-in">
            <span className="text-xs tracking-[0.3em] uppercase text-primary font-light mb-6 block">
              Experience
            </span>
            <h2 className="text-5xl md:text-6xl font-bold">
              Career Path
            </h2>
          </div>

          <div className="space-y-1">
            {experiences.map((exp, index) => (
              <Card 
                key={index} 
                className="bg-card/50 backdrop-blur-sm border-border/30 p-8 hover:bg-card/80 transition-all duration-500 hover-glow animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="grid md:grid-cols-[200px_1fr] gap-8">
                  <div>
                    <p className="text-sm text-muted-foreground font-light mb-2">{exp.period}</p>
                    {exp.current && (
                      <span className="text-xs text-primary border border-primary/30 px-3 py-1 rounded-full">
                        Current
                      </span>
                    )}
                  </div>
                  
                  <div>
                    <h3 className="text-2xl font-bold text-foreground mb-2">{exp.role}</h3>
                    <p className="text-primary font-light mb-4">{exp.company}</p>
                    <p className="text-muted-foreground leading-relaxed font-light">
                      {exp.description}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
