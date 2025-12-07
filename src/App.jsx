import React from "react";
import { Routes, Route } from "react-router-dom";

import MainPart from "./components/main";
import Main2 from "./components/Main2";
import Footer from "./components/Footer";
import Exp from "./components/Exp";
import Testimonies from "./components/Testimonies";
import Cart from "./components/Cart"; // <- your cart page


import "./App.css";
import HeaderMain from "./components/HeaderMain";


const App = () => {
  return (
    <>

      <Routes>
        {/* Home Page */}
        <Route
          path="/"
          element={
            <>
              <main>

                <MainPart />
              </main>
              <Main2 />
              <Exp />
              <Testimonies />
            </>
          }
        />

        {/* Cart Page */}

        <Route path="/cart" element={
          <>
            <HeaderMain /> {/* Hey copilot this is the Header that should be used with any like other route execpt "/" ok so dont use Header.jsx to anywhhere else do u get it */}
            
            <Cart />
          </>
        } />
      </Routes>
      <Footer />

    </>
  );
};

export default App;
