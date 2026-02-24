import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getOrders } from '../services/api';

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadOrders = async () => {
      try {
        const response = await getOrders();
        const sortedOrders = [...response.data].sort(
          (left, right) => new Date(right.createdAt) - new Date(left.createdAt)
        );
        setOrders(sortedOrders);
      } catch (_err) {
        setError('Unable to load previous orders.');
      } finally {
        setLoading(false);
      }
    };

    loadOrders();
  }, []);

  return (
    <div className="page">
      <header className="topbar">
        <h1>Previous Orders</h1>
        <Link className="link" to="/">
          Back to menu
        </Link>
      </header>

      {loading && <p className="center">Loading previous orders...</p>}
      {error && <p className="error">{error}</p>}

      {!loading && !error && (
        <div className="orders-list">
          {orders.length === 0 ? (
            <p className="center">No previous orders yet.</p>
          ) : (
            orders.map((order) => (
              <article className="order-item" key={order.id}>
                <div>
                  <h3>Order {order.id.slice(0, 8)}...</h3>
                  <p className="order-meta">
                    Customer: {order.customer?.name || 'N/A'} · Items: {order.items?.length || 0}
                  </p>
                  <p className="order-meta">
                    Created: {new Date(order.createdAt).toLocaleString()}
                  </p>
                </div>
                <div className="order-actions">
                  <p className="order-status">{order.status}</p>
                  <Link className="button" to={`/order/${order.id}`}>
                    View status
                  </Link>
                </div>
              </article>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default OrdersPage;
