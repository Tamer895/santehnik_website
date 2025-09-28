import { useEffect, useState } from "react";

import clock from "../../../assets/contacts/clock.svg";
import marker from "../../../assets/contacts/marker.svg";
import phone from "../../../assets/contacts/phone.svg";

export default function Contacts() {
  const [config, setConfig] = useState(null);

  useEffect(() => {
    fetch("/data/config.json")
      .then((res) => res.json())
      .then((data) => setConfig(data))
      .catch(console.error);
  }, []);

  if (!config) return null;

  return (
    <section id="contacts" className="w-full py-20 bg-[var(--bg-light)]">
      <h1 className="text-3xl text-[var(--black)] sm:text-4xl font-bold text-center mb-10">
        Наши контакты
      </h1>

      <div className="w-11/12 md:w-4/5 2xl:w-[75%] mx-auto flex flex-col md:flex-row items-center justify-between gap-y-10">
        {/* Контактная информация */}
        <div className="w-full md:w-[40%] flex flex-col items-center md:items-start justify-between gap-6">
          {[
            {
              icon: phone,
              title: config.phone,
              subtitle: config.email,
            },
            {
              icon: marker,
              title: config.city,
              subtitle: `${config.city}, ${config.address}`,
            },
            {
              icon: clock,
              title: "24 часа",
              subtitle: "Без выходных",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="flex items-center w-full bg-white rounded-2xl p-4"
            >
              <div className="w-14 h-14 flex items-center justify-center rounded-full bg-[var(--primary-color)] mr-4 flex-shrink-0">
                <img className="w-8 h-8" src={item.icon} alt="" />
              </div>
              <div>
                <h2 className="text-[rgb(43,43,43)] font-bold">{item.title}</h2>
                <p className="font-light text-[rgb(60,60,60)]">
                  {item.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Карта */}
        <div className="w-full md:w-[60%] min-h-[300px] mt-6 md:mt-0">
          <iframe
            title="Yandex Map"
            src={config.yandex_map_link}
            className="w-full h-full aspect-video rounded-2xl"
            style={{ border: 0 }}
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </section>
  );
}
