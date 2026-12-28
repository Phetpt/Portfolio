import { features } from "@/config/features";
import { ADRProvider } from "@/context/ADRProvider";
import { HomePage } from "@/pages/Home/HomePage";
import { Layout } from "@/Components/layout/Layout";
import { ThemeProvider } from "@/context/ThemeProvider";
import { ProjectProvider } from "@/context/ProjectProvider";
import { ProjectOverlay } from "@/features/projects/ProjectOverlay";
import { ErrorBoundary } from "@/Components/common/ErrorBoundary";
export function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <ProjectProvider>
          <ADRProvider>
            <Layout>
              <HomePage />
              {features.projects && <ProjectOverlay />}
            </Layout>
          </ADRProvider>
        </ProjectProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
export default App;
