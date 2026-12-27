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
    <Modal title={project.title} onClose={onClose}>
      <ErrorBoundary>
        <Suspense fallback={<p role="status">Loading project details…</p>}>
          <ProjectDetail project={project} />
        </Suspense>
      </ErrorBoundary>
    </Modal>
  );
}
