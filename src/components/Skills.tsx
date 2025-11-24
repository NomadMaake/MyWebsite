const Skills = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      skills: ["Python", "SQL", "C#", "Bash", "R", "Scala"]
    },
    {
      title: "Data Engineering",
      skills: ["ETL Pipelines", "Data Visualization", "Data Wrangling", "Machine Learning"]
    },
    {
      title: "Data Science & ML Tools",
      skills: ["TensorFlow", "Pandas", "NumPy", "Matplotlib"]
    },
    {
      title: "Cybersecurity",
      skills: ["Threat Management", "SIEM (Splunk)", "Incident Response", "Endpoint Security"]
    },
    {
      title: "Networking",
      skills: ["Network Configuration", "Firewall Management", "Packet Tracer"]
    },
    {
      title: "Development Tools",
      skills: ["Wireshark", "Nmap", "Kali Linux", "Metasploit"]
    }
  ];

  return (
    <section id="skills" className="py-32 bg-secondary/30">
      <div className="container mx-auto px-8 md:px-16">
        <div className="max-w-6xl mx-auto">
          <div className="mb-20 animate-fade-in">
            <span className="text-xs tracking-[0.3em] uppercase text-primary font-light mb-6 block">
              Expertise
            </span>
            <h2 className="text-5xl md:text-6xl font-bold">
              Technical Skills
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
            {skillCategories.map((category, index) => (
              <div 
                key={index}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <h3 className="text-sm tracking-[0.2em] uppercase text-foreground mb-6 font-light">
                  {category.title}
                </h3>
                
                <div className="space-y-3">
                  {category.skills.map((skill, idx) => (
                    <div 
                      key={idx}
                      className="flex items-center gap-3 group"
                    >
                      <div className="w-1 h-1 rounded-full bg-primary"></div>
                      <span className="text-muted-foreground font-light group-hover:text-foreground transition-colors">
                        {skill}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
