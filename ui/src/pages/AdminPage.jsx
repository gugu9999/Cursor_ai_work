import { useCallback } from 'react';
import Header from '../components/Header';
import AdminDashboard from '../components/admin/AdminDashboard';
import StockStatus from '../components/admin/StockStatus';
import OrderStatus from '../components/admin/OrderStatus';
import { menuItems } from '../data/menu';
import { useApp } from '../context/AppContext';
import './AdminPage.css';

// 재고 현황용 메뉴 3개 (와이어프레임 기준)
const STOCK_MENU_IDS = [1, 2, 3];
const stockMenuItems = menuItems.filter((m) => STOCK_MENU_IDS.includes(m.id));

function AdminPage({ onNavigate }) {
  const { orders, stock, updateOrderStatus, increaseStock, decreaseStock } = useApp();

  const handleStartProduction = useCallback(
    (orderId) => {
      updateOrderStatus(orderId, 'in_production');
    },
    [updateOrderStatus]
  );

  const handleComplete = useCallback(
    (orderId) => {
      updateOrderStatus(orderId, 'completed');
    },
    [updateOrderStatus]
  );

  const totalOrders = orders.length;
  const receivedCount = orders.filter((o) => o.status === 'received').length;
  const inProductionCount = orders.filter((o) => o.status === 'in_production').length;
  const completedCount = orders.filter((o) => o.status === 'completed').length;

  return (
    <div className="admin-page">
      <Header currentView="admin" onNavigate={onNavigate} />
      <main className="admin-page__main">
        <AdminDashboard
          total={totalOrders}
          received={receivedCount}
          inProduction={inProductionCount}
          completed={completedCount}
        />
        <StockStatus
          items={stockMenuItems}
          stock={stock}
          onIncrease={increaseStock}
          onDecrease={decreaseStock}
        />
        <OrderStatus
          orders={orders}
          onStartProduction={handleStartProduction}
          onComplete={handleComplete}
        />
      </main>
    </div>
  );
}

export default AdminPage;
