import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, Phone, X, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HelpFAB() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="rounded-2xl bg-card border border-border shadow-elevated p-4 w-64 mb-2"
          >
            <h4 className="font-display text-sm font-semibold text-foreground mb-1">
              Besoin d'aide ?
            </h4>
            <p className="text-xs text-muted-foreground mb-3">
              Vous hésitez ou souhaitez plus de détails sur une activité ?
            </p>
            <div className="space-y-2">
              <Button
                variant="outline"
                size="sm"
                className="w-full justify-start gap-2"
                onClick={() => window.location.href = "tel:+262262244444"}
              >
                <Phone className="h-4 w-4 text-accent" />
                Appeler la réception
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="w-full justify-start gap-2"
                onClick={() => {
                  // Could open a chat widget in the future
                  window.location.href = "tel:+262262244444";
                }}
              >
                <MessageCircle className="h-4 w-4 text-primary" />
                Contacter le concierge
              </Button>
            </div>
            <p className="text-[10px] text-muted-foreground mt-3 text-center">
              Réception ouverte 24h/24
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileTap={{ scale: 0.9 }}
        onClick={() => setOpen(!open)}
        className="h-14 w-14 rounded-full bg-primary text-primary-foreground shadow-elevated flex items-center justify-center hover:bg-primary/90 transition-colors"
      >
        {open ? <X className="h-6 w-6" /> : <HelpCircle className="h-6 w-6" />}
      </motion.button>
    </div>
  );
}
