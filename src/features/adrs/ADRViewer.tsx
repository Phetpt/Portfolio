import { adrsList } from "@/data/adrs";
import { SectionHeader } from "@/Components/common/SectionHeader";
import { useState } from "react";
import Button from "@/Components/common/Button";
import { Modal } from "@/Components/common/Modal";
import { ADRDetail } from "./ADRDetail";
export function ADRViewer() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = adrsList.find((adr) => adr.id === selectedId);

  return (
    <section id="adrs" className="mx-auto max-w-5xl px-6 py-16">
      <SectionHeader title="Technical Decisions" />
      <ul className="mt-8 space-y-6">
        {adrsList.map((adr) => (
          <li key={adr.id}>
            <h3 className="font-semibold">
              {adr.id} · {adr.title}
            </h3>
            <p className="text-muted">{adr.projectId}</p>

            <Button onClick={() => setSelectedId(adr.id)}>Read {adr.id}</Button>
          </li>
        ))}
      </ul>

      {selected && (
        <Modal
          title={`${selected.id} · ${selected.title}`}
          onClose={() => setSelectedId(null)}
        >
          <ADRDetail adr={selected} />
        </Modal>
      )}
    </section>
  );
}
