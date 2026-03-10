import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center">
      {/* Background Video Container */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover scale-105" // scale-105 prevents white edges during play
 >
          <source 
            src="https://boundless.b-cdn.net/home/Website%20Video%20Header_final.mp4" 
            type="video/mp4" 
          />
        </video>
        {/* Overlay for contrast */}
        <div className="absolute inset-0 bg-black/35" />
      </div>

      {/* Hero Text Content */}
   <div className="relative z-10 w-full min-h-screen flex items-center justify-center px-6 md:px-12">
  <div className="max-w-3xl space-y-6 animate-in fade-in slide-in-from-bottom-6 duration-1000 text-center">
    <div className="text-white text-xs font-bold tracking-[0.3em] uppercase opacity-90">
      Immigration
    </div>
    <h2 className="text-white text-5xl md:text-8xl font-medium tracking-tight leading-[1.1]">
      Here for the <br /> journey
    </h2>
    <p className="text-white/90 text-lg md:text-xl max-w-xl leading-relaxed font-light mx-auto">
      Whether you're an HR leader hiring foreign national talent, an individual with 
      exceptional expertise, or a family looking to forge a new path.
    </p>
    <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
      <button className="group bg-[#E8FF8E] text-black px-8 py-4 rounded-sm font-bold flex items-center justify-center gap-3 hover:bg-[#d4f06b] transition-all">
        For Business
        <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </button>
      <button className="group bg-white/10 backdrop-blur-sm border border-white/40 text-white px-8 py-4 rounded-sm font-bold flex items-center justify-center gap-3 hover:bg-white/20 transition-all">
        For Individuals
        <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </button>
    </div>
  </div>
</div>




    </section>
  );
};

export default Hero;