import { ReactNode } from "react";
interface MegaMenuProps {
  open: boolean;
  children: ReactNode;
}

export default function MegaMenu({ open, children }: MegaMenuProps) {
  if (!open) return null;
  return (
    <div className="relative">
    <div className="absolute left-0 right-0 top-full w-full bg-white shadow-xl">
    {children}
    </div>
    </div>

  );
}