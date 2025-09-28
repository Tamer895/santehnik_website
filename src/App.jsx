import { useState, useEffect } from 'react'
import Header from './components/blocks/Header/Header'
import Landing from './components/blocks/Landing/Landing'
import Order from './components/blocks/Order/Order'
import Services from './components/blocks/Services/Services'
import DiscountBlock from './components/blocks/DiscountBlock/DiscountBlock'
import StepsBlock from './components/blocks/StepsBlock/StepsBlock'
import ReviewsBlock from './components/blocks/Reviews/Reviews'
import FAQBlock from './components/blocks/FAQBlock/FAQBlock'
import ScrollToTop from './components/ui/ScrollToTop'
import Footer from './components/blocks/Footer/Footer'
import Contacts from './components/blocks/Conacts/Contacts'
import Form from './components/blocks/Form/Form'

import { AnimatePresence } from 'framer-motion'


function App() {
    const [isFormOpen, setIsFormOpen] = useState(false);

  // Handle form open/close
  useEffect(() => {
    const handleClick = (e) => {
      const target = e.target;
      const id = target.id;

      if (id === "open-fullscreen-form") setIsFormOpen(true);
      if (id === "close-fullscreen-form") setIsFormOpen(false);
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return (
    <>
      <Header/>

      <main>
        <Landing/>
        <Order/>
        <Services/>
        <DiscountBlock/>
        <StepsBlock/>
        <ReviewsBlock/>
        <FAQBlock/>
        <Contacts/>
        <ScrollToTop/>
        <AnimatePresence>
          {isFormOpen && <Form setOpen={setIsFormOpen} />}
        </AnimatePresence>
      </main>
        <Footer/>
    </>
  )
}

export default App;
