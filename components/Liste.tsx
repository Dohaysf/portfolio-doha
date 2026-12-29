
export default function Liste({
  lignes,
}: {
  lignes: [string, string][];
}) {
  return (
    <dl className="grid gap-5 md:grid-cols-[12rem_1fr]">
      {lignes.map(([terme, valeur]) => (
        <div
          key={terme}
          className="grid gap-1 border-b border-line pb-4 sm:grid-cols-[12rem_1fr]"
        >
          <dt className="font-bold text-forest">{terme}</dt>
          <dd className="text-muted">{valeur}</dd>
        </div>
      ))}
    </dl>
  );
}
