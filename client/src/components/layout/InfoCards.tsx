import React from 'react';

const cards = [
  {
    category: "FAMILIES",
    title: "Together, for good",
    desc: "We handle the fine print, the government forms, and the midnight worries so you can focus on what matters.",
    img: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&q=80&w=800",
    color: "bg-[#4a7c7c]"
  },
  {
    category: "BUSINESSES",
    title: "Move fast, hire smart",
    desc: "We build immigration into your talent strategy with streamlined workflows and in-house legal support.",
    img: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800",
    color: "bg-[#d4c5b3]"
  },
  {
    category: "INDIVIDUALS",
    title: "Built for brilliance",
    desc: "We help extraordinary individuals navigate EB-1 and O-1 visas with clarity, strategy, and expert support.",
    img: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=800",
    color: "bg-[#1a2b3c]"
  }
];

const InfoCards: React.FC = () => {
  return (
    <section className="bg-[#f8fafd] py-20 px-6">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {cards.map((card, i) => (
          <div key={i} className="group relative h-[600px] overflow-hidden rounded-2xl cursor-pointer">
            {/* Background Image */}
            <img src={card.img} className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt={card.title} />
            
            {/* Dark Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            
            {/* Content */}
            <div className="absolute bottom-0 p-8 text-white">
              <span className="text-[10px] font-bold tracking-widest bg-white/20 px-2 py-1 rounded uppercase mb-4 inline-block">
                {card.category}
              </span>
              <h3 className="text-4xl font-medium mb-4">{card.title}</h3>
              <p className="text-white/80 leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {card.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default InfoCards;