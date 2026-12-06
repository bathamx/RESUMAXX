import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import Logo from "../common/Logo";

export default function AuthLayout({ children, subtitle }) {
  const location = useLocation();

  return (
    <main className="resumax-background relative flex min-h-screen items-center justify-center overflow-hidden px-5 py-12 sm:px-8">
      <div className="pointer-events-none absolute left-1/2 top-[10%] h-[350px] w-[500px] -translate-x-1/2 rounded-full bg-white/[0.045] blur-[120px]" />

      <Link
        to="/"
        className="absolute left-6 top-7 z-20 flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-white sm:left-10"
      >
        <ArrowLeft size={16} />
        Back to Home
      </Link>

      <div className="relative z-10 w-full max-w-md">
        <div className="mb-8 flex flex-col items-center text-center">
          <Link to="/" className="mb-5">
            <Logo />
          </Link>

          <p className="text-sm text-zinc-400">{subtitle}</p>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.98 }}
            transition={{
              duration: 0.65,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="glass-card p-6 sm:p-9"
          >
            {children}
          </motion.div>
        </AnimatePresence>

        <p className="mt-7 text-center text-xs text-zinc-600">
          © {new Date().getFullYear()} RESUMAX. All rights reserved.
        </p>
      </div>
    </main>
  );
}
