import { motion } from "framer-motion";
import { BarChart3, Droplets, Car, Utensils, Zap, Leaf, TrendingDown } from "lucide-react";
import { useState, useMemo } from "react";
import { Slider } from "@/components/ui/slider";

interface Category {
  id: string;
  label: string;
  icon: typeof Car;
  unit: string;
  min: number;
  max: number;
  step: number;
  defaultValue: number;
  kgCO2PerUnit: number;
  color: string;
}

const categories: Category[] = [
  {
    id: "transport",
    label: "Transport (km en voiture)",
    icon: Car,
    unit: "km",
    min: 0,
    max: 100,
    step: 5,
    defaultValue: 20,
    kgCO2PerUnit: 0.21,
    color: "text-coral",
  },
  {
    id: "eau",
    label: "Eau (douches, piscine)",
    icon: Droplets,
    unit: "litres",
    min: 0,
    max: 500,
    step: 25,
    defaultValue: 150,
    kgCO2PerUnit: 0.0003,
    color: "text-accent",
  },
  {
    id: "repas",
    label: "Repas (nombre)",
    icon: Utensils,
    unit: "repas",
    min: 0,
    max: 6,
    step: 1,
    defaultValue: 3,
    kgCO2PerUnit: 2.5,
    color: "text-sunset",
  },
  {
    id: "energie",
    label: "Climatisation (heures)",
    icon: Zap,
    unit: "heures",
    min: 0,
    max: 24,
    step: 1,
    defaultValue: 6,
    kgCO2PerUnit: 0.5,
    color: "text-lagoon",
  },
];

const AVG_FRENCH_DAILY = 16.8; // kg CO2/day average French person

export default function EstimationPage() {
  const [values, setValues] = useState<Record<string, number>>(
    Object.fromEntries(categories.map((c) => [c.id, c.defaultValue]))
  );

  const totalKg = useMemo(
    () =>
      categories.reduce(
        (sum, cat) => sum + (values[cat.id] ?? 0) * cat.kgCO2PerUnit,
        0
      ),
    [values]
  );

  const percentage = Math.round((totalKg / AVG_FRENCH_DAILY) * 100);
  const isGood = totalKg < AVG_FRENCH_DAILY * 0.7;
  const isOk = totalKg < AVG_FRENCH_DAILY;

  return (
    <div className="min-h-[calc(100vh-4rem)] px-4 py-8 max-w-2xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display text-2xl font-bold text-foreground flex items-center gap-2">
          <BarChart3 className="h-6 w-6 text-sunset" />
          Mon estimation carbone
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Estimez votre consommation quotidienne pour mieux comprendre votre impact
        </p>
      </motion.div>

      {/* Total display */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.15 }}
        className={`mt-6 rounded-2xl p-6 text-center ${
          isGood
            ? "bg-primary/10 border border-primary/20"
            : isOk
            ? "bg-sunset/10 border border-sunset/20"
            : "bg-coral/10 border border-coral/20"
        }`}
      >
        <p className="text-sm text-muted-foreground">Empreinte estimée aujourd'hui</p>
        <p className="mt-2 font-display text-4xl font-bold text-foreground">
          {totalKg.toFixed(1)} <span className="text-lg font-normal text-muted-foreground">kg CO₂</span>
        </p>
        <div className="mt-2 flex items-center justify-center gap-2">
          {isGood ? (
            <Leaf className="h-4 w-4 text-primary" />
          ) : (
            <TrendingDown className="h-4 w-4 text-coral" />
          )}
          <p className={`text-sm font-medium ${isGood ? "text-primary" : isOk ? "text-sunset" : "text-coral"}`}>
            {percentage}% de la moyenne française ({AVG_FRENCH_DAILY} kg/jour)
          </p>
        </div>
      </motion.div>

      {/* Sliders */}
      <div className="mt-8 space-y-6">
        {categories.map((cat, i) => {
          const Icon = cat.icon;
          const val = values[cat.id] ?? cat.defaultValue;
          const catKg = val * cat.kgCO2PerUnit;
          return (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + i * 0.08 }}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Icon className={`h-4 w-4 ${cat.color}`} />
                  <span className="text-sm font-medium text-foreground">{cat.label}</span>
                </div>
                <span className="text-sm font-semibold text-foreground">
                  {val} {cat.unit}
                  <span className="text-xs text-muted-foreground ml-1">
                    ({catKg.toFixed(1)} kg)
                  </span>
                </span>
              </div>
              <Slider
                value={[val]}
                min={cat.min}
                max={cat.max}
                step={cat.step}
                onValueChange={(v) =>
                  setValues((prev) => ({ ...prev, [cat.id]: v[0] }))
                }
                className="cursor-pointer"
              />
            </motion.div>
          );
        })}
      </div>

      {/* Tips */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-8 rounded-xl bg-card border border-border p-4"
      >
        <h3 className="font-display text-sm font-semibold text-foreground flex items-center gap-2">
          <Leaf className="h-4 w-4 text-primary" />
          Conseils pour réduire votre impact
        </h3>
        <ul className="mt-2 space-y-1.5 text-xs text-muted-foreground">
          <li>🚲 Privilégiez le vélo électrique ou la marche pour les courts trajets</li>
          <li>🚗 Utilisez le covoiturage avec les autres résidents de l'hôtel</li>
          <li>🌡️ Réglez la climatisation à 25°C ou utilisez la ventilation naturelle</li>
          <li>🍽️ Goûtez la cuisine locale — les circuits courts réduisent l'empreinte</li>
          <li>💧 Préférez une douche courte au bain</li>
        </ul>
      </motion.div>
    </div>
  );
}
