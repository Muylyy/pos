import { useState } from "react";
import Header from "./component/Header";
import Navbar from "./component/Navbar";
import Menu from "./component/Menu";
import Cart from "./component/Cart";

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    const exist = cart.find(item => item.id === product.id);

    if (exist) {
      setCart(
        cart.map(item =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const removeItem = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  return (
    <>
      <Header />
      <Navbar />

      <div className="content">
        <Menu addToCart={addToCart} />
        <Cart cart={cart} removeItem={removeItem} />
      </div>
    </>
  );
}

export default App;
