const Footer = () => {
  return (
    <footer className="bg-primary text-white py-16">
      <div className="px-6 md:px-12 max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-2xl font-bold tracking-tight">Unified Media</div>
        <div className="flex gap-8 text-sm text-white/60">
          <a href="#" className="hover:text-white transition-colors">Instagram</a>
          <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
          <a href="#" className="hover:text-white transition-colors">Twitter</a>
        </div>
        <div className="text-xs text-white/40">
          © {new Date().getFullYear()} Unified Media. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
