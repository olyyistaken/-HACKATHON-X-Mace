import { motion } from "framer-motion";
import { Car, Users, MapPin, Clock, Leaf, Plus, CheckCircle2, Phone, Info, CalendarClock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useBookings, CarpoolBooking } from "@/contexts/BookingsContext";

interface CarpoolTrip {
  id: string;
  activity: string;
  destination: string;
  departure: string;
  returnTime: string;
  meetingPoint: string;
  driver: string;
  driverContact: string;
  room: string;
  seats: number;
  seatsLeft: number;
  transport: "voiture" | "navette" | "vélo";
  notes: string;
}

const mockTrips: CarpoolTrip[] = [
  {
    id: "1",
    activity: "Marché de Saint-Paul",
    destination: "Saint-Paul",
    departure: "08:30",
    returnTime: "12:00",
    meetingPoint: "Parking principal de l'hôtel",
    driver: "Sophie",
    driverContact: "Chambre 23",
    room: "23",
    seats: 4,
    seatsLeft: 2,
    transport: "voiture",
    notes: "Prévoir un sac pour les courses. Retour flexible selon les achats.",
  },
  {
    id: "2",
    activity: "Snorkeling à l'Ermitage",
    destination: "Plage de l'Ermitage",
    departure: "09:00",
    returnTime: "13:30",
    meetingPoint: "Entrée de l'hôtel (côté mer)",
    driver: "Navette Hôtel",
    driverContact: "Réception – poste 0",
    room: "",
    seats: 8,
    seatsLeft: 3,
    transport: "navette",
    notes: "Apportez votre équipement de snorkeling. La navette attend 5 min max.",
  },
  {
    id: "3",
    activity: "Randonnée Cap La Houssaye",
    destination: "Cap La Houssaye",
    departure: "16:00",
    returnTime: "19:30",
    meetingPoint: "Parking principal de l'hôtel",
    driver: "Lucas",
    driverContact: "Chambre 18",
    room: "18",
    seats: 3,
    seatsLeft: 1,
    transport: "voiture",
    notes: "Chaussures de marche recommandées. Prévoir de l'eau (2L minimum).",
  },
  {
    id: "4",
    activity: "Observation des baleines",
    destination: "Port de Saint-Gilles",
    departure: "07:00",
    returnTime: "11:00",
    meetingPoint: "Entrée de l'hôtel (côté mer)",
    driver: "Navette Hôtel",
    driverContact: "Réception – poste 0",
    room: "",
    seats: 12,
    seatsLeft: 5,
    transport: "navette",
    notes: "Réservation bateau incluse. Prévoir un coupe-vent, il fait frais le matin en mer.",
  },
];

const transportColors = {
  voiture: "bg-accent/10 text-accent",
  navette: "bg-primary/10 text-primary",
  vélo: "bg-palm/10 text-palm",
};

export default function CarpoolPage() {
  const { user } = useAuth();
  const { joinCarpool, leaveCarpool, isCarpoolJoined } = useBookings();
  const [pendingTrip, setPendingTrip] = useState<CarpoolTrip | null>(null);
  const [confirmedTrip, setConfirmedTrip] = useState<CarpoolTrip | null>(null);

  const handleJoinClick = (trip: CarpoolTrip) => {
    if (isCarpoolJoined(trip.id)) {
      leaveCarpool(trip.id);
    } else {
      setPendingTrip(trip);
    }
  };

  const handleConfirm = () => {
    if (!pendingTrip) return;
    const booking: CarpoolBooking = {
      tripId: pendingTrip.id,
      activity: pendingTrip.activity,
      destination: pendingTrip.destination,
      departure: pendingTrip.departure,
      returnTime: pendingTrip.returnTime,
      meetingPoint: pendingTrip.meetingPoint,
      driver: pendingTrip.driver,
      driverContact: pendingTrip.driverContact,
      transport: pendingTrip.transport,
    };
    joinCarpool(booking);
    setConfirmedTrip(pendingTrip);
    setPendingTrip(null);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] px-4 py-8 max-w-2xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display text-2xl font-bold text-foreground flex items-center gap-2">
          <Car className="h-6 w-6 text-accent" />
          Covoiturage
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Partagez le trajet avec d'autres résidents de l'hôtel
        </p>
      </motion.div>

      <div className="mt-4 flex items-center gap-2 rounded-xl bg-primary/5 border border-primary/10 p-3">
        <Leaf className="h-4 w-4 text-primary flex-shrink-0" />
        <p className="text-xs text-primary">
          En covoiturant, vous réduisez votre empreinte carbone de <strong>60%</strong> en moyenne par trajet.
        </p>
      </div>

      <div className="mt-6 space-y-3">
        {mockTrips.map((trip, i) => {
          const isJoined = isCarpoolJoined(trip.id);
          return (
            <motion.div
              key={trip.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className={`rounded-xl border bg-card p-4 shadow-soft transition-all ${
                isJoined ? "border-primary/40 bg-primary/5" : "border-border"
              }`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-foreground">{trip.activity}</h3>
                    {isJoined && <CheckCircle2 className="h-4 w-4 text-primary" />}
                  </div>
                  <div className="mt-1.5 flex flex-wrap gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" /> {trip.destination}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" /> {trip.departure} → {trip.returnTime}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="h-3.5 w-3.5" /> {trip.seatsLeft}/{trip.seats} places
                    </span>
                  </div>
                </div>
                <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${transportColors[trip.transport]}`}>
                  {trip.transport}
                </span>
              </div>

              {isJoined && (
                <div className="mt-3 rounded-lg bg-primary/8 border border-primary/15 px-3 py-2 text-xs text-primary">
                  <span className="font-medium">RDV :</span> {trip.meetingPoint} à {trip.departure}
                </div>
              )}

              <div className="mt-3 flex items-center justify-between">
                <p className="text-xs text-muted-foreground">
                  Proposé par <strong>{trip.driver}</strong> · {trip.driverContact}
                </p>
                <Button
                  size="sm"
                  onClick={() => handleJoinClick(trip)}
                  variant={isJoined ? "outline" : "default"}
                  className={isJoined ? "border-primary/30 text-primary hover:bg-primary/5" : "gradient-tropical text-primary-foreground"}
                  disabled={trip.seatsLeft === 0 && !isJoined}
                >
                  {isJoined ? "Annuler" : "Rejoindre"}
                </Button>
              </div>
            </motion.div>
          );
        })}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="mt-6"
      >
        <Button variant="outline" className="w-full border-dashed">
          <Plus className="h-4 w-4 mr-2" />
          Proposer un trajet
        </Button>
      </motion.div>

      {/* Modal de confirmation de réservation */}
      <Dialog open={!!pendingTrip} onOpenChange={(open) => !open && setPendingTrip(null)}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Car className="h-5 w-5 text-accent" />
              Confirmer la réservation
            </DialogTitle>
            <DialogDescription>
              Vérifiez les informations avant de rejoindre ce trajet.
            </DialogDescription>
          </DialogHeader>

          {pendingTrip && (
            <div className="space-y-4">
              <div className="rounded-xl bg-muted/50 p-4 space-y-3">
                <h3 className="font-semibold text-foreground">{pendingTrip.activity}</h3>

                <div className="space-y-2 text-sm">
                  <div className="flex items-start gap-2.5 text-muted-foreground">
                    <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-foreground">Destination</p>
                      <p>{pendingTrip.destination}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 text-muted-foreground">
                    <CalendarClock className="h-4 w-4 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-foreground">Horaires</p>
                      <p>Départ {pendingTrip.departure} · Retour vers {pendingTrip.returnTime}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 text-muted-foreground">
                    <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0 text-primary" />
                    <div>
                      <p className="font-medium text-foreground">Point de rendez-vous</p>
                      <p>{pendingTrip.meetingPoint}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 text-muted-foreground">
                    <Phone className="h-4 w-4 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-foreground">Contact</p>
                      <p>{pendingTrip.driver} · {pendingTrip.driverContact}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 text-muted-foreground">
                    <Users className="h-4 w-4 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-foreground">Places restantes</p>
                      <p>{pendingTrip.seatsLeft} place{pendingTrip.seatsLeft > 1 ? "s" : ""} disponible{pendingTrip.seatsLeft > 1 ? "s" : ""}</p>
                    </div>
                  </div>
                </div>

                {pendingTrip.notes && (
                  <div className="flex items-start gap-2 rounded-lg bg-background border border-border px-3 py-2 text-xs text-muted-foreground">
                    <Info className="h-3.5 w-3.5 mt-0.5 flex-shrink-0" />
                    <p>{pendingTrip.notes}</p>
                  </div>
                )}
              </div>

              <p className="text-xs text-muted-foreground text-center">
                Chambre {user?.roomNumber} · {user?.guestName}
              </p>

              <div className="flex gap-2">
                <Button variant="outline" className="flex-1" onClick={() => setPendingTrip(null)}>
                  Annuler
                </Button>
                <Button className="flex-1 gradient-tropical text-primary-foreground" onClick={handleConfirm}>
                  Confirmer
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Modal de confirmation réussie */}
      <Dialog open={!!confirmedTrip} onOpenChange={(open) => !open && setConfirmedTrip(null)}>
        <DialogContent className="max-w-sm text-center">
          <div className="flex flex-col items-center gap-3 py-2">
            <div className="rounded-full bg-primary/10 p-4">
              <CheckCircle2 className="h-8 w-8 text-primary" />
            </div>
            <DialogTitle>Vous êtes inscrit !</DialogTitle>
            {confirmedTrip && (
              <div className="space-y-1 text-sm text-muted-foreground">
                <p>RDV à <strong className="text-foreground">{confirmedTrip.departure}</strong></p>
                <p>{confirmedTrip.meetingPoint}</p>
                <p className="text-xs mt-2">
                  Contactez <strong>{confirmedTrip.driver}</strong> ({confirmedTrip.driverContact}) en cas d'imprévu.
                </p>
              </div>
            )}
            <Button className="w-full gradient-tropical text-primary-foreground mt-2" onClick={() => setConfirmedTrip(null)}>
              Parfait !
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
