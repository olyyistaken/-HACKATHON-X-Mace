import { useMood } from "@/contexts/MoodContext";
import { getRecommendedActivities, activities as allActivities, Activity } from "@/data/activities";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Leaf, MapPin, Clock, Users, Car, ArrowRight, ConciergeBell, Smile, Mountain, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { ActivityDetailModal } from "@/components/ActivityDetailModal";
import { HelpFAB } from "@/components/HelpFAB";

function EcoLeaves({ score }: { score: number }) {
  return (
    <div className="flex gap-0.5" title={`Éco-score : ${score}/5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Leaf
          key={i}
          className={`h-3 w-3 ${i <= score ? "text-primary fill-primary" : "text-muted-foreground/20"}`}
        />
      ))}
    </div>
  );
}

function ActivityCard({ activity, index, onClick }: { activity: Activity; index: number; onClick: () => void }) {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      onClick={onClick}
      className="group rounded-2xl bg-card shadow-soft overflow-hidden border border-border hover:shadow-elevated transition-shadow cursor-pointer"
    >
      <div className="relative h-44 overflow-hidden">
        <img
          src={activity.image}
          alt={activity.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-3 right-3">
          <span className={`rounded-full px-2.5 py-1 text-xs font-bold backdrop-blur-sm ${
            activity.price 
              ? "bg-foreground/80 text-background" 
              : "bg-primary/90 text-primary-foreground"
          }`}>
            {activity.price ?? "Gratuit"}
          </span>
        </div>
        <div className="absolute top-3 left-3 flex gap-1.5">
          {activity.tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-background/90 backdrop-blur-sm px-2.5 py-0.5 text-xs font-medium text-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-lg font-semibold text-foreground">
            {activity.title}
          </h3>
          <EcoLeaves score={activity.ecoScore} />
        </div>
        <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
          {activity.description}
        </p>

        <div className="mt-3 flex flex-wrap gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5" /> {activity.distance}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" /> {activity.duration}
          </span>
          <span className="flex items-center gap-1">
            <Users className="h-3.5 w-3.5" /> {activity.interestedGuests} intéressé(e)s
          </span>
        </div>

        <div className="mt-3 flex items-center gap-2 flex-wrap">
          {activity.bookable && (
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-accent/10 border border-accent/20 px-3 py-1.5 text-xs font-medium text-accent">
              <ConciergeBell className="h-3.5 w-3.5" />
              Réservable à la réception
            </span>
          )}
          {activity.carpoolAvailable && (
            <button
              onClick={(e) => { e.stopPropagation(); navigate("/covoiturage"); }}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline"
            >
              <Car className="h-3.5 w-3.5" />
              Covoiturage
              <ArrowRight className="h-3 w-3" />
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}

const moodMeta: Record<string, { label: string; icon: React.ElementType }> = {
  detente: { label: "Détente", icon: Smile },
  aventure: { label: "Aventure", icon: Mountain },
  culture: { label: "Culture", icon: BookOpen },
  rencontre: { label: "Rencontre", icon: Users },
};

export default function ActivitiesPage() {
  const { mood, energy, resetMood } = useMood();
  const navigate = useNavigate();
  const [recommended, setRecommended] = useState<Activity[]>([]);
  const [selectedActivity, setSelectedActivity] = useState<Activity | null>(null);

  useEffect(() => {
    if (mood && energy) {
      setRecommended(getRecommendedActivities(mood, energy));
    } else {
      setRecommended(allActivities);
    }
  }, [mood, energy]);

  const meta = mood ? moodMeta[mood] : null;
  const MoodIcon = meta?.icon;

  return (
    <div className="min-h-[calc(100vh-4rem)] px-4 py-8 max-w-3xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">
            {mood ? "Vos recommandations" : "Toutes les activités"}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground flex items-center gap-1.5">
            {mood ? (
              <>
                {MoodIcon && <MoodIcon className="h-4 w-4" />}
                {meta?.label} · Énergie : {energy}/5
              </>
            ) : (
              <>{recommended.length} activités disponibles</>
            )}
          </p>
        </div>
        {mood ? (
          <Button variant="outline" size="sm" onClick={resetMood}>
            Modifier
          </Button>
        ) : (
          <Button variant="outline" size="sm" onClick={() => navigate("/mood")}>
            Définir mon envie
          </Button>
        )}
      </motion.div>

      {recommended.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-16 text-center"
        >
          <p className="text-muted-foreground">Aucune activité ne correspond à votre profil actuel.</p>
          <Button className="mt-4" onClick={resetMood}>Modifier mes préférences</Button>
        </motion.div>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {recommended.map((activity, i) => (
            <ActivityCard
              key={activity.id}
              activity={activity}
              index={i}
              onClick={() => setSelectedActivity(activity)}
            />
          ))}
        </div>
      )}

      <ActivityDetailModal
        activity={selectedActivity}
        open={!!selectedActivity}
        onOpenChange={(open) => !open && setSelectedActivity(null)}
      />

      <HelpFAB />
    </div>
  );
}
