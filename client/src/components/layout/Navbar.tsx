import React from 'react';

const Navbar: React.FC = () => {
  const navLinks = [
    { name: 'Why Immigration', href: '#' },
    { name: 'For Business', href: '#' },
    { name: 'For Individuals', href: '#' },
  ];

  return (
    <nav className="absolute top-0 left-0 w-full z-50 flex items-center justify-between px-6 py-5 md:px-12">
      {/* Logo */}
      <div className="flex items-center">
        <span className="text-white font-bold text-2xl tracking-tighter uppercase">
          immigration
        </span>
      </div>

      {/* Navigation Links */}
      <div className="hidden lg:flex gap-10 items-center">
        {navLinks.map((link) => (
          <a 
            key={link.name} 
            href={link.href} 
            className="text-white text-sm font-medium hover:text-gray-300 transition-colors"
          >
            {link.name}
          </a>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-6">
        <button className="text-white text-sm font-semibold hidden sm:block hover:opacity-80">
          Log In
        </button>
        <button className="bg-white text-[#191F1D] px-6 py-2.5 rounded-full text-sm font-bold hover:bg-opacity-90 transition-all">
          Get Started
        </button>
      </div>
    </nav>
  );
};
export default Navbar;