
import { useEffect, useState } from "react";

function getCountdown() {
  const now = new Date();
  const year = now.getFullYear();

  let target = new Date(year, 11, 25);

  if (now >= target) {
    target = new Date(year + 1, 11, 25);
  }

  const difference = target.getTime() - now.getTime();

  return Math.ceil(difference / (1000 * 60 * 60 * 24));
}

export default function Countdown() {
  const [days, setDays] = useState(getCountdown);

  useEffect(() => {
    const timer = setInterval(() => {
      setDays(getCountdown());
    }, 60000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="countdown">
      <span className="countdown-number">{days}</span>
      <div>
        <strong>días para Navidad</strong>
        <small>La magia está cada vez más cerca</small>
      </div>
    </div>
  );
}
