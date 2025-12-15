import { NavLink } from "react-router";
import { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const baseLink =
    "block text-black font-semibold border-b-2 border-transparent hover:border-black transition py-2";

  const activeLink =
    "block text-black font-semibold border-b-2 border-black py-2";

  const renderLink = (to: string, label: string, end?: boolean) => (
    <NavLink
      to={to}
      end={end}
      onClick={() => setOpen(false)}
      className={({ isActive }) =>
        isActive ? activeLink : baseLink
      }
    >
      {label}
    </NavLink>
  );

  return (
    <nav className="w-full bg-white border-b shadow-sm">
      {/* Top Bar */}
      <div className="w-full flex items-center justify-between px-15 py-5">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <img
            src="/logo.jpeg"
            alt="Logo"
            className="w-10 h-10 object-contain"
          />
          <h1 className="text-xl font-bold text-black">
            MYKONOS
          </h1>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden border-t px-6 pb-4">
          <div className="flex flex-col gap-2">
            {renderLink("/", "Home", true)}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;