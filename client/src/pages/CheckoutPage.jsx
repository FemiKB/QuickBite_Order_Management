import { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { placeOrder } from '../services/api';

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { items, clearCart } = useContext(CartContext);
  const [customer, setCustomer] = useState({ name: '', address: '', phone: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const onChange = (event) => {
    setCustomer((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();

    if (items.length === 0) {
      setError('Cart is empty.');
      return;
    }

    if (!customer.name || !customer.address || !customer.phone) {
      setError('Please fill in all delivery details.');
      return;
    }

    setError('');
    setLoading(true);

    try {
      const payload = {
        customer,
        items: items.map((item) => ({ id: item.id, quantity: item.quantity }))
      };

      const response = await placeOrder(payload);
      clearCart();
      navigate(`/order/${response.data.id}`);
    } catch (err) {
      setError(err?.response?.data?.message || 'Could not place order.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page narrow">
      <header className="topbar">
        <h1>Checkout</h1>
        <Link className="link" to="/cart">
          Back to cart
        </Link>
      </header>

      <form className="form" onSubmit={onSubmit}>
        <label>
          Name
          <input name="name" value={customer.name} onChange={onChange} />
        </label>
        <label>
          Address
          <input name="address" value={customer.address} onChange={onChange} />
        </label>
        <label>
          Phone
          <input name="phone" value={customer.phone} onChange={onChange} />
        </label>
        {error && <p className="error">{error}</p>}
        <button disabled={loading} type="submit">
          {loading ? 'Placing order...' : 'Place order'}
        </button>
      </form>
    </div>
  );
};

export default CheckoutPage;