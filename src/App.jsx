import { BrowserRouter as Router, Routes } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import { Analytics } from "@vercel/analytics/react";
import Path from "./routes/Path.jsx";

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-200 ease-out">
        <Navbar />
        <Analytics />
        <main className="flex-1">
          <Routes>{Path()}</Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
