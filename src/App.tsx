import { lazy, Suspense } from "react";
import { HomePage } from "@/pages/home/HomePage";
import { Layout } from "@/components/layout/Layout";
import { ThemeProvider } from "@/context/ThemeProvider";
import { ErrorBoundary } from "@/components/common/ErrorBoundary";
import { currentProject, isHome, homeLink } from "@/utils/projectUrl";

const ProjectDetail = lazy(() => import("@/features/projects/ProjectDetail"));

export function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <Layout>
          {isHome ? (
            <HomePage />
          ) : currentProject ? (
            <Suspense
              fallback={
                <main
                  id="main-content"
                  role="status"
                  className="min-h-screen pt-36 text-center"
                >
                  Loading project…
                </main>
              }
            >
              <ProjectDetail project={currentProject} />
            </Suspense>
          ) : (
            <main id="main-content" className="mx-auto min-h-[60vh] pt-40 px-6">
              <p className="font-mono text-cream">404</p>
              <h1 className="text-4xl font-bold mt-3 mb-6">Page not found</h1>
              <a
                className="text-cream hover:underline"
                href={homeLink("main-content")}
              >
                Back to portfolio
              </a>
            </main>
          )}
        </Layout>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
