import React from 'react';

export default function Header() {
  return (
    <header className="flex items-center justify-between px-10 py-6 border-b border-[#eeeeee] bg-white">
      <div className="flex flex-col">
        <h1 className="text-[20px] font-bold tracking-[0.25em] uppercase text-black">
          Immigration
        </h1>
        <span className="text-[10px] tracking-[0.1em] text-gray-400 uppercase">
          Immigration expert
        </span>
      </div>
    </header>
  );
}