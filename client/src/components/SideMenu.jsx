import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

const SideMenu = ({ isOpen, onToggle }) => {
  const navigate = useNavigate();
  const [orderId, setOrderId] = useState('');

  const onSubmit = (event) => {
    event.preventDefault();

    const trimmedOrderId = orderId.trim();

    if (!trimmedOrderId) {
      return;
    }

    navigate(`/order/${trimmedOrderId}`);
    setOrderId('');
  };

  if (!isOpen) {
    return (
      <button className="menu-fab" onClick={onToggle} type="button">
        Menu
      </button>
    );
  }

  return (
    <aside className="side-menu">
      <div className="side-menu-header">
        <h2>QuickBite</h2>
        <button className="side-toggle" onClick={onToggle} type="button">
          Close
        </button>
      </div>

      <nav className="side-nav">
        <NavLink className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')} to="/">
          Menu
        </NavLink>
        <NavLink className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')} to="/cart">
          Cart
        </NavLink>
        <NavLink className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')} to="/orders">
          Orders
        </NavLink>
      </nav>

      <form className="order-check" onSubmit={onSubmit}>
        <label htmlFor="order-id">Check order</label>
        <input
          id="order-id"
          type="text"
          placeholder="Enter order ID"
          value={orderId}
          onChange={(event) => setOrderId(event.target.value)}
        />
        <button type="submit">View status</button>
      </form>
    </aside>
  );
};

export default SideMenu;
