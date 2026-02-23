function Cart({ cart, removeItem }) {
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty, 0
  );

  return (
    <div className="cart">
      <h2>Cart</h2>

      {cart.length === 0 && <p>No items</p>}

      {cart.map(item => (
        <div key={item.id} className="cart-item">
          <span>{item.title}</span>
          <span>x{item.qty}</span>
          <span>${(item.price * item.qty).toFixed(2)}</span>
          <button onClick={() => removeItem(item.id)}>❌</button>
        </div>
      ))}

      <h3>Total: ${total.toFixed(2)}</h3>
      <button className="checkout">Checkout</button>
    </div>
  );
}

export default Cart;
