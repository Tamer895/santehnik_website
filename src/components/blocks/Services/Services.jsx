import React from "react";
import { Button } from "../../ui/Button"; // путь такой же, как у тебя в Landing
import rubbish from "../../../assets/rubbish.jpg"
import rent from "../../../assets/rent.jpg"
import siphon from "../../../assets/siphon.jpg"
import kitchen from "../../../assets/kitchen.jpg"
import washer from "../../../assets/washer.png"
import bath from "../../../assets/bath.jpg"
import toilet from "../../../assets/toilet.png"
import cabins from "../../../assets/cabins.jpg"
import shower from "../../../assets/shower.jpg"
import filter from "../../../assets/filter.jpg"
import curtains from "../../../assets/curtains.jpg"
import hermet from "../../../assets/hermet.jpg"

export default function ServicesSection() {
  const services = [
    {
      id: 1,
      title: "Устранение засоров",
      description: "Любой сложности и в любом месте",
      price: "от 550",
      image: rubbish,
    },
    {
      id: 2,
      title: "Устранение протечек",
      description: "Любой сантехники и труб",
      price: "от 590",
      image: rent,
    },
    {
      id: 3,
      title: "Раковины",
      description: "На кухне и в ванной",
      price: "от 700",
      image: siphon,
    },
    {
      id: 4,
      title: "Кухонные мойки",
      description: "Любых форм и производителей",
      price: "от 600",
      image: kitchen,
    },
    {
      id: 5,
      title: "Смесители",
      description: "Любые виды и в любых помещениях",
      price: "от 650",
      image: washer,
    },
    {
      id: 6,
      title: "Ванны",
      description: "Акриловые, чугунные и стальные",
      price: "от 950",
      image: bath,
    },
    {
      id: 7,
      title: "Унитазы",
      description: "Напольные, навесные и инсталляции",
      price: "от 850",
      image: toilet,
    },
    {
      id: 8,
      title: "Душевые кабины",
      description: "Любых форм и комплектаций",
      price: "от 2600",
      image: cabins,
    },
    {
      id: 9,
      title: "Душевые уголки",
      description: "Стеклянные и пластиковые",
      price: "от 3000",
      image: shower,
    },
    {
      id: 10,
      title: "Фильтры под мойку",
      description: "Картриджные и обратного осмоса",
      price: "от 450",
      image: filter,
    },
    {
      id: 11,
      title: "Шторки в ванную",
      description: "Стеклянные и пластиковые",
      price: "от 750",
      image: curtains,
    },
    {
      id: 12,
      title: "Герметизация",
      description: "Любой сантехники",
      price: "от 350",
      image: hermet
    },
  ];

  return (
    <section id="services" className="w-full py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 text-center">
        

        <div className="w-full flex flex-col justify-start max-md:items-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--black)] mb-10 sm:mb-12 lg:mb-6 text-center md:text-left leading-tight">Сантехника, с которой мы работаем</h2>
      
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition flex flex-col"
            >
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-semibold text-gray-800">
                  {service.title}
                </h3>
                <p className="mt-2 text-gray-600 flex-grow">{service.description}</p>
                <p className="mt-4 text-lg font-bold text-gray-900">
                  {service.price} ₽
                </p>
                <Button id="open-fullscreen-form" className="mt-4 w-full cursor-pointer">Заказать</Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
