import type { ADR } from "@/types/portfolio";
export function ADRDetail({ adr }: { adr: ADR }) {
  return (
    <div className="space-y-6 leading-7">
      <p className="text-muted">{adr.projectId}</p>
      <section>
        <h3 className="font-semibold">Context</h3>
        <p>{adr.context}</p>
      </section>
      <section>
        <h3 className="font-semibold">Decision</h3>
        <p>{adr.decision}</p>
      </section>
      {(
        [
          ["Benefits", adr.consequencesPositive],
          ["Drawbacks", adr.consequencesNegative],
          ["Alternatives Considered", adr.alternativesConsidered],
        ] as const
      ).map(([title, items]) => (
        <section key={title}>
          <h3 className="font-semibold">{title}</h3>
          <ul className="list-disc pl-5">
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
