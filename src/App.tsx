import { Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Course from "./pages/Course";
import Newsletter from "./pages/Newsletter";

// The router is provided by the entry point: BrowserRouter in main.tsx,
// StaticRouter in entry-server.tsx (build-time prerender).
const App = () => (
  <Routes>
    <Route path="/" element={<Index lang="en" />} />
    <Route path="/fi" element={<Index lang="fi" />} />
    <Route path="/kurssi" element={<Course />} />
    <Route path="/uutiskirje" element={<Newsletter />} />
    {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
    <Route path="*" element={<NotFound />} />
  </Routes>
);

export default App;
