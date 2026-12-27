import { HomePage } from "@/pages/Home/HomePage";
import { Layout } from "@/Components/layout/Layout";
import { ThemeProvider } from "@/context/ThemeContext";
import { ProjectProvider } from "@/context/ProjectContext";
import { ProjectOverlay } from "@/features/projects/ProjectOverlay";
import { ErrorBoundary } from "@/Components/common/ErrorBoundary";
export function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <ProjectProvider>
          <Layout>
            <HomePage />
            <ProjectOverlay />
          </Layout>
        </ProjectProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
export default App;
