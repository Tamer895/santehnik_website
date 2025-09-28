import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from '../../ui/Button';
import { X } from 'lucide-react';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';

export default function Form({ setOpen }) {
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [config, setConfig] = useState(null);

  useEffect(() => {
    fetch('/data/config.json')
      .then((res) => res.json())
      .then(setConfig)
      .catch(console.error);
  }, []);


  const handleSubmit = async (e) => {
    e.preventDefault();

    const clientToken = config.token;

    try {
      const response = await fetch(config.api_route, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          auth: clientToken,
        },
        body: JSON.stringify({
          phone,
          message,
          source: 'ReactApp',
        }),
      });

      if (!response.ok) {
        throw new Error('Ошибка отправки');
      }

      alert('Данные успешно отправлены. Спасибо за обращение!');
    } catch (error) {
      console.error('Ошибка:', error);
      alert('Не удалось отправить заявку. Попробуйте позже.');
    }
  };


  if (!config) return null;
  return (
    <motion.section
      id="form"
      className="fixed h-screen z-50 top-0 w-full flex items-center justify-center py-20 bg-[rgba(0,0,0,0.6)]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="w-3/4 2xl:w-[60%] max-lg:flex-col max-lg:w-full flex items-center justify-between mx-auto">
        {/* Left block */}
        <div className="w-[60%] max-lg:w-[80%] max-lg:text-center mx-auto bg-white p-12 rounded-3xl">
          <h1 className="text-[rgb(43,43,43)] text-center text-4xl font-bold leading-tight max-lg:text-4xl">
            Оставьте заявку и мы перезвоним
          </h1>
          <br />

          <form className="w-full flex items-center justify-between max-lg:flex-col" onSubmit={handleSubmit}>
            <PhoneInput
              country={'ru'}
              value={phone}
              onChange={setPhone}
              inputClass="!h-13 !w-full !rounded-full !outline-0 !px-5 !pl-15 !bg-white"
              containerClass="!w-full mr-3 max-lg:mr-0 max-lg:mb-2"
              buttonClass="!bg-transparent !h-10 !my-auto !ml-2 !bg-white !rounded-full !border-0 !px-2 !hover:bg-transparent"
            />
            <Button className="max-lg:w-full border-none">Отправить</Button>
          </form>

          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Комментарий (необязательно)"
            className="w-full mt-3 p-3 rounded-lg border border-gray-300 bg-white text-sm resize-none max-lg:text-center"
            rows={3}
          />

          <br />
          <span className="text-sm font-light text-[rgb(60,60,60)]">
            Нажимая на кнопку, вы соглашаетесь c политикой конфиденциальности
          </span>
        </div>
      </div>

      <button
        onClick={() => setOpen(false)}
        className="fixed top-5 right-5 scale-150 cursor-pointer text-white"
      >
        <X />
      </button>
    </motion.section>
  );
}
