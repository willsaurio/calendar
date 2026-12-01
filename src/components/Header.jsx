
import { Snowflake, Sparkles } from "lucide-react";

export default function Header() {
  return (
    <header className="header">
      <div className="header-decoration">
        <Snowflake size={18} />
        <span>CHRISTMAS COLLECTION</span>
        <Snowflake size={18} />
      </div>

      <h1>
        Christmas <span>Moments</span>
      </h1>

      <p>
        24 días, 24 sorpresas y muchos recuerdos especiales.
      </p>

      <div className="header-subtitle">
        <Sparkles size={15} />
        <span>Un regalo especial cada día</span>
        <Sparkles size={15} />
      </div>
    </header>
  );
}
