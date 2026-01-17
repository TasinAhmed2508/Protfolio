import { useState, useEffect } from "react";
import { Navbar } from "./components/sections/navbar";
import { Hero } from "./components/sections/hero";
import { About } from "./components/sections/about";
import { Projects } from "./components/sections/projects";
import { Skills } from "./components/sections/skills";
import { Contact } from "./components/sections/contact";
import { Footer } from "./components/sections/footer";
import { AdminDashboard } from "./components/sections/admin";
import { AuthProvider } from "./context/AuthContext";
import { analytics } from "./lib/firebase";

interface CustomWindow extends Window {
  openAdmin?: () => void;
  _logoClicks?: number;
}

function App() {
  const [showAdmin, setShowAdmin] = useState(false);

  useEffect(() => {
    // Hidden Trigger: Listen for a custom keyboard shortcut or special event
    // For now, we'll use a globally accessible way to open it for the user
    (window as unknown as CustomWindow).openAdmin = () => setShowAdmin(true);

    // Initialize Analytics
    if (analytics) {
      analytics.then(instance => {
        if (instance) console.log("Firebase Analytics initialized");
      });
    }
  }, []);

  return (
    <AuthProvider>
      <div className="min-h-screen bg-neutral-950 text-white overflow-x-hidden">
        {showAdmin && <AdminDashboard onClose={() => setShowAdmin(false)} />}
        <Navbar onLogoClick={() => {
          // You can also trigger it by clicking the logo 3 times
          let clicks = (window as unknown as CustomWindow)._logoClicks || 0;
          clicks++;
          (window as unknown as CustomWindow)._logoClicks = clicks;
          if (clicks >= 3) {
            setShowAdmin(true);
            (window as unknown as CustomWindow)._logoClicks = 0;
          }
        }} />
        <main>
          <Hero />
          <About />
          <Projects />
          <Skills />
          <Contact />
        </main>
        <Footer />
      </div>
    </AuthProvider>
  );
}

export default App;
