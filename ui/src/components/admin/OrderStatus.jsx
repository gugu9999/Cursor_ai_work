import './OrderStatus.css';

function OrderStatus({ orders, onStartProduction, onComplete }) {
  const formatPrice = (price) => price.toLocaleString('ko-KR') + '원';

  const getItemsDisplay = (items) =>
    items.map((i) => `${i.name} x ${i.quantity}`).join(', ');

  const getStatusButton = (order) => {
    if (order.status === 'received') {
      return (
        <button
          className="order-status__btn order-status__btn--primary"
          onClick={() => onStartProduction(order.id)}
        >
          제조 시작
        </button>
      );
    }
    if (order.status === 'in_production') {
      return (
        <button
          className="order-status__btn order-status__btn--primary"
          onClick={() => onComplete(order.id)}
        >
          제조 완료
        </button>
      );
    }
    return <span className="order-status__done">완료</span>;
  };

  return (
    <section className="order-status">
      <h2 className="order-status__title">주문 현황</h2>
      <ul className="order-status__list">
        {orders.length === 0 ? (
          <li className="order-status__empty">주문이 없습니다</li>
        ) : (
          orders.map((order) => (
            <li key={order.id} className="order-status__item">
              <div className="order-status__info">
                <span className="order-status__datetime">
                  {order.date} {order.time}
                </span>
                <span className="order-status__menu">{getItemsDisplay(order.items)}</span>
                <span className="order-status__price">{formatPrice(order.totalAmount)}</span>
              </div>
              <div className="order-status__action">{getStatusButton(order)}</div>
            </li>
          ))
        )}
      </ul>
    </section>
  );
}

export default OrderStatus;
