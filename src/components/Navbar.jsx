import { useState } from "react";
import assets from "../assets/assets";
import ThemeToggleBtn from "./ThemeToggleBtn";

const Navbar = ({ theme, setTheme }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div
      className="flex justify-between items-center
                    px-4 py-4
                    sm:px-12 lg:px-24 xl:px-40
                    sticky top-0 z-20
                    backdrop-blur-xl
                    font-medium
                    bg-white/50
                    dark:bg-gray-900/70"
    >
      <img
        src={theme === "dark" ? assets.logo_dark : assets.logo}
        className="w-32 sm:w-40"
        alt="logo"
      />
      <div
        className={`text-grey-700 
                    dark:text-white 
                      sm:text-sm max-sm:text-white
                      ${!sidebarOpen ? "max-sm:w-0 overflow-hidden" : "max-sm:w-60 max-sm:pl-10"} 
                      max-sm:min-h-screen max-sm:h-full
                      max-sm:pt-20
                      max-sm:fixed top-0 bottom-0 right-0
                      flex max-sm:flex-col sm:items-center gap-5
                      max-sm:bg-primary 
                      transition-all`}
      >
        <img
          src={assets.close_icon}
          alt="close icon"
          className="w-5 absolute right-4 top-4 sm:hidden"
          onClick={() => setSidebarOpen(false)}
        />
        <a
          href="#"
          className="sm:hover:border-b"
          onClick={() => setSidebarOpen(false)}
        >
          Home
        </a>
        <a
          href="#services"
          className="sm:hover:border-b"
          onClick={() => setSidebarOpen(false)}
        >
          Services
        </a>
        <a
          href="#our-work"
          className="sm:hover:border-b"
          onClick={() => setSidebarOpen(false)}
        >
          Our Work
        </a>
        <a
          href="#contact-us"
          className="sm:hover:border-b"
          onClick={() => setSidebarOpen(false)}
        >
          Contact Us
        </a>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        <ThemeToggleBtn theme={theme} setTheme={setTheme} />

        <img
          src={theme === "dark" ? assets.menu_icon_dark : assets.menu_icon}
          alt=""
          onClick={() => setSidebarOpen(true)}
          className="w-8 sm:hidden"
        />
        <a
          href="#contact-us"
          className="text-sm text-white
                                       bg-primary
                                         px-6 py-2 rounded-full
                                         max-sm:hidden
                                         flex items-center gap-2
                                         cursor-pointer
                                         hover:scale-103
                                         transition-all"
        >
          Connect <img src={assets.arrow_icon} width={14} alt="arrow icon" />
        </a>
      </div>
    </div>
  );
};

export default Navbar;
