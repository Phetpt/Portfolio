import type { CaseStudy } from "@/types/portfolio";
import { Modal } from "@/Components/common/Modal";
import { lazy, Suspense } from "react";
import { ErrorBoundary } from "@/Components/common/ErrorBoundary";
const ProjectDetail = lazy(() => import("./ProjectDetail"));
export function ProjectDialog({
  project,
  onClose,
}: {
  project: CaseStudy;
  onClose: () => void;
}) {
  return (
    <Modal
      title={project.title}
      onClose={onClose}
      showTitle={false}
      maxWidth="4xl"
    >
      <ErrorBoundary>
        <Suspense
          fallback={
            <p role="status" className="py-8 text-center text-ink-2">
              Loading case study…
            </p>
          }
        >
          <ProjectDetail project={project} />
        </Suspense>
      </ErrorBoundary>
    </Modal>
  );
}
