import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "КАК БЫСТРО ВЫ ВЫЕЗЖАЕТЕ НА АДРЕС?",
    a: "Наши мастера готовы выехать в любой район Москвы и ближайшего Подмосковья в течение 30-45 минут",
  },
  {
    q: "ДАЕТЕ ЛИ ВЫ ГАРАНТИЮ НА РАБОТЫ?",
    a: "Да, конечно. На все выполненные работы мы предоставляем официальную гарантию до 1 года и чек",
  },
  {
    q: "ВАШИ МАСТЕРА ВЫПОЛНЯТ РАБОТЫ КАЧЕСТВЕННО?",
    a: "Конечно. У нас в штате только опытные мастера с профильным образованием. Они знают о сантехнике буквально все, поэтому они выполнят работы качественно и быстро.",
  },
  {
    q: "КАКАЯ ЦЕНА НА ВАШИ УСЛУГИ?",
    a: "Цена зависит от вида работ. Вы можете уточнить стоимость по телефону, и мастер озвучит точную сумму перед началом выполнения.",
  },
];

export default function FAQBlock() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="w-full py-20 bg-gray-50">
      <div className="w-[90%] 2xl:w-3/4 lg:w-4/5 mx-auto">
        <div className="w-full flex justify-start max-md:justify-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--black)] mb-10 sm:mb-12 lg:mb-14 text-center md:text-left leading-tight">
            Часто задаваемые <span className="text-[var(--primary-color)]">вопросы</span>
            </h2>
        </div>
        <div className="space-y-5">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md overflow-hidden "
            >
              <button
                className="w-full flex justify-between items-center cursor-pointer py-6 px-7 text-left text-lg font-semibold text-gray-800 focus:outline-none"
                onClick={() => toggleFAQ(index)}
              >
                {faq.q}
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className="w-6 h-6 text-[var(--primary-color)]" />
                </motion.div>
              </button>

              <AnimatePresence initial={false}>
                {openIndex === index && (
                  <motion.div
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: "easeInOut" }}
                  >
                    <div className="px-7 pb-6 text-gray-600 leading-relaxed">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
