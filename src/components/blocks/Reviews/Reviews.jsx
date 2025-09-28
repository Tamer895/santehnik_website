import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import alexey from "../../../assets/reviews/alexey.jpeg";
import maria from "../../../assets/reviews/maria.jpg";
import sergey from "../../../assets/reviews/sergey.jpg";
import olga from "../../../assets/reviews/olga.jpg";
import dmitry from "../../../assets/reviews/dmitry.jpg";
import irina from "../../../assets/reviews/irina.jpg";
import viktor from "../../../assets/reviews/viktor.jpg";
import natalia from "../../../assets/reviews/natalia.jpeg";
import ivan from "../../../assets/reviews/ivan.jpeg";


const reviews = [
  {
    name: "Алексей Петров",
    text: "Вызвал мастера вечером, через 30 минут приехал. Работу сделал быстро и аккуратно. Очень доволен!",
    avatar: alexey,
  },
  {
    name: "Мария Иванова",
    text: "Устанавливали сантехнику в новой квартире. Всё прошло идеально, дали гарантию и чек. Рекомендую!",
    avatar: maria,
  },
  {
    name: "Сергей Николаев",
    text: "Нужно было срочно устранить течь. Мастер приехал за 25 минут и всё сделал. Спасибо за оперативность!",
    avatar: sergey
  },
  {
    name: "Ольга Смирнова",
    text: "Очень вежливый мастер, всё объяснил, показал. Сделал аккуратно и быстро. Будем обращаться ещё!",
    avatar: olga,
  },
  {
    name: "Дмитрий Кузнецов",
    text: "Цены адекватные, всё прозрачно по прайсу. Гарантию дали, всё супер!",
    avatar: dmitry,
  },
  {
    name: "Ирина Фролова",
    text: "Заказывали установку ванны. Сделали идеально, без единой ошибки. Спасибо!",
    avatar: irina,
  },
  {
    name: "Виктор Соколов",
    text: "Сантехник был у нас уже через 40 минут после звонка. Работу сделал быстро и профессионально.",
    avatar: viktor,
  },
  {
    name: "Наталья Орлова",
    text: "Очень довольна сервисом. Всё чётко, быстро и качественно. Буду рекомендовать друзьям!",
    avatar: natalia,
  },
  {
    name: "Иван Егоров",
    text: "Вызывал на ремонт труб. Всё сделали за час, дали гарантию. Отличная работа!",
    avatar: ivan,
  },
];

export default function ReviewsBlock() {
  const [current, setCurrent] = useState(0);

  // Автопрокрутка каждые 6 секунд
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % 3);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  // Разделение на 3 группы по 3 отзыва
  const slides = [reviews.slice(0, 3), reviews.slice(3, 6), reviews.slice(6, 9)];

  return (
    <section id="reviews" className="w-full py-20 bg-gradient-to-b from-white to-blue-50">
      <div className="w-[90%] 2xl:w-3/4 lg:w-4/5 mx-auto text-center relative">
        {/* Заголовок */}
        <h2 className="text-4xl lg:text-5xl font-black text-[var(--black)] mb-12">
          Что говорят <span className="text-[var(--primary-color)]">наши клиенты</span>
        </h2>

        {/* Карусель */}
        <div className="overflow-hidden relative">
          <div
            className="flex transition-transform duration-700"
            style={{ transform: `translateX(-${current * 100}%)` }}
          >
            {slides.map((group, i) => (
              <div
                key={i}
                className="w-full flex-shrink-0 grid md:grid-cols-2 lg:grid-cols-3 gap-8 px-2"
              >
                {group.map((review, j) => (
                  <div
                    key={j}
                    className="bg-white rounded-2xl shadow-lg p-8 text-left hover:shadow-xl transition border border-gray-100"
                  >
                    <div className="flex items-center mb-4">
                      <img
  src={review.avatar}
  alt={review.name}
  className="w-12 h-12 rounded-full border-2 border-[var(--primary-color)] mr-4 object-cover"
/>

                      <h3 className="text-lg font-semibold text-[var(--black)]">
                        {review.name}
                      </h3>
                    </div>
                    <p className="text-[var(--black)]/70 leading-relaxed">
                      “{review.text}”
                    </p>
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Кнопки навигации */}
          <button
            onClick={() => setCurrent((prev) => (prev === 0 ? 2 : prev - 1))}
            className="absolute top-1/2 left-0 -translate-y-1/2 bg-white shadow-md p-2 rounded-full hover:bg-[var(--primary-color)] hover:text-white transition"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={() => setCurrent((prev) => (prev + 1) % 3)}
            className="absolute top-1/2 right-0 -translate-y-1/2 bg-white shadow-md p-2 rounded-full hover:bg-[var(--primary-color)] hover:text-white transition"
          >
            <ChevronRight size={24} />
          </button>

          {/* Индикаторы */}
          <div className="flex justify-center mt-6 space-x-3">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrent(idx)}
                className={`w-3 h-3 rounded-full transition ${
                  current === idx ? "bg-[var(--primary-color)]" : "bg-gray-300"
                }`}
              ></button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
