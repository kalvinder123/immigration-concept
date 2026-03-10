import { useState, useRef, useEffect } from "react";
import { Search, ChevronDown, ArrowRight } from "lucide-react";
import Container from "./Container";

const MENU_DATA = {
  why: {
    title: "Why Immigration",
    links: ["About Us", "Careers", "Press"],
    featured: { type: 'why' }
  },
  business: {
    title: "For Business",
    columns: [
      { 
        label: "Business Solutions", 
        items: ["Case Management", "Workflow Automation", "Employee Engagement", "Legal Support", "Compliance Management", "HR System Integration"],
        hasButtons: true 
      },
      { label: "By Industry", items: ["Healthcare & Life Sciences", "Construction & Engineering", "Technology & Science", "Financial Services"] },
      { label: "By Visa Type", items: ["H-1B", "EB-1A", "TN", "L-1", "O-1"] }
    ],
    featured: { type: 'business' }
  },
  individuals: {
    title: "For Individuals",
    columns: [
      { 
        label: "Family-Based Immigration", 
        items: ["Marriage Green Card (AOS)", "Marriage Green Card (Consular)", "K-1 Fiancé Visa", "Removal of Conditions"],
        hasButtons: true
      },
      { label: "Career-Based Immigration", items: ["EB-1A", "E-2 Treaty Investor Visa", "O-1 Visa for Extraordinary Individuals"] }
    ],
    featured: { type: 'individuals' }
  },
  resources: {
    title: "Resources",
    links: ["Immigration Resources for Individuals", "Immigration Resources for Businesses", "Research and Reports", "Blog"],
    featured: { type: 'resources' }
  }
};

export default function Header() {
  const [megaOpen, setMegaOpen] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMegaOpen(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 w-full font-sans">
      <Container className="flex items-center justify-between h-20">
        <div className="text-2xl font-black tracking-[0.25em] text-[#1a1a1a] cursor-pointer">
          Immigration
        </div>

        <nav ref={menuRef} className="hidden md:flex items-center gap-10 text-[15px] font-medium h-full">
          {Object.entries(MENU_DATA).map(([key, data]) => (
            <div 
              key={key} 
              className="h-full flex items-center" 
              onMouseEnter={() => setMegaOpen(key)} 
              onMouseLeave={() => setMegaOpen(null)}
            >
              <button className={`flex items-center gap-1.5 transition-colors ${megaOpen === key ? 'text-black' : 'text-gray-600'}`}>
                {data.title} 
                <ChevronDown size={14} className={`transition-transform duration-300 ${megaOpen === key ? "rotate-180" : ""}`} />
              </button>

              <div className={`absolute left-0 top-[80px] w-full border-b border-gray-200 shadow-2xl transition-all duration-300 origin-top ${
                megaOpen === key ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-2"
              } ${key === 'why' ? 'bg-[#FAF9F6]' : 'bg-white'}`}>
                
                <div className={`max-w-[1400px] mx-auto px-12 flex justify-between items-start ${key === 'why' ? 'py-20' : 'py-16'}`}>
                  
            
                  <div className={`flex flex-col flex-1 ${key === 'why' ? 'ml-24' : ''}`}>
                    <h2 className={`text-[#1a1a1a] font-serif leading-tight mb-8 ${key === 'why' ? 'text-[52px] font-light' : 'text-[56px] font-medium mb-10'}`}>
                      {data.title}
                    </h2>
                    
                    <div className="flex gap-16">
              
                      {key === 'why' ? (
                        <div className="flex gap-8 pl-1">
                          <div className="w-[1px] bg-gray-300 h-28"></div>
                          <ul className="flex flex-col gap-5 pt-0.5">
                            {data.links?.map(link => <MenuLink key={link}>{link}</MenuLink>)}
                          </ul>
                        </div>
                      ) : (
                     
                        'columns' in data ? (
                          <div className={`flex ${key === 'individuals' ? 'gap-24' : 'gap-20'}`}>
                            {data.columns.map((col: any) => (
                              <div key={col.label} className={key === 'individuals' ? 'min-w-[300px]' : 'min-w-[200px]'}>
                                <h3 className={`text-[11px] font-bold uppercase tracking-[0.15em] mb-6 ${key === 'individuals' ? 'text-[#2d5c45]' : 'text-gray-400'}`}>
                                  {col.label}
                                </h3>
                                <ul className="flex flex-col gap-4">
                                  {col.items.map((item: string) => <MenuLink key={item}>{item}</MenuLink>)}
                                </ul>
                                {col.hasButtons && key === 'business' && (
                                  <div className="mt-12 flex flex-row gap-3 w-fit">
                                  <button className="bg-[#FFBF3F] px-5 py-3 rounded-md text-[13px] font-bold flex items-center gap-2 hover:bg-[#f0b135] transition-colors whitespace-nowrap">
                                  Business Overview <ArrowRight size={14} />
                                  </button>
                                  <button className="border border-gray-300 px-5 py-3 rounded-md text-[13px] font-bold flex items-center gap-2 hover:bg-gray-50 transition-colors whitespace-nowrap">
                                  Contact Us <ArrowRight size={14} />
                                  </button>
                                  </div>
                                )}
                                {col.hasButtons && key === 'individuals' && (
                                  <div className="mt-12 flex gap-3">
                                    <button className="bg-[#FFBF3F] px-5 py-3 rounded-md text-[13px] font-bold flex items-center gap-2 hover:bg-[#f0b135] transition-colors">Individuals Overview <ArrowRight size={14} /></button>
                                    <button className="border border-gray-300 px-5 py-3 rounded-md text-[13px] font-bold flex items-center gap-2 hover:bg-gray-50 transition-colors">E/O Visa Eligibility <ArrowRight size={14} /></button>
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        ) : (
                        
                          <ul className="flex flex-col gap-6">
                             {data.links?.map(link => <MenuLink key={link}>{link}</MenuLink>)}
                          </ul>
                        )
                      )}
                    </div>
                  </div>

                  {/* RIGHT SIDE FEATURED CARDS (Exact match to old code) */}
                  <div className="flex-shrink-0">
                    {key === 'why' && (
                      <div className="w-full max-w-[580px] mr-12 text-white">
                        <div className="group relative cursor-pointer overflow-hidden rounded-[24px] bg-white shadow-sm">
                          <div className="aspect-[16/9] overflow-hidden">
                            <img src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=800" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" alt="Press" />
                          </div>
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent p-10 flex flex-col justify-end">
                            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/80 mb-4 block border border-white/20 w-fit px-2 py-0.5 rounded backdrop-blur-sm">Featured Press</span>
                            <div className="flex justify-between items-end gap-10">
                              <h3 className="text-2xl font-bold leading-tight flex-1 group-hover:underline decoration-1 underline-offset-4">A New Era for Global Mobility: Immigration Welcomes Localize</h3>
                              <span className="text-[10px] font-bold text-white/50 uppercase tracking-widest whitespace-nowrap mb-1">October 1, 2025</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {key === 'business' && (
                      <div className="w-[420px] bg-[#FAF9F6] p-4 rounded-xl flex flex-col items-center">
                        <div className="w-full bg-gradient-to-br from-[#1b3d2f] to-[#2d5c45] p-10 rounded-xl aspect-[1.1/1] flex flex-col justify-center text-white relative group cursor-pointer">
                          <h3 className="text-[38px] font-serif leading-[1.1] mb-6">Corporate Immigration Modernization</h3>
                          <p className="text-lg opacity-80 font-light">Building an Immigration Program You Control</p>
                        </div>
                        <button className="w-full mt-4 bg-white border border-gray-200 py-4 px-6 rounded-lg text-[13px] font-bold flex justify-between items-center group hover:bg-gray-50 transition-colors">
                          See all business resources <ArrowRight size={18} className="text-gray-400 group-hover:translate-x-1 transition-transform" />
                        </button>
                      </div>
                    )}

                    {key === 'individuals' && (
                      <div className="w-[380px] bg-[#FAF9F6] p-10 rounded-xl flex flex-col items-center text-center">
                        <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=400" alt="Family" className="w-full aspect-[4/3] object-cover rounded-xl mb-8" />
                        <h3 className="text-[32px] font-serif leading-tight text-[#1a1a1a] mb-4">Explore visas that match your path</h3>
                        <button className="border border-gray-300 bg-white px-10 py-3 rounded-md text-[13px] font-bold flex items-center gap-2 hover:bg-gray-50 transition-colors">Get Started <ArrowRight size={14} className="text-gray-400" /></button>
                      </div>
                    )}

                    {key === 'resources' && (
                      <div className="w-[480px] bg-[#1b3d2f] p-12 rounded-2xl text-white group cursor-pointer">
                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] bg-white/10 px-3 py-1 rounded w-fit mb-8 block">Whitepaper</span>
                        <h3 className="text-[34px] font-serif leading-tight mb-10">Corporate Immigration Modernization</h3>
                        <button className="bg-[#FFBF3F] text-black font-bold px-6 py-3 rounded-md flex items-center gap-2 text-[14px]">Get the whitepaper <ArrowRight size={16} /></button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-5">
          <button className="text-gray-700 hover:scale-110 transition-transform hidden md:block">
            <Search size={20} strokeWidth={2.5} />
          </button>
          <button className="bg-[#FFBF3F] text-black font-bold px-7 py-3 rounded-md hover:bg-[#f0b135] flex items-center gap-2 text-[15px]">
            Log In <span className="text-lg leading-none">→</span>
          </button>
        </div>
      </Container>
    </header>
  );
}

// Internal component for link style consistency
const MenuLink = ({ children }: { children: React.ReactNode }) => (
  <li className="group flex items-center gap-2 cursor-pointer w-fit">
    <span className="text-[15px] text-gray-700 group-hover:text-black transition-colors font-medium">
      {children}
    </span>
    <ArrowRight 
      size={16} 
      className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-gray-400" 
    />
  </li>
);

