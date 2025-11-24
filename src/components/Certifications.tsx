const Certifications = () => {
  const certifications = [
    { title: "Cisco Cybersecurity Essentials", issuer: "Cisco", date: "Dec 2024" },
    { title: "Junior Cybersecurity Analyst Career Path", date: "Dec 2024" },
    { title: "Python Essentials", date: "2023" },
    { title: "Foundational C#", issuer: "Microsoft", date: "2023" },
    { title: "Networking Devices and Initial Configuration", issuer: "Cisco", date: "2023" },
    { title: "Endpoint Security", issuer: "Cisco", date: "2023" },
    { title: "Oracle Cloud Infrastructure Foundations Associate", issuer: "Oracle", date: "2023" }
  ];

  return (
    <section id="certifications" className="py-32 bg-background">
      <div className="container mx-auto px-8 md:px-16">
        <div className="max-w-5xl mx-auto">
          <div className="mb-20 animate-fade-in">
            <span className="text-xs tracking-[0.3em] uppercase text-primary font-light mb-6 block">
              Credentials
            </span>
            <h2 className="text-5xl md:text-6xl font-bold">
              Certifications
            </h2>
          </div>

          <div className="space-y-1">
            {certifications.map((cert, index) => (
              <div 
                key={index}
                className="border-b border-border/30 py-6 hover:bg-card/20 px-6 -mx-6 transition-all duration-300 animate-fade-in group"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-light text-foreground group-hover:text-primary transition-colors">
                      {cert.title}
                    </h3>
                    {cert.issuer && (
                      <p className="text-sm text-muted-foreground mt-1">{cert.issuer}</p>
                    )}
                  </div>
                  <span className="text-sm text-muted-foreground font-light">
                    {cert.date}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
