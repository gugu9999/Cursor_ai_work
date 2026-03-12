import { useState, useCallback } from 'react';
import Header from '../components/Header';
import MenuCard from '../components/MenuCard';
import Cart from '../components/Cart';
import { menuItems } from '../data/menu';
import { useApp } from '../context/AppContext';
import { createCartKey } from '../utils/cartKey';
import './OrderPage.css';

function OrderPage({ onNavigate }) {
  const [cart, setCart] = useState([]);
  const { addOrder } = useApp();

  const handleAddToCart = useCallback((item) => {
    const key = createCartKey(item);
    setCart((prev) => {
      const existing = prev.find((c) => createCartKey(c) === key);
      if (existing) {
        return prev.map((c) =>
          createCartKey(c) === key ? { ...c, quantity: c.quantity + 1 } : c
        );
      }
      return [...prev, { ...item }];
    });
  }, []);

  const handleCartIncrease = useCallback((item) => {
    setCart((prev) =>
      prev.map((c) =>
        createCartKey(c) === createCartKey(item)
          ? { ...c, quantity: c.quantity + 1 }
          : c
      )
    );
  }, []);

  const handleCartDecrease = useCallback((item) => {
    setCart((prev) => {
      const key = createCartKey(item);
      const existing = prev.find((c) => createCartKey(c) === key);
      if (!existing) return prev;
      if (existing.quantity <= 1) {
        return prev.filter((c) => createCartKey(c) !== key);
      }
      return prev.map((c) =>
        createCartKey(c) === key ? { ...c, quantity: c.quantity - 1 } : c
      );
    });
  }, []);

  const handleCartRemove = useCallback((item) => {
    setCart((prev) => prev.filter((c) => createCartKey(c) !== createCartKey(item)));
  }, []);

  const handlePlaceOrder = useCallback(() => {
    if (cart.length === 0) return;

    const now = new Date();
    const month = now.getMonth() + 1;
    const day = now.getDate();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');

    const orderItems = cart.map((item) => {
      const optionNames = item.options?.map((o) => o.name).join(', ') || '';
      const name = optionNames ? `${item.menuName} (${optionNames})` : item.menuName;
      return {
        name,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
      };
    });

    const totalAmount = cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);

    addOrder({
      date: `${month}월 ${day}일`,
      time: `${hours}:${minutes}`,
      items: orderItems,
      totalAmount,
    });

    alert('주문이 접수되었습니다!');
    setCart([]);
  }, [cart, addOrder]);

  return (
    <div className="order-page">
      <Header currentView="order" onNavigate={onNavigate} />
      <main className="order-page__main">
        <section className="order-page__menu">
          <div className="menu-grid">
            {menuItems.map((item) => (
              <MenuCard key={item.id} item={item} onAddToCart={handleAddToCart} />
            ))}
          </div>
        </section>
        <aside className="order-page__cart">
          <Cart
            items={cart}
            onPlaceOrder={handlePlaceOrder}
            onIncrease={handleCartIncrease}
            onDecrease={handleCartDecrease}
            onRemove={handleCartRemove}
            createCartKey={createCartKey}
          />
        </aside>
      </main>
    </div>
  );
}

export default OrderPage;
