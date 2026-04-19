import { Twitter, Instagram, Youtube, Facebook } from 'lucide-react';

const Footer = () => {
  const sponsors = [
    { name: "Pirelli", logo: "/logos/pirelli.png" },
    { name: "Aramco", logo: "/logos/aramco.png" },
    { name: "DHL", logo: "/logos/dhl.png" },
    { name: "AWS", logo: "/logos/aws.png" },
    { name: "Qatar Airways", logo: "/logos/qatar.png" },
    { name: "Salesforce", logo: "/logos/salesforce.png" },
    { name: "Lenovo", logo: "/logos/lenovo.png" },
    { name: "Crypto.com", logo: "/logos/crypto.png" },
    { name: "MSC Cruises", logo: "/logos/msc.png" },
    { name: "Heineken", logo: "/logos/heineken.png" },
    { name: "American Express", logo: "/logos/american.png" },
    { name: "Paramount+", logo: "/logos/para.png" }
  ];

  return (
    <footer className="bg-f1-dark pt-32 pb-12 border-t border-f1-border">
      <div className="max-w-7xl mx-auto px-4">
        {/* Sponsors Section */}
        <div className="mb-32">
          <div className="flex flex-col items-center text-center mb-16">
            <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.5em] mb-4">Global Partners</h4>
            <div className="w-12 h-1 bg-f1-red" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-12 items-center opacity-30 hover:opacity-100 transition-opacity duration-500">
            {sponsors.map((s, i) => (
              <div key={i} className="flex justify-center">
                <img 
                  src={s.logo} 
                  alt={s.name} 
                  className={`object-contain ${s.name === 'Heineken' ? 'h-8 md:h-10' : s.name === 'Lenovo' || s.name === 'AWS' || s.name === 'Pirelli' || s.name === 'Paramount+' || s.name === 'Salesforce' ? 'h-12 md:h-14' : 'h-5 md:h-6'} ${s.name === 'Heineken' ? 'brightness-0 invert' : ''}`} 
                  referrerPolicy="no-referrer" 
                />
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-f1-red flex items-center justify-center">
                <span className="font-display font-black text-white text-xs">F1</span>
              </div>
              <span className="font-display font-black tracking-tighter text-xl">TELEMETRY</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
              The pinnacle of motorsport education. Built for the next generation of Formula One fans.
            </p>
          </div>

          <div>
            <h5 className="text-white font-bold text-xs uppercase tracking-widest mb-6">Explore</h5>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><a href="#basics" className="hover:text-f1-red transition-colors">The Basics</a></li>
              <li><a href="#weekend" className="hover:text-f1-red transition-colors">Race Weekend</a></li>
              <li><a href="#teams" className="hover:text-f1-red transition-colors">Teams & Drivers</a></li>
              <li><a href="#races" className="hover:text-f1-red transition-colors">Race Calendar</a></li>
            </ul>
          </div>

          <div>
            <h5 className="text-white font-bold text-xs uppercase tracking-widest mb-6">Regulations</h5>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><a href="#rules" className="hover:text-f1-red transition-colors">Rules & Flags</a></li>
              <li><a href="#strategy" className="hover:text-f1-red transition-colors">Strategy Guide</a></li>
              <li><a href="#" className="hover:text-f1-red transition-colors">Technical Specs</a></li>
              <li><a href="#" className="hover:text-f1-red transition-colors">Glossary</a></li>
            </ul>
          </div>

          <div>
            <h5 className="text-white font-bold text-xs uppercase tracking-widest mb-6">Connect</h5>
            <div className="flex gap-4 mb-8">
              {[Twitter, Instagram, Youtube, Facebook].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 border border-f1-border flex items-center justify-center text-gray-500 hover:text-white hover:border-white transition-all">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-f1-border flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] text-gray-600 uppercase tracking-widest">
            © 2026 F1 Redesign Project by 311ditya. All rights reserved.
          </p>
          <div className="flex gap-8 text-[10px] text-gray-600 uppercase tracking-widest">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
