import { useState } from 'react';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import OrdersPage from './components/Pages/OrdersPage';
import RefillRequestsPage from './components/Pages/RefillRequestsPage';
import UsersPage from './components/Pages/UsersPage';
import CompletedOrdersPage from './components/Pages/CompletedOrdersPage';

export default function App() {
  const [activePage, setActivePage] = useState('orders');

  const renderPage = () => {
    switch (activePage) {
      case 'orders':
        return <OrdersPage />;
      case 'refill':
        return <RefillRequestsPage />;
      case 'users':
        return <UsersPage />;
      case 'completed':
        return <CompletedOrdersPage />;
      default:
        return <OrdersPage />;
    }
  };

  const pageTitles = {
    orders: 'Створення ордеру',
    refill: 'Заявки на поповнення',
    users: 'Інформація дропів',
    completed: 'Статус ордерів',
  };

  return (
    <div
      style={{
        maxWidth: 480,
        margin: '0 auto',
        fontFamily: "'Inter', 'Segoe UI', sans-serif",
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        backgroundColor: '#fdfdfc',
      }}
    >
      <Header title={pageTitles[activePage]} />
      <div style={{ flex: 1, overflowY: 'auto', padding: '1rem' }}>
        {renderPage()}
      </div>
      <BottomNav activePage={activePage} setActivePage={setActivePage} />
    </div>
  );
}
