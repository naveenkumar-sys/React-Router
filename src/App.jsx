import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import Home from "./Pages/Home";
import ProductsList from "./Pages/ProductsList";
import ProductDetails from "./Pages/productDetails";
import PageNotFound from "./Pages/PageNotFound";
import Help from "./Pages/Help";
import ReachMe from "./Pages/ReachMe";
import Login from "./Pages/Login";
import Register from "./Pages/Register";

const App = () => {
  return (
    <>
      <BrowserRouter>
        <div>
          <Navbar />
        </div>
        <Routes>
          {/* normal routing  */}
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<ProductsList />} />
          <Route path="/login" element={<Login/>} />
          <Route path="/register" element={<Register/>}/>
          {/* dynamic Routing  */}
          <Route path="product/:id" element={<ProductDetails />} />
          {/* No Match Routing  */}
          <Route path="*" element={<PageNotFound />} />
          {/* Nested Routing  */}
          <Route path="/help" element={<Help />}>
            <Route path="reach" element={<ReachMe />} />
          </Route>
        </Routes>
        <div>
          <Footer />
        </div>
      </BrowserRouter>
    </>
  );
};

export default App;
