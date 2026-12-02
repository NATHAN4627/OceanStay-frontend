const statistics = [
  { value: "128+", label: "Guests who booked" },
  { value: "3+", label: "Room types" },
  { value: "2~8", label: "Guests per room" },
  { value: "24/7", label: "Front desk" },
];

export function Statistics() {
  return (
    <section className="container home-statistics" aria-label="OceanStay statistics">
      <ul className="home-statistics-list">
        {statistics.map(({ value, label }) => (
          <li key={label}>
            <strong>{value}</strong>
            <span>{label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
