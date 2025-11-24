import { Card } from "@/components/ui/card";
import { ArrowUpRight } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "Finance Tracker",
      description: "Visual dashboard showing income, expenses, and savings trends with comprehensive insights.",
      category: "Data Application",
      number: "01"
    },
    {
      title: "Crypto Tracker",
      description: "Real-time Bitcoin and Ethereum price tracking using public APIs with auto-refresh.",
      category: "Real-time Data",
      number: "02"
    },
    {
      title: "COVID-19 Tracker",
      description: "Data-driven application tracking global COVID-19 statistics with visual presentation.",
      category: "Data Analytics",
      number: "03"
    },
    {
      title: "Email Automator",
      description: "Bulk personalized email system using SMTP with scheduling and automation support.",
      category: "Automation",
      number: "04"
    },
    {
      title: "Milestone Tracker",
      description: "Project management tool tracking tasks, deadlines, and statuses with progress visualization.",
      category: "Project Management",
      number: "05"
    },
    {
      title: "SIEM Monitoring Lab",
      description: "Personal security lab configuring Splunk for real-time event monitoring and alerts.",
      category: "Cybersecurity",
      number: "06"
    }
  ];

  return (
    <section id="projects" className="py-32 bg-background">
      <div className="container mx-auto px-8 md:px-16">
        <div className="max-w-6xl mx-auto">
          <div className="mb-20 animate-fade-in">
            <span className="text-xs tracking-[0.3em] uppercase text-primary font-light mb-6 block">
              Portfolio
            </span>
            <h2 className="text-5xl md:text-6xl font-bold">
              Featured Work
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-1">
            {projects.map((project, index) => (
              <Card 
                key={index}
                className="bg-card/30 backdrop-blur-sm border-border/30 p-10 hover:bg-card/60 transition-all duration-500 group cursor-pointer hover-glow animate-fade-in"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="flex justify-between items-start mb-6">
                  <span className="text-4xl font-light text-muted-foreground/30">
                    {project.number}
                  </span>
                  <ArrowUpRight className="w-6 h-6 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                </div>
                
                <span className="text-xs tracking-[0.2em] uppercase text-primary/70 mb-4 block font-light">
                  {project.category}
                </span>
                
                <h3 className="text-2xl font-bold mb-3 text-foreground">{project.title}</h3>
                <p className="text-muted-foreground font-light leading-relaxed">{project.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
