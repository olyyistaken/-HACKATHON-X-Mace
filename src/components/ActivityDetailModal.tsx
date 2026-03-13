import { Activity } from "@/data/activities";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import {
  Footprints,
  Bus,
  Car,
  Users,
  Leaf,
  MapPin,
  Clock,
  ConciergeBell,
  ArrowRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useBookings } from "@/contexts/BookingsContext";
import { BookmarkPlus, BookmarkCheck } from "lucide-react";

interface TransportOption {
  id: string;
  label: string;
  icon: React.ElementType;
  co2: number; // g CO2 per km
  time: string;
  available: boolean;
  note?: string;
}

const ecoMessages = [
  "Vous aimez l'île ? Nous aussi. Laissez-la dans l'état dans lequel vous aimez tant la retrouver.",
  "Chaque geste compte : privilégiez les transports partagés quand c'est possible.",
  "La Réunion est un trésor fragile. Merci de contribuer à sa préservation.",
  "Moins d'empreinte, plus de sourires. L'île vous dit merci.",
];

function getTransportOptions(activity: Activity): TransportOption[] {
  const distKm = parseFloat(activity.distance.replace(/[^0-9.]/g, "")) / 1000 || parseFloat(activity.distance) || 0.5;
  const isClose = distKm < 2;

  return [
    {
      id: "walk",
      label: "À pied",
      icon: Footprints,
      co2: 0,
      time: isClose ? `${Math.round(distKm * 15)} min` : `${Math.round(distKm * 15)} min`,
      available: distKm < 5,
      note: distKm < 5 ? "Zéro émission !" : "Trop loin pour la marche",
    },
    {
      id: "bus",
      label: "Bus / Navette",
      icon: Bus,
      co2: Math.round(distKm * 68),
      time: `~${Math.round(distKm * 4 + 10)} min`,
      available: distKm > 1,
      note: "Réseau Car Jaune disponible",
    },
    {
      id: "carpool",
      label: "Covoiturage",
      icon: Users,
      co2: Math.round(distKm * 45),
      time: `~${Math.round(distKm * 2 + 5)} min`,
      available: activity.carpoolAvailable,
      note: activity.carpoolAvailable
        ? `${activity.interestedGuests} résident(s) intéressé(s)`
        : "Pas encore de trajet proposé",
    },
    {
      id: "car",
      label: "Voiture de location",
      icon: Car,
      co2: Math.round(distKm * 120),
      time: `~${Math.round(distKm * 2 + 3)} min`,
      available: true,
      note: "Réservation à la réception",
    },
  ];
}

function Co2Bar({ co2, maxCo2 }: { co2: number; maxCo2: number }) {
  const pct = maxCo2 > 0 ? Math.min((co2 / maxCo2) * 100, 100) : 0;
  const color =
    pct === 0
      ? "bg-primary"
      : pct < 40
        ? "bg-palm"
        : pct < 70
          ? "bg-sunset"
          : "bg-coral";

  return (
    <div className="flex items-center gap-2 flex-1">
      <div className="h-2 flex-1 rounded-full bg-muted overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: co2 === 0 ? "4px" : `${pct}%` }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className={`h-full rounded-full ${color}`}
        />
      </div>
      <span className="text-xs font-medium text-muted-foreground w-14 text-right">
        {co2 === 0 ? "0g" : `${co2}g`}
      </span>
    </div>
  );
}

export function ActivityDetailModal({
  activity,
  open,
  onOpenChange,
}: {
  activity: Activity | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const navigate = useNavigate();
  const { saveActivity, unsaveActivity, isActivitySaved } = useBookings();
  const [selectedTransport, setSelectedTransport] = useState<string | null>(null);

  if (!activity) return null;

  const saved = isActivitySaved(activity.id);

  const transportOptions = getTransportOptions(activity);
  const maxCo2 = Math.max(...transportOptions.map((t) => t.co2), 1);
  const randomEcoMsg = ecoMessages[Math.floor(Math.random() * ecoMessages.length)];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md p-0 overflow-hidden bg-card">
        {/* Hero image */}
        <div className="relative h-48 overflow-hidden">
          <img
            src={activity.image}
            alt={activity.title}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
          <div className="absolute bottom-3 left-4 right-4">
            <DialogHeader className="text-left">
              <DialogTitle className="font-display text-xl font-bold text-foreground drop-shadow-sm">
                {activity.title}
              </DialogTitle>
              <DialogDescription className="text-sm text-muted-foreground">
                {activity.description}
              </DialogDescription>
            </DialogHeader>
          </div>
        </div>

        <div className="px-4 pb-4 space-y-4">
          {/* Quick info */}
          <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" /> {activity.location} · {activity.distance}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" /> {activity.duration}
            </span>
            <span className="flex items-center gap-1">
              <Users className="h-3.5 w-3.5" /> {activity.interestedGuests} intéressé(e)s
            </span>
          </div>

          {/* Price + booking */}
          <div className="flex items-center gap-2">
            <span className={`rounded-full px-3 py-1 text-sm font-bold ${
              activity.price
                ? "bg-foreground/10 text-foreground"
                : "bg-primary/10 text-primary"
            }`}>
              {activity.price ?? "Gratuit"}
            </span>
            {activity.bookable && (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-accent">
                <ConciergeBell className="h-3.5 w-3.5" />
                Réservable à la réception
              </span>
            )}
          </div>

          {/* Transport options */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-1.5">
              <Leaf className="h-4 w-4 text-primary" />
              Comment y aller ?
            </h4>
            <p className="text-xs text-muted-foreground mb-3">
              Comparez l'empreinte carbone de chaque mode de transport (CO₂ estimé)
            </p>
            <div className="space-y-2">
              {transportOptions.map((opt) => {
                const Icon = opt.icon;
                const isSelected = selectedTransport === opt.id;
                return (
                  <motion.button
                    key={opt.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    onClick={() => {
                      if (!opt.available) return;
                      setSelectedTransport(isSelected ? null : opt.id);
                    }}
                    disabled={!opt.available}
                    className={`w-full flex items-center gap-3 p-2.5 rounded-xl border transition-all text-left ${
                      !opt.available
                        ? "opacity-40 cursor-not-allowed border-border bg-muted/30"
                        : isSelected
                          ? "border-primary bg-primary/5 shadow-sm"
                          : "border-border bg-card hover:bg-muted/30"
                    }`}
                  >
                    <div className={`rounded-lg p-2 ${isSelected ? "bg-primary/10" : "bg-muted"}`}>
                      <Icon className={`h-4 w-4 ${isSelected ? "text-primary" : "text-muted-foreground"}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-foreground">{opt.label}</span>
                        <span className="text-xs text-muted-foreground">{opt.time}</span>
                      </div>
                      <Co2Bar co2={opt.co2} maxCo2={maxCo2} />
                      {opt.note && (
                        <p className="text-[10px] text-muted-foreground mt-0.5">{opt.note}</p>
                      )}
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Eco message */}
          <div className="rounded-xl bg-primary/5 border border-primary/10 p-3 flex items-start gap-2">
            <Leaf className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
            <p className="text-xs text-primary leading-relaxed">{randomEcoMsg}</p>
          </div>

          {/* Actions */}
          <div className="flex gap-2 flex-wrap">
            <Button
              variant={saved ? "default" : "outline"}
              size="sm"
              className={saved ? "gradient-tropical text-primary-foreground flex-1" : "flex-1"}
              onClick={() => saved ? unsaveActivity(activity.id) : saveActivity(activity)}
            >
              {saved ? (
                <><BookmarkCheck className="h-4 w-4 mr-1" /> Ajouté à ma journée</>
              ) : (
                <><BookmarkPlus className="h-4 w-4 mr-1" /> Ajouter à ma journée</>
              )}
            </Button>
            {activity.bookable && (
              <Button variant="outline" size="sm">
                <ConciergeBell className="h-4 w-4 mr-1" />
                Réserver
              </Button>
            )}
            {activity.carpoolAvailable && selectedTransport === "carpool" && (
              <Button
                variant="outline"
                size="sm"
                className="flex-1"
                onClick={() => {
                  onOpenChange(false);
                  navigate("/covoiturage");
                }}
              >
                <Users className="h-4 w-4 mr-1" />
                Voir les covoiturages
                <ArrowRight className="h-3 w-3 ml-1" />
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
