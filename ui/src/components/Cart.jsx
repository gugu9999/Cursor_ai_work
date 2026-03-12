import './Cart.css';

function Cart({ items, onPlaceOrder, onIncrease, onDecrease, onRemove, createCartKey }) {
  const totalAmount = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const formatPrice = (price) => price.toLocaleString('ko-KR') + '원';

  const getItemDisplayName = (item) => {
    if (!item.options?.length) return item.menuName;
    const optionNames = item.options.map((o) => o.name).join(', ');
    return `${item.menuName} (${optionNames})`;
  };

  return (
    <section className="cart">
      <h2 className="cart__title">장바구니</h2>
      <div className="cart__content">
        <ul className="cart__list">
          {items.length === 0 ? (
            <li className="cart__empty">장바구니가 비어 있습니다</li>
          ) : (
            items.map((item) => (
              <li key={createCartKey(item)} className="cart__item">
                <div className="cart__item-info">
                  <span className="cart__item-name">
                    {getItemDisplayName(item)} X {item.quantity}
                  </span>
                  <span className="cart__item-price">
                    {formatPrice(item.unitPrice * item.quantity)}
                  </span>
                </div>
                <div className="cart__item-controls">
                  <button
                    className="cart__qty-btn"
                    onClick={() => onDecrease(item)}
                    aria-label="수량 감소"
                  >
                    -
                  </button>
                  <span className="cart__qty-value">{item.quantity}</span>
                  <button
                    className="cart__qty-btn"
                    onClick={() => onIncrease(item)}
                    aria-label="수량 증가"
                  >
                    +
                  </button>
                  <button
                    className="cart__remove-btn"
                    onClick={() => onRemove(item)}
                    aria-label="삭제"
                    title="삭제"
                  >
                    ×
                  </button>
                </div>
              </li>
            ))
          )}
        </ul>
        {items.length > 0 && (
          <>
            <p className="cart__total">
              총 금액 <strong>{formatPrice(totalAmount)}</strong>
            </p>
            <button className="cart__order-btn" onClick={onPlaceOrder}>
              주문하기
            </button>
          </>
        )}
      </div>
    </section>
  );
}

export default Cart;
