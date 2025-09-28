import React, {useEffect, useState} from "react";
import logo from "../../../assets/logo.png"; // замени на свой путь

export default function Footer() {
  const [config, setConfig] = useState(null);
  
    useEffect(() => {
      fetch('/data/config.json')
        .then(res => res.json())
        .then(setConfig)
        .catch(console.error);
    }, []);
  
    if (!config) return null;
  return (
    <footer className="w-full bg-[var(--primary-color)]/10 py-8">
      <div className="w-[90%] 2xl:w-3/4 lg:w-4/5 mx-auto flex flex-col lg:flex-row items-center justify-between text-center lg:text-left">
        
        {/* Лого */}
        <div className="flex items-center mb-4 lg:mb-0">
          <img width={48} src={logo} alt="Сантех Профи" />
                    <h1 className="ml-2 text-xl font-black text-gray-900 leading-tight">
                      <span className="block uppercase">Сантех</span>
                      <span className="text-[var(--primary-color)] uppercase">Профи</span>
                    </h1>
        </div>

        {/* Текст */}
        <div className="text-[var(--black)]/70 text-sm leading-relaxed font-medium">
          <p>{config['ie']}</p>
          <p>ИНН: {config['inn']}</p>
          <p>ОГРНИП: {config['ogrnip']}</p>
        </div>
      </div>
    </footer>
  );
}
