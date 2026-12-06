
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function Logo() {
  const { isAuthenticated } = useAuth();

  const destination = isAuthenticated ? "/dashboard" : "/";

  return (
    <Link
      to={destination}
      className="inline-flex items-center gap-1 select-none"
      aria-label="RESUMAXX home"
    >
      <span className="text-2xl font-bold tracking-tight text-white">
        RESUMAX
      </span>

      <span className="text-white text-xl -mt-3 drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]">
        ✦
      </span>
    </Link>
  );
}
