import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import logo from "../../../assets/logo.png";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

    const [config, setConfig] = useState(null);
    
      useEffect(() => {
        fetch('/data/config.json')
          .then(res => res.json())
          .then(setConfig)
          .catch(console.error);
      }, []);
    
      

  const links = [
    { title: "Услуги", href: "#services" },
    { title: "Почему мы", href: "#steps" },
    { title: "Отзывы", href: "#reviews" },
    { title: "Частые вопросы", href: "#faq" },
    { title: "Контакты", href: "#contacts" },
  ];

  // Следим за скроллом
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!config) return null;

  return (
    <header
      className={`backdrop-blur-md w-full fixed flex items-center justify-center z-50 transition-colors duration-300 ${
        scrolled ? "bg-white/70 shadow" : "bg-white"
      }`}
    >
      <div className="w-full max-md:px-5 lg:w-4/5 2xl:w-3/4 h-24 flex items-center justify-between">
        {/* Логотип */}
        <a href="/" className="flex items-center curscor-pointer">
          <img width={48} src={logo} alt="Сантех Профи" />
          <h1 className="ml-2 text-xl font-black text-gray-900 leading-tight">
            <span className="block uppercase">Сантех</span>
            <span className="text-[var(--primary-color)] uppercase">Профи</span>
          </h1>
        </a>

        {/* Навигация для десктопа */}
        <nav className="max-md:hidden text-gray-800 font-medium">
          {links.map((e) => (
            <a
              key={e.title}
              href={e.href}
              className="mx-3 text-gray-500 hover:text-[var(--primary-color)] ease-linear duration-150"
            >
              {e.title}
            </a>
          ))}
        </nav>

        {/* Телефон + бургер */}
        <div className="flex items-center">
          <a
            href="tel:+74997115140"
            className="flex items-center text-[var(--primary-color)] font-black max-sm:hidden sm:text-2xl max-md:mr-5"
          >
            <Phone className="mr-2" strokeWidth={3} />
            {config["phone"]}
          </a>

          {/* <a href={`tel:${config['tel_link']}`}> */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="cursor-pointer md:hidden"
          >
            <Menu size={32} className="text-[var(--primary-color)]" />
          </button>
          {/* </a> */}
        </div>

        {/* Мобильное меню */}
        <AnimatePresence>
          {isOpen && (
            <>
              {/* Overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="fixed h-screen inset-0 bg-black z-30"
                onClick={() => setIsOpen(false)}
              />

              {/* Side Menu */}
              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ duration: 0.3 }}
                className="fixed top-0 right-0 h-screen w-64 bg-white shadow-lg !z-50"
              >
                <div className="w-full flex items-center justify-end p-6 pb-0">
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-2 cursor-pointer hover:bg-gray-100 rounded-full"
                  >
                    <X className="text-[var(--primary-color)]" />
                  </button>
                </div>
                <nav className="flex flex-col mt-6">
                  {links.map((e) => (
                    <a
                      key={e.title}
                      href={e.href}
                      onClick={() => setIsOpen(false)}
                      className="hover:bg-gray-100 px-6 py-2 hover:text-[var(--primary-color)]"
                    >
                      {e.title}
                    </a>
                  ))}
                </nav>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
