
import {
  Lock,
  Heart,
  Gift,
  Image,
  Video,
  Mail,
  Sparkles,
  Star
} from "lucide-react";

const icons = {
  heart: Heart,
  gift: Gift,
  image: Image,
  video: Video,
  mail: Mail,
  sparkles: Sparkles,
  star: Star
};

export default function AdventCard({
  day,
  opened,
  available,
  onClick
}) {
  const Icon = icons[day.icon] || Gift;

  return (
    <button
      className={`advent-card ${day.color} ${
        opened ? "opened" : ""
      } ${!available ? "locked" : ""}`}
      onClick={onClick}
      disabled={!available}
      aria-label={`Día ${day.day}${!available ? ", bloqueado" : ""}`}
    >
      <div className="card-top">
        <span className="card-day">
          {String(day.day).padStart(2, "0")}
        </span>

        {!available ? (
          <Lock size={17} />
        ) : (
          <Icon size={20} />
        )}
      </div>

      <div className="card-center">
        <Icon size={32} strokeWidth={1.4} />
      </div>

      <div className="card-bottom">
        <span>
          {opened ? "Descubierto" : available ? "Abrir sorpresa" : "Próximamente"}
        </span>
      </div>
    </button>
  );
}
