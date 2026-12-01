
import AdventCard from "./AdventCard";

export default function AdventGrid({
  surprises,
  openedDays,
  availableDay,
  onOpen
}) {
  return (
    <section className="advent-grid">
      {surprises.map((surprise) => (
        <AdventCard
          key={surprise.day}
          day={surprise}
          opened={openedDays.includes(surprise.day)}
          available={surprise.day <= availableDay}
          onClick={() => onOpen(surprise)}
        />
      ))}
    </section>
  );
}
