export default function Section({ id, titre, children }: { id: string; titre: string; children: React.ReactNode }) {
  return (
    <section id={id} className="border-t-2 border-line py-14">
      <h2 className="mb-5 text-3xl font-bold">{titre}</h2>
      {children}
    </section>
  );
}
