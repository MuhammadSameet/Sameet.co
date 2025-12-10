import React from 'react'
import { Route, Routes } from "react-router"
import AddToCard from '../../pages/add-to-card/addtocard'
import Home from '../../pages/home/home'
import About from '../../pages/about/about'
import Contact from '../../pages/contact/contact'
import Collection from '../../pages/collection/collection'
import VeiwProduct from '../../pages/veiw-product/veiwproduct'
import Checkout from '../../pages/checkout/checkout'
import NotFound from '../../pages/not-found/notfound'


const ProtectiveRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/collection" element={<Collection />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/viewproduct/:id" element={<VeiwProduct />} />
      <Route path="/addtocard" element={<AddToCard />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};



export default ProtectiveRoutes