
import { Link } from "react-router-dom";
import Logo from "../common/Logo";

export default function Navbar() {
  return (
    <nav
      aria-label="Main navigation"
      className="fixed left-1/2 top-5 z-50 w-[94%] max-w-6xl -translate-x-1/2"
    >
      <div className="glass flex items-center justify-between rounded-2xl !px-3 !py-2 sm:!px-5">

        {/* Logo */}
        <Link to="/" className="shrink-0">
          <Logo />
        </Link>

        {/* Navigation Links */}
        <div className="hidden items-center gap-8 md:flex lg:gap-10">
          <Link
            to="/"
            className="text-sm text-zinc-400 transition-colors hover:text-white"
          >
            Home
          </Link>

          <a
            href="#features"
            className="text-sm text-zinc-400 transition-colors hover:text-white"
          >
            Features
          </a>

          <Link
            to="/about"
            className="text-sm text-zinc-400 transition-colors hover:text-white"
          >
            About
          </Link>
        </div>

        {/* Auth Buttons */}
        <div className="flex items-center gap-3 sm:gap-5">
          <Link
            to="/login"
            className="text-sm font-medium text-zinc-300 transition-colors hover:text-white"
          >
            Login
          </Link>

          <Link
            to="/signup"
            className="rounded-full bg-white !px-3 !py-1.5 text-xs font-medium !text-black transition-all duration-300 hover:bg-zinc-200 sm:!px-4 sm:text-sm"
          >
            Sign Up
          </Link>
        </div>

      </div>
    </nav>
  );
}
