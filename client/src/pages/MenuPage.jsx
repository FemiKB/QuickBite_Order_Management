import { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { getMenu } from '../services/api';

const MenuPage = () => {
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { addItem, items } = useContext(CartContext);

  useEffect(() => {
    const loadMenu = async () => {
      try {
        const response = await getMenu();
        setMenu(response.data);
      } catch (err) {
        setError('Unable to load menu.');
      } finally {
        setLoading(false);
      }
    };

    loadMenu();
  }, []);

  if (loading) {
    return <p className="center">Loading menu...</p>;
  }

  return (
    <div className="page">
      <header className="topbar">
        <h1>QuickBite Menu</h1>
        <Link className="button" to="/cart">
          Cart ({items.length})
        </Link>
      </header>

      {error && <p className="error">{error}</p>}

      <div className="grid">
        {menu.map((item) => (
          <article key={item.id} className="card">
            <img
              src={item.image}
              alt={item.name}
              onError={(event) => {
                event.currentTarget.onerror = null;
                event.currentTarget.src = 'https://placehold.co/600x400/png?text=Image+Unavailable';
              }}
            />
            <h3>{item.name}</h3>
            <p className="card-description">{item.description}</p>
            <p className="price">${item.price}</p>
            <button onClick={() => addItem(item)}>Add to cart</button>
          </article>
        ))}
      </div>
    </div>
  );
};

export default MenuPage;