import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { motion } from "framer-motion";
import { Leaf } from "lucide-react";

export default function LoginPage() {
  const [roomNumber, setRoomNumber] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (login(roomNumber, password)) {
      navigate("/mood");
    } else {
      setError("Numéro de chambre ou code d'accès incorrect");
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-between bg-[hsl(192,35%,15%)] overflow-hidden">
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[hsl(192,40%,12%)] via-[hsl(192,35%,16%)] to-[hsl(192,30%,20%)]" />

      {/* Eco badge */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="relative z-10 mt-6"
      >
        <div className="flex items-center gap-2 rounded-full border border-[hsl(192,20%,30%)] bg-[hsl(192,25%,20%)/0.4] px-5 py-2 backdrop-blur-sm">
          <span className="text-xs font-semibold tracking-[0.15em] text-[hsl(45,40%,80%)]">
            VOTRE SÉJOUR, VOS ENVIES
          </span>
        </div>
      </motion.div>

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center w-full max-w-lg px-6 flex-1 justify-center -mt-6">
        {/* Hotel branding */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-center mb-10"
        >
          <p className="text-xs tracking-[0.25em] text-[hsl(45,30%,65%)] mb-3 font-medium">
            HÔTEL & RESORT
          </p>
          <h1 className="font-display text-5xl md:text-6xl font-bold text-[hsl(40,30%,92%)] tracking-wide">
            BOUCAN CANOT
          </h1>
          <div className="flex items-center gap-3 mt-4 justify-center">
            <div className="h-px w-10 bg-[hsl(45,40%,50%)]" />
            <p className="text-xs tracking-[0.2em] text-[hsl(45,40%,55%)] font-medium">
              SAINT-GILLES · ÎLE DE LA RÉUNION
            </p>
            <div className="h-px w-10 bg-[hsl(45,40%,50%)]" />
          </div>
        </motion.div>

        {/* Login card */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="w-full"
        >
          <div className="rounded-2xl border border-[hsl(192,20%,28%)] bg-[hsl(192,25%,18%)/0.6] backdrop-blur-md p-8">
            <h2 className="font-display text-lg font-semibold text-[hsl(40,20%,90%)]">
              Votre espace séjour
            </h2>
            <p className="text-sm text-[hsl(192,15%,55%)] mt-1">
              Accédez à vos activités et services personnalisés
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="text-[0.68rem] font-semibold tracking-[0.12em] text-[hsl(192,15%,55%)] mb-2 block uppercase">
                  Numéro de chambre
                </label>
                <input
                  type="text"
                  placeholder="Ex : 214"
                  value={roomNumber}
                  onChange={(e) => setRoomNumber(e.target.value)}
                  required
                  className="w-full rounded-xl border border-[hsl(192,15%,30%)] bg-[hsl(192,20%,22%)] px-4 py-3.5 text-sm text-[hsl(40,20%,90%)] placeholder:text-[hsl(192,15%,40%)] focus:outline-none focus:border-[hsl(45,40%,50%)] transition-colors"
                />
              </div>

              <div>
                <label className="text-[0.68rem] font-semibold tracking-[0.12em] text-[hsl(192,15%,55%)] mb-2 block uppercase">
                  Code d'accès
                </label>
                <input
                  type="password"
                  placeholder="Fourni à la réception"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full rounded-xl border border-[hsl(192,15%,30%)] bg-[hsl(192,20%,22%)] px-4 py-3.5 text-sm text-[hsl(40,20%,90%)] placeholder:text-[hsl(192,15%,40%)] focus:outline-none focus:border-[hsl(45,40%,50%)] transition-colors"
                />
              </div>

              {error && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-sm text-[hsl(0,70%,60%)]"
                >
                  {error}
                </motion.p>
              )}

              <button
                type="submit"
                className="w-full rounded-xl bg-gradient-to-r from-[hsl(40,55%,48%)] to-[hsl(35,50%,42%)] py-3.5 text-sm font-bold tracking-[0.1em] text-[hsl(40,30%,95%)] uppercase hover:from-[hsl(40,55%,52%)] hover:to-[hsl(35,50%,46%)] transition-all shadow-[0_4px_20px_-4px_hsl(40,55%,35%/0.4)]"
              >
                Commencer mon séjour
              </button>
            </form>

            <p className="mt-4 text-center text-xs text-[hsl(192,15%,45%)]">
              Votre code est valide pour toute la durée de votre séjour
            </p>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-10 grid grid-cols-3 gap-6 text-center w-full"
        >
          {[
            { value: "30+", label: "ACTIVITÉS & SORTIES" },
            { value: "100%", label: "EXPÉRIENCES LOCALES" },
            { value: "24/7", label: "CONCIERGERIE" },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="text-2xl font-bold text-[hsl(40,20%,88%)]">{stat.value}</p>
              <p className="text-[0.6rem] tracking-[0.1em] text-[hsl(192,15%,45%)] mt-1 leading-tight">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Footer */}
      <div className="relative z-10 pb-6 pt-8">
        <p className="text-xs text-[hsl(192,15%,40%)]">
          © 2026 Boucan Canot · Tous droits réservés
        </p>
      </div>
    </div>
  );
}
