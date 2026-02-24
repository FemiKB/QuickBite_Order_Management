import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getOrder } from '../services/api';

const OrderStatusPage = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [error, setError] = useState('');

  const fetchOrder = async () => {
    try {
      const response = await getOrder(id);
      setOrder(response.data);
      setError('');
    } catch (err) {
      setOrder(null);
      setError('Order not found.');
    }
  };

  useEffect(() => {
    fetchOrder();

    const interval = setInterval(() => {
      fetchOrder();
    }, 5000);

    return () => clearInterval(interval);
  }, [id]);

  return (
    <div className="page narrow">
      <header className="topbar">
        <h1>Order Status</h1>
        <Link className="link" to="/">
          Back to menu
        </Link>
      </header>

      {error && <p className="error">{error}</p>}

      {order ? (
        <div className="status-card">
          <p>
            <strong>Order ID:</strong> {order.id}
          </p>
          <p>
            <strong>Customer:</strong> {order.customer.name}
          </p>
          <p>
            <strong>Status:</strong> {order.status}
          </p>
        </div>
      ) : (
        !error && <p className="center">Loading order...</p>
      )}
    </div>
  );
};

export default OrderStatusPage;