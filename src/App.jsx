import { useState } from "react";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import TrustedBy from "./components/TrustedBy";
import Services from "./components/Services";

const App = () => {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") || "light",
  );

  return (
    <div className="relative min-h-screen bg-white dark:bg-black">
      <Navbar theme={theme} setTheme={setTheme} />
      <Hero />
      <TrustedBy />
      <Services />
    </div>
  );
};

export default App;
