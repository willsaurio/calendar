
import { useState } from "react";

import Header from "./components/Header";
import Countdown from "./components/Countdown";
import AdventGrid from "./components/AdventGrid";
import SurpriseModal from "./components/SurpriseModal";

import { surprises } from "./data/surprises";
import { useAdventCalendar } from "./hooks/useAdventCalendar";

import "./styles/global.css";
import "./styles/calendar.css";
import "./styles/modal.css";

export default function App() {
  const {
    openedDays,
    availableDay,
    openDay
  } = useAdventCalendar();

  const [selectedSurprise, setSelectedSurprise] = useState(null);

  const handleOpen = (surprise) => {
    const successfullyOpened = openDay(surprise.day);

    if (successfullyOpened) {
      setSelectedSurprise(surprise);
    }
  };

  const progress = Math.round(
    (openedDays.length / 24) * 100
  );

  return (
    <main className="app">
      <div className="background-glow glow-one" />
      <div className="background-glow glow-two" />

      <Header />

      <Countdown />

      <section className="calendar-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">DECEMBER 01 — 24</span>
            <h2>Tu calendario de sorpresas</h2>
            <p>
              Cada día esconde un pequeño detalle.
              Abre una nueva casilla cada día.

              no solo esa amorcitooooooo
            </p>
          </div>

          <div className="progress-info">
            <strong>{openedDays.length}/24</strong>
            <span>Descubiertos</span>
          </div>
        </div>

        <div className="progress-track">
          <div
            className="progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>

        <AdventGrid
          surprises={surprises}
          openedDays={openedDays}
          availableDay={availableDay}
          onOpen={handleOpen}
        />
      </section>

      <footer className="footer">
        <span>Made with love</span>
        <span>✦</span>
        <span>Christmas 2026 y un proximo año viviendo juntos amorcito</span>
      </footer>

      <SurpriseModal
        surprise={selectedSurprise}
        onClose={() => setSelectedSurprise(null)}
      />
    </main>
  );
}
