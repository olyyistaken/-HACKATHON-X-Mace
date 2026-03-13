import { useNavigate } from "react-router-dom";
import { useMood, Mood, EnergyLevel } from "@/contexts/MoodContext";
import { useAuth } from "@/contexts/AuthContext";
import { motion } from "framer-motion";
import { Smile, Mountain, BookOpen, Users, Zap, Info, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

const moods: { id: Mood; label: string; icon: typeof Smile; description: string; color: string }[] = [
  { id: "detente", label: "Détente", icon: Smile, description: "Relaxation, bien-être, calme", color: "bg-lagoon/10 border-lagoon/30 hover:border-lagoon" },
  { id: "aventure", label: "Aventure", icon: Mountain, description: "Sport, nature, adrénaline", color: "bg-coral/10 border-coral/30 hover:border-coral" },
  { id: "culture", label: "Culture", icon: BookOpen, description: "Patrimoine, artisanat, histoire", color: "bg-sunset/10 border-sunset/30 hover:border-sunset" },
  { id: "rencontre", label: "Rencontre", icon: Users, description: "Échanges, partage, communauté", color: "bg-palm/10 border-palm/30 hover:border-palm" },
];

export default function MoodCheckPage() {
  const { mood, energy, setMood, setEnergy } = useMood();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleContinue = () => {
    if (mood && energy) navigate("/activites");
  };

  return (
    <TooltipProvider>
    <div className="min-h-[calc(100vh-4rem)] px-4 py-8 max-w-2xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="font-display text-3xl font-bold text-foreground">
          Bonjour {user?.guestName?.split(" ")[0]}
        </h1>
        <div className="mt-2 flex items-center gap-1.5">
          <p className="text-muted-foreground">Comment vous sentez-vous ce matin ?</p>
          <Tooltip>
            <TooltipTrigger asChild>
              <button className="rounded-full text-muted-foreground hover:text-foreground transition-colors">
                <Info className="h-3.5 w-3.5" />
              </button>
            </TooltipTrigger>
            <TooltipContent side="right" className="max-w-[200px] text-center">
              <p className="font-semibold mb-1">Comment ça marche ?</p>
              <p className="text-xs">1. Choisissez votre humeur du jour</p>
              <p className="text-xs">2. Indiquez votre niveau d'énergie</p>
              <p className="text-xs mt-1 text-muted-foreground">Nous nous chargeons de vous proposer des activités</p>
            </TooltipContent>
          </Tooltip>
        </div>

        {/* Récapitulatif des sélections */}
        {(mood || energy) && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-3 flex items-center gap-2 flex-wrap"
          >
            {mood && (
              <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                {moods.find(m => m.id === mood)?.label}
              </span>
            )}
            {energy && (
              <span className="inline-flex items-center gap-1 rounded-full bg-sunset/10 px-2.5 py-0.5 text-xs font-medium text-sunset">
                Énergie {energy}/5
              </span>
            )}
            {(!mood || !energy) && (
              <span className="text-xs text-muted-foreground">
                {!mood ? "Choisissez une humeur" : "Choisissez votre niveau d'énergie"}
              </span>
            )}
          </motion.div>
        )}
      </motion.div>

      {/* Mood selection */}
      <div className="mt-8">
        <h2 className="font-display text-lg font-semibold text-foreground mb-4">
          Votre humeur du jour
        </h2>
        <div className="grid grid-cols-2 gap-3">
          {moods.map((m, i) => {
            const Icon = m.icon;
            return (
              <motion.button
                key={m.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
                onClick={() => setMood(m.id)}
                className={`relative rounded-xl border-2 p-4 text-left transition-all ${m.color} ${
                  mood === m.id
                    ? "ring-2 ring-primary shadow-glow-primary scale-[1.02]"
                    : "border-border"
                }`}
              >
                {mood === m.id && (
                  <div className="absolute top-2 right-2">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                  </div>
                )}
                <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${
                  mood === m.id ? "bg-primary/15" : "bg-muted"
                }`}>
                  <Icon className={`h-5 w-5 ${mood === m.id ? "text-primary" : "text-muted-foreground"}`} />
                </div>
                <p className={`mt-2 font-semibold text-sm ${mood === m.id ? "text-primary" : "text-foreground"}`}>{m.label}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{m.description}</p>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Energy level */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: mood ? 1 : 0.4 }}
        className="mt-8"
      >
        <h2 className="font-display text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Zap className="h-5 w-5 text-sunset" />
          Niveau d'énergie
        </h2>
        <div className="flex gap-2">
          {([1, 2, 3, 4, 5] as EnergyLevel[]).map((level) => (
            <button
              key={level}
              onClick={() => setEnergy(level)}
              className={`flex-1 rounded-xl py-3 text-center font-semibold transition-all ${
                energy === level
                  ? "gradient-tropical text-primary-foreground shadow-glow-primary scale-105"
                  : energy && energy >= level
                  ? "bg-primary/10 text-primary"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {level}
            </button>
          ))}
        </div>
        <div className="flex justify-between mt-1.5 text-xs text-muted-foreground px-1">
          <span>Zen</span>
          <span>Énergique</span>
        </div>
      </motion.div>

      {/* Continue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: mood && energy ? 1 : 0 }}
        className="mt-10"
      >
        <Button
          onClick={handleContinue}
          disabled={!mood || !energy}
          className="w-full h-12 gradient-tropical text-primary-foreground font-semibold text-base shadow-glow-primary"
        >
          Découvrir mes activités
        </Button>
      </motion.div>
    </div>
    </TooltipProvider>
  );
}
