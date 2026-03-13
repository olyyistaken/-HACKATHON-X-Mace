import { useAuth } from "@/contexts/AuthContext";
import { useMood } from "@/contexts/MoodContext";
import { useBookings } from "@/contexts/BookingsContext";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Smile, Mountain, BookOpen, Users, Zap,
  MapPin, Clock, Car, Leaf, CalendarClock,
  BookmarkX, LayoutDashboard, ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const moodMeta: Record<string, { label: string; icon: React.ElementType; color: string }> = {
  detente: { label: "Détente", icon: Smile, color: "bg-lagoon/10 text-lagoon border-lagoon/20" },
  aventure: { label: "Aventure", icon: Mountain, color: "bg-coral/10 text-coral border-coral/20" },
  culture: { label: "Culture", icon: BookOpen, color: "bg-sunset/10 text-sunset border-sunset/20" },
  rencontre: { label: "Rencontre", icon: Users, color: "bg-palm/10 text-palm border-palm/20" },
};

const transportColors: Record<string, string> = {
  voiture: "bg-accent/10 text-accent",
  navette: "bg-primary/10 text-primary",
  vélo: "bg-palm/10 text-palm",
};

export default function DashboardPage() {
  const { user } = useAuth();
  const { mood, energy, resetMood } = useMood();
  const { savedActivities, carpoolBookings, unsaveActivity, leaveCarpool } = useBookings();
  const navigate = useNavigate();

  const meta = mood ? moodMeta[mood] : null;
  const MoodIcon = meta?.icon;

  const hasContent = mood || savedActivities.length > 0 || carpoolBookings.length > 0;

  return (
    <div className="min-h-[calc(100vh-4rem)] px-4 py-8 max-w-2xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-2">
          <LayoutDashboard className="h-6 w-6 text-primary" />
          <div>
            <h1 className="font-display text-2xl font-bold text-foreground">
              Ma journée
            </h1>
            <p className="text-sm text-muted-foreground">
              Chambre {user?.roomNumber} · {user?.guestName}
            </p>
          </div>
        </div>
      </motion.div>

      {!hasContent ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-16 text-center space-y-4"
        >
          <div className="rounded-full bg-muted w-16 h-16 flex items-center justify-center mx-auto">
            <Leaf className="h-7 w-7 text-muted-foreground" />
          </div>
          <p className="text-muted-foreground">Votre journée est encore vide.</p>
          <p className="text-sm text-muted-foreground">
            Définissez votre humeur ou explorez les activités pour commencer à planifier.
          </p>
          <div className="flex gap-2 justify-center">
            <Button onClick={() => navigate("/mood")} className="gradient-tropical text-primary-foreground">
              Définir mon mood
            </Button>
            <Button variant="outline" onClick={() => navigate("/activites")}>
              Voir les activités
            </Button>
          </div>
        </motion.div>
      ) : (
        <div className="mt-6 space-y-6">

          {/* Humeur du jour */}
          {mood && (
            <motion.section initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3">
                Humeur du jour
              </h2>
              <div className={`rounded-xl border p-4 flex items-center justify-between ${meta?.color}`}>
                <div className="flex items-center gap-3">
                  {MoodIcon && <MoodIcon className="h-5 w-5" />}
                  <div>
                    <p className="font-semibold">{meta?.label}</p>
                    <div className="flex items-center gap-1 mt-0.5 text-xs opacity-75">
                      <Zap className="h-3 w-3" />
                      Énergie {energy}/5
                    </div>
                  </div>
                </div>
                <Button variant="ghost" size="sm" className="text-xs opacity-70 hover:opacity-100" onClick={resetMood}>
                  Modifier
                </Button>
              </div>
            </motion.section>
          )}

          {/* Activités sauvegardées */}
          {savedActivities.length > 0 && (
            <motion.section initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                  Activités prévues · {savedActivities.length}
                </h2>
                <button
                  onClick={() => navigate("/activites")}
                  className="text-xs text-primary flex items-center gap-1 hover:underline"
                >
                  Explorer <ArrowRight className="h-3 w-3" />
                </button>
              </div>
              <div className="space-y-3">
                {savedActivities.map((activity, i) => (
                  <motion.div
                    key={activity.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                    className="rounded-xl border border-border bg-card shadow-soft overflow-hidden flex"
                  >
                    <div className="w-20 h-20 flex-shrink-0">
                      <img src={activity.image} alt={activity.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 p-3 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-semibold text-sm text-foreground truncate">{activity.title}</p>
                        <button
                          onClick={() => unsaveActivity(activity.id)}
                          className="text-muted-foreground hover:text-destructive transition-colors flex-shrink-0"
                          title="Retirer"
                        >
                          <BookmarkX className="h-4 w-4" />
                        </button>
                      </div>
                      <div className="mt-1 flex flex-wrap gap-2 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" /> {activity.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" /> {activity.duration}
                        </span>
                      </div>
                      <div className="mt-1.5 flex items-center gap-1.5">
                        {[1, 2, 3, 4, 5].map((i) => (
                          <Leaf key={i} className={`h-2.5 w-2.5 ${i <= activity.ecoScore ? "text-primary fill-primary" : "text-muted-foreground/20"}`} />
                        ))}
                        <span className="text-xs text-muted-foreground ml-1">
                          {activity.price ?? "Gratuit"}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.section>
          )}

          {/* Covoiturages */}
          {carpoolBookings.length > 0 && (
            <motion.section initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                  Covoiturages · {carpoolBookings.length}
                </h2>
                <button
                  onClick={() => navigate("/covoiturage")}
                  className="text-xs text-primary flex items-center gap-1 hover:underline"
                >
                  Gérer <ArrowRight className="h-3 w-3" />
                </button>
              </div>
              <div className="space-y-3">
                {carpoolBookings.map((booking, i) => (
                  <motion.div
                    key={booking.tripId}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                    className="rounded-xl border border-primary/20 bg-primary/5 p-4"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        <Car className="h-4 w-4 text-primary flex-shrink-0" />
                        <p className="font-semibold text-sm text-foreground">{booking.activity}</p>
                      </div>
                      <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${transportColors[booking.transport] ?? ""}`}>
                        {booking.transport}
                      </span>
                    </div>

                    <div className="mt-2 space-y-1 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1.5">
                        <CalendarClock className="h-3.5 w-3.5 flex-shrink-0" />
                        Départ {booking.departure} · Retour {booking.returnTime}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 flex-shrink-0 text-primary" />
                        <span className="text-primary font-medium">RDV : {booking.meetingPoint}</span>
                      </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <p className="text-xs text-muted-foreground">
                        {booking.driver} · {booking.driverContact}
                      </p>
                      <button
                        onClick={() => leaveCarpool(booking.tripId)}
                        className="text-xs text-muted-foreground hover:text-destructive transition-colors"
                      >
                        Annuler
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.section>
          )}

          {/* CTA si mood pas encore défini */}
          {!mood && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="rounded-xl border border-dashed border-border p-4 text-center space-y-2"
            >
              <p className="text-sm text-muted-foreground">Pas encore défini votre humeur du jour ?</p>
              <Button size="sm" onClick={() => navigate("/mood")} className="gradient-tropical text-primary-foreground">
                Définir mon mood
              </Button>
            </motion.div>
          )}
        </div>
      )}
    </div>
  );
}
