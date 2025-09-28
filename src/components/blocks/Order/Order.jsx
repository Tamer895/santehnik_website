import React from 'react'
import { Button } from "../../ui/Button"
import { Phone } from "lucide-react"
import { motion } from "framer-motion"

export default function Order() {
  return (
    <section className="w-full bg-gradient-to-r from-[var(--primary-color)] to-blue-600 py-12">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true }}
        className="w-[90%] 2xl:w-3/4 lg:w-4/5 mx-auto flex flex-col lg:flex-row items-center justify-between text-center lg:text-left gap-8"
      >
        {/* Текст с покачиванием */}
        <motion.h2 
          animate={{ rotate: [-3, 3, -3] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="text-2xl lg:text-3xl font-extrabold text-white drop-shadow-lg"
        >
          Закажите бесплатный выезд мастера
        </motion.h2>

        {/* Телефон */}
        <a
          href="tel:+74997115140"
          className="flex items-center text-2xl font-bold text-white hover:text-gray-200 transition drop-shadow-lg"
        >
          <Phone className="mr-2 animate-pulse" strokeWidth={2.5} /> +7 499 711-51-40
        </a>

        {/* Кнопка */}
        <motion.div 
          whileHover={{ scale: 1.1 }} 
          whileTap={{ scale: 0.95 }}
        >
          <Button
            id="open-fullscreen-form"
            className="bg-white !text-[var(--primary-color)] font-extrabold px-10 py-5 rounded-2xl shadow-2xl hover:bg-gray-100 transition animate-bounce"
          >
            Заказать
          </Button>
        </motion.div>
      </motion.div>
    </section>
  )
}
