import Navbar from "./Components/Navbar";
import ProductDetails from "./Pages/ProductDetails";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Shop from "./Pages/Shop";
import Ps5 from "./Pages/Ps5";
import Ps4 from "./Pages/ps4";
import Ps3Xbox from "./Pages/Ps3Xbox";
import Log from "./Pages/Log";
import Card from "./Pages/Card";
import Footer from "./Components/Footer";
import { CartProvider } from "./CartContext";


function App() {
  return (
    
      <CartProvider>

        <div>
          <BrowserRouter>
            <Navbar />
            <Routes>
              <Route path="/" element={<Shop />} />
              <Route path="/ps5" element={<Ps5 />} />
              <Route path="/ps4" element={<Ps4 />} />
              <Route path="/ps3-xbox" element={<Ps3Xbox />} />
              <Route path="/log" element={<Log />} />
              <Route path="/card" element={<Card />} />
              <Route path="/product/:id" element={<ProductDetails />} />
            </Routes>
         </BrowserRouter>
        <Footer />
      </div>

      </CartProvider>
    
  );
}

export default App;
