import { useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Header from "./component/Header/Header";
import Navbar from "./component/Header/Navbar/Navbar";
import Product from "./component/Header/Product/Product";
import Login from "./component/Header/Login/Login";
import ProductDetails from "./component/Header/Product/ProductDitials";

function App() {
  const [cartItems, setCartItems] = useState([]);

  const handleAddToCart = (product) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) =>
          (item.id && product.id && item.id === product.id) ||
          item.name === product.name
      );

      if (existingIndex > -1) {
        return prev.map((item, idx) =>
          idx === existingIndex
            ? { ...item, quantity: (item.quantity || 1) + 1 }
            : item
        );
      }

      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const handleIncrease = (item, index) => {
    setCartItems((prev) =>
      prev.map((cartItem, idx) =>
        idx === index
          ? { ...cartItem, quantity: (cartItem.quantity || 1) + 1 }
          : cartItem
      )
    );
  };

  const handleDecrease = (item, index) => {
    setCartItems((prev) =>
      prev
        .map((cartItem, idx) =>
          idx === index
            ? { ...cartItem, quantity: (cartItem.quantity || 1) - 1 }
            : cartItem
        )
        .filter((cartItem) => (cartItem.quantity || 1) > 0)
    );
  };

  const handleRemove = (item, index) => {
    setCartItems((prev) => prev.filter((_, idx) => idx !== index));
  };

  return (
    <>
      <BrowserRouter>
        <Navbar
          cartItems={cartItems}
          onIncrease={handleIncrease}
          onDecrease={handleDecrease}
          onRemove={handleRemove}
        />
        <Routes>
          <Route path="/" element={<Header />} />
          <Route
            path="/p"
            element={<Product onAddToCart={handleAddToCart} />}
          />
          <Route
           path="/pro/:id" 
           element={<ProductDetails onAddToCart={handleAddToCart}/>}
         />
          <Route path="/l" element={<Login />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
