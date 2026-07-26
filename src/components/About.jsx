const About = () => {
  return (
    <section id="about" className="px-6 md:px-12 max-w-7xl mx-auto py-24 md:py-32 grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24 items-center">
      <div className="order-2 lg:order-1 relative w-full aspect-[4/5] md:aspect-square rounded-[2rem] overflow-hidden reveal-hidden">
        <img 
          src="/assets/about.jpg" 
          alt="About Unified Media" 
          className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
        />
        <div className="absolute inset-0 bg-primary/5 mix-blend-multiply"></div>
      </div>
      
      <div className="order-1 lg:order-2 space-y-6 reveal-hidden delay-200">
        <h3 className="uppercase tracking-widest text-sm text-primary/60 font-bold">About Us</h3>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-primary leading-tight">
          We are Unified Media, a creative agency helping brands grow through design, video editing, and storytelling.
        </h2>
        <div className="pt-8">
          <button className="border-b-2 border-primary pb-1 text-primary font-bold hover:text-primary/70 hover:border-primary/70 transition-colors uppercase tracking-widest text-sm">
            Meet The Team
          </button>
        </div>
      </div>
    </section>
  );
};

export default About;
