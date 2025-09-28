import React, { useState, useEffect } from "react";
import discount from "../../../assets/discount.png";
import { Button } from "../../ui/Button";

export default function DiscountBlock() {
  const [phone, setPhone] = useState("");
  const [config, setConfig] = useState(null);

  useEffect(() => {
    fetch("/data/config.json")
      .then((res) => res.json())
      .then(setConfig)
      .catch(console.error);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!config) {
      alert("Конфигурация не загружена");
      return;
    }

    const clientToken = config.token;

    try {
      const response = await fetch(config.api_route, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          auth: clientToken,
        },
        body: JSON.stringify({
          phone,
          message: "Заявка на скидку 15%",
          source: "DiscountBlock",
        }),
      });

      if (!response.ok) {
        throw new Error("Ошибка отправки");
      }

      alert("Данные успешно отправлены. Мы свяжемся с вами в ближайшее время!");
      setPhone(""); // очистить поле после успешной отправки
    } catch (error) {
      console.error("Ошибка:", error);
      alert("Не удалось отправить заявку. Попробуйте позже.");
    }
  };

  if (!config) return null;

  return (
    <section className="w-full bg-[var(--primary-color)] relative overflow-hidden bg-gradient-to-r py-16">
      <div className="w-[90%] max-lg:p-10 lg:px-12 rounded-2xl bg-white 2xl:w-3/4 lg:w-4/5 flex flex-col lg:flex-row items-center justify-between mx-auto relative z-10">
        {/* Левая часть: текст + форма */}
        <div className="w-full max-lg:text-center lg:w-1/2">
          <h2 className="text-4xl lg:text-5xl font-black text-[var(--black)] leading-tight mb-6">
            Скидка <span className="text-[var(--primary-color)]">15%</span> на
            услуги сантехника
          </h2>
          <p className="text-lg text-[var(--black)]/70 mb-8">
            Закажите прямо сейчас и получите профессиональную помощь со скидкой.
            Введите номер телефона, и мы перезвоним в течение 10 минут!
          </p>

          {/* Форма */}
          <form
            onSubmit={handleSubmit}
            className="flex max-md:flex-col items-center max-md:space-y-4"
          >
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Ваш номер телефона"
              className="w-full md:w-2/3 px-4 py-3 rounded-xl border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] text-lg"
              required
            />
            <Button
              type="submit"
              variant="primary"
              className="ml-3 max-md:ml-0 max-md:w-full"
            >
              Получить
            </Button>
          </form>
        </div>

        {/* Правая часть: изображение */}
        <div className="mt-10 lg:mt-0 relative">
          <img width={480} src={discount} alt="Сантехник" />
        </div>
      </div>
    </section>
  );
}
