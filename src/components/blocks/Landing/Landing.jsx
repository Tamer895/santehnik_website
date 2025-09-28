import React, {useState, useEffect} from 'react'
import { CheckCircle } from "lucide-react"
import man from "../../../assets/santehnik.png"
import { Button } from '../../ui/Button'

export default function Landing() {
  const [config, setConfig] = useState(null);
  
    useEffect(() => {
      fetch('/data/config.json')
        .then(res => res.json())
        .then(setConfig)
        .catch(console.error);
    }, []);
  
    if (!config) return null;


  return (
    <section className="w-full landing relative overflow-hidden bg-gradient-to-r from-blue-100 via-white to-blue-50">

      {/* Волны на фоне */}
<svg
  className="absolute -bottom-8 left-0 w-full h-40 lg:h-64"
  viewBox="0 0 1440 320"
  preserveAspectRatio="none"
>
  <path
    fill="var(--primary-color)"
    fillOpacity="0.1"
    d="M0,64L48,80C96,96,192,128,288,160C384,192,480,224,576,218.7C672,213,768,171,864,138.7C960,107,1056,85,1152,85.3C1248,85,1344,107,1392,117.3L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
  ></path>
</svg>


      <div className="w-[90%] max-md:pt-36 2xl:w-3/4 pt-24 lg:pt-0 lg:w-4/5 lg:h-screen flex flex-col lg:flex-row items-center justify-between mx-auto">

        {/* Текстовый блок */}
        <div className="w-full max-lg:flex flex-col max-lg:items-center max-lg:text-center lg:w-1/2 relative z-10">

          <h1 className="text-4xl lg:text-5xl font-black text-[var(--black)] lg:leading-14 mb-7">
            Услуги сантехников <br />
            <span className="text-[var(--primary-color)]">{config['city_for_landing']} и области</span>
          </h1>

          <div className="max-md:w-4/5 text-left text-[var(--black)]/70 font-medium text-xl leading-relaxed">
            <div className='flex items-center'><CheckCircle className='mr-3 text-[var(--primary-color)] my-3'/>Быстро выезжаем в любой район</div>
            <div className='flex items-center'><CheckCircle className='mr-3 text-[var(--primary-color)] my-3'/>Даем оф. гарантию + чек на все работы</div>
            <div className='flex items-center'><CheckCircle className='mr-3 text-[var(--primary-color)] my-3'/>Низкие цены строго по прайсу</div>
            <div className='flex items-center'><CheckCircle className='mr-3 text-[var(--primary-color)] my-3'/>Мастера с многолетним опытом</div>
          </div>

          <br />

            <div className="flex max-md:flex-col">
          <a><Button id="open-fullscreen-form" variant='primary' className='md:mr-2 max-md:mb-3 max-md:!w-full'>Заказать</Button></a>
          <a href={`tel:${config['tel_link']}`}><Button variant='outline' className=' max-md:!w-full !text-[var(--primary-color)] hover:!text-white'>Сделать звонок</Button></a>
</div>
        </div>

        {/* Картинка */}
        <div className="mt-10 lg:mt-0 relative z-10">
          <img width={500} src={man} alt="Сантехник" />
        </div>
      </div>
    </section>
  )
}
