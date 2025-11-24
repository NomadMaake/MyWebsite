const Footer = () => {
  return (
    <footer className="py-12 bg-background border-t border-border/30">
      <div className="container mx-auto px-8 md:px-16">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground font-light text-sm">
            © {new Date().getFullYear()} Mabusha Maake
          </p>
          <p className="text-muted-foreground font-light text-sm">
            Data Engineer & Full Stack Developer
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
