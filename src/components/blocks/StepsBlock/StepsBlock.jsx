import React from "react";

const steps = [
  {
    num: "01",
    title: "ЦЕНИМ ВАШЕ ВРЕМЯ",
    desc: "Большинство работ выполняется в день оформления заказа, в течение 1-2 часов",
  },
  {
    num: "02",
    title: "БЫСТРО ВЫЕЗЖАЕМ",
    desc: "Наши мастера готовы выехать в любой район Москвы и ближайшего Подмосковья в течение 30-45 минут",
  },
  {
    num: "03",
    title: "ДАЕМ ОФИЦИАЛЬНУЮ ГАРАНТИЮ",
    desc: "На все выполненные работы мы предоставляем официальную гарантию до 1 года и чек",
  },
  {
    num: "04",
    title: "ВЫПОЛНЯЕМ ЛЮБЫЕ РАБОТЫ",
    desc: "Наши мастера имеют многолетний опыт в сантехнических работах, что позволяет выполнять работы любой сложности и объема",
  },
  {
    num: "05",
    title: "САМИ ПОКУПАЕМ МАТЕРИАЛ",
    desc: "Если у Вас нет необходимого материала, то наш мастер самостоятельно всё купит и предоставит вам чек",
  },
  {
    num: "06",
    title: "КОНТРОЛИРУЕМ КАЧЕСТВО",
    desc: "Мы заботимся о нашей репутации, поэтому пристально следим за качеством выполняемых работ",
  },
];

export default function StepsBlock() {
  return (
    <section id="steps" className="w-full py-20 bg-gradient-to-b from-white to-blue-50">
      <div className="w-[90%] 2xl:w-3/4 lg:w-4/5 mx-auto text-center">
        <div className="w-full flex justify-start max-md:justify-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--black)] mb-10 sm:mb-12 lg:mb-14 text-center md:text-left leading-tight">
            Почему стоит обратиться <span className="text-[var(--primary-color)]">к нам</span>
            </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div
              key={step.num}
              className="relative bg-white rounded-2xl shadow-lg p-8 text-left border-t-4 border-[var(--primary-color)] hover:shadow-xl transition"
            >
              {/* Номер */}
              <div className="absolute -top-6 left-6 bg-[var(--primary-color)] text-white text-lg font-bold rounded-full w-12 h-12 flex items-center justify-center shadow-md">
                {step.num}
              </div>

              {/* Заголовок */}
              <h3 className="text-xl font-semibold text-[var(--black)] mb-4 mt-4">
                {step.title}
              </h3>

              {/* Описание */}
              <p className="text-[var(--black)]/70 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
