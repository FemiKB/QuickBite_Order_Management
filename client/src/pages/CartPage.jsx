import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

const CartPage = () => {
  const navigate = useNavigate();
  const { items, total, updateQuantity } = useContext(CartContext);

  return (
    <div className="page">
      <header className="topbar">
        <h1>Your Cart</h1>
        <Link className="link" to="/">
          Back to menu
        </Link>
      </header>

      {items.length === 0 ? (
        <p className="center">Cart is empty.</p>
      ) : (
        <>
          <div className="list">
            {items.map((item) => (
              <div key={item.id} className="row">
                <div>
                  <h3>{item.name}</h3>
                  <p>${item.price} each</p>
                </div>
                <div className="qty">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                </div>
              </div>
            ))}
          </div>

          <div className="checkout">
            <h2>Total: ${total.toFixed(2)}</h2>
            <button onClick={() => navigate('/checkout')}>Proceed to checkout</button>
          </div>
        </>
      )}
    </div>
  );
};

export default CartPage;