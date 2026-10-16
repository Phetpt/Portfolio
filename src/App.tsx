import {HomePage} from "./pages/Home/HomePage";
import { Layout } from "./Components/layout/Layout";
import { ThemeProvider } from "./context/ThemeContext";

export default function App() {
  return (
    <ThemeProvider>
      <Layout>
        <HomePage/>
      </Layout>
    </ThemeProvider>
  
  )
}

