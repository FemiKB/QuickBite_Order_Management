import { Navigate, Outlet, Route, Routes } from 'react-router-dom';
import { useState } from 'react';
import MenuPage from './pages/MenuPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import OrderStatusPage from './pages/OrderStatusPage';
import OrdersPage from './pages/OrdersPage';
import SideMenu from './components/SideMenu';

const AppLayout = () => {
  const [isSideMenuOpen, setIsSideMenuOpen] = useState(true);

  return (
    <div className="app-layout">
      <SideMenu isOpen={isSideMenuOpen} onToggle={() => setIsSideMenuOpen((prev) => !prev)} />
      <main className="app-content">
        <Outlet />
      </main>
    </div>
  );
};

const App = () => {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<MenuPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/orders" element={<OrdersPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/order/:id" element={<OrderStatusPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default App;