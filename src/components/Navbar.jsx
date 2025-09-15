import { useEffect, useState } from "react";
import ThemeToggle from "./Element/Toggle/Index";

const Navbar = () => {
  const [active, setActive] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 150) {
        setActive(true);
      } else {
        setActive(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  console.log("Active State:", active);

  return (
    <div className='navbar py-7 flex items-center justify-between'>
      <div className='logo '>
        <h1
          className='text-3xl font-bold bg-white text-black p-1 md:bg-transparent
             md:text-black md:dark:text-white '
        >
          Portofolio
        </h1>
      </div>
      <ul
        className={`menu flex items-center sm:gap-10 gap-4 md:static fixed left-1/2 -translate-x-1/2 
            md:-translate-x-0 md:opacity-100 bg-white/30 backdrop-blur-md p-4 rounded-br-2xl rounded-bl-2xl
            md:bg-transparent transition-all md:transition-none z-40 ${
              active ? "top-0 opacity-100" : "-top-10 opacity-0"
            }
            `}
      >
        <li>
          <a className='sm:text-lg text-xs font-semibold' href='#hero-section'>
            Beranda
          </a>
        </li>
        {/* <li>
          <a className='sm:text-lg text-xs font-semibold' href='#about-section'>
            Tentang
          </a>
        </li> */}
        <li>
          <a
            className='sm:text-lg text-xs font-semibold'
            href='#project-section'
          >
            Proyek
          </a>
        </li>
        <li>
          <a
            className='sm:text-lg text-xs font-semibold'
            href='#contact-section'
          >
            Kontak
          </a>
        </li>
        {/* <li>
          <ThemeToggle />
        </li> */}
      </ul>
    </div>
  );
};

export default Navbar;
