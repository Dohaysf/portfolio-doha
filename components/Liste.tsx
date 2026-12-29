export default function Liste({ lignes }: { lignes: [string, string][] }) {
  return (
    <dl className="grid gap-x-4 gap-y-3 sm:grid-cols-[12rem_1fr]">
      {lignes.map(([terme, valeur]) => (
        <div key={terme} className="contents">
          <dt className="font-bold">{terme}</dt>
          <dd>{valeur}</dd>
        </div>
      ))}
    </dl>
  );
}
