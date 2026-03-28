import { useState } from "react";
import consoleImg from "./assets/gaming console.jpg";
import phoneImg from "./assets/phone.jpg";
import laptopImg from "./assets/laptop.jpg";
function App() {
  
  const products = [
  { id: 1, name: "Gaming Console", price: 3000, image: consoleImg },
  { id: 2, name: "Phone", price: 500, image: phoneImg },
  { id: 3, name: "Laptop", price: 2000, image: laptopImg }
];

const [cart, setCart] = useState([]);

const addToCart = (product) => {
  const existing = cart.find(item => item.id === product.id);

  if (existing) {
    setCart(cart.map(item =>
      item.id === product.id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    ));
  } else {
    setCart([...cart, { ...product, quantity: 1 }]);
  }
};

const increaseQty = (id) => {
  setCart(cart.map(item =>
    item.id === id
      ? { ...item, quantity: item.quantity + 1 }
      : item
  ));
};

const decreaseQty = (id) => {
  setCart(cart.map(item =>
    item.id === id && item.quantity > 1
      ? { ...item, quantity: item.quantity - 1 }
      : item
  ));
};

const removeItem = (id) => {
  setCart(cart.filter(item => item.id !== id));
};

const total = cart.reduce(
  (sum, item) => sum + item.price * item.quantity,
  0
);

  return (
  <div>
    <h1>PRODUCTS</h1>

    {products.map(product => (
  <div key={product.id}>
    {/* Add the image tag here */}
    <img src={product.image} alt={product.name} style={{ width: "100px" }} />
    
    <h2>{product.name}</h2>
    <p>${product.price}</p>
    <button onClick={() => addToCart(product)}>
      Add to Cart
    </button>
    <hr />
  </div>
))}
    
    <h1>CART</h1>

{cart.map(item => (
  <div key={item.id}>
    <h2>{item.name}</h2>
    <p>Price: ${item.price}</p>
    <hr />
   <button onClick={() => decreaseQty(item.id)}>-</button>
   <span>{item.quantity}</span>
   <button onClick={() => increaseQty(item.id)}>+</button>
   <button onClick={() => removeItem(item.id)}>Remove</button>
  </div>
))}
<h2>Total: ${total}</h2>
  </div>
  
);
}
export default App;