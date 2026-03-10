// components/layout/AnnouncementBar.tsx
import { X } from "lucide-react";
import { useState } from "react";

export default function AnnouncementBar() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="bg-slate-100 text-sm">
      <div className="relative mx-auto max-w-7xl px-6 py-2 text-center">
        <span className="font-medium">
          Start Your Visa Application Today!
        </span>
        <button
          onClick={() => setVisible(false)}
          className="absolute right-6 top-1/2 -translate-y-1/2"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
}