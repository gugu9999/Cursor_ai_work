import './StockStatus.css';

function getStockStatus(count) {
  if (count === 0) return { label: '품절', className: 'stock-status__badge--out' };
  if (count < 5) return { label: '주의', className: 'stock-status__badge--caution' };
  return { label: '정상', className: 'stock-status__badge--normal' };
}

function StockStatus({ items, stock, onIncrease, onDecrease }) {
  return (
    <section className="stock-status">
      <h2 className="stock-status__title">재고 현황</h2>
      <div className="stock-status__list">
        {items.map((item) => {
          const count = stock[item.id] ?? 0;
          const { label, className } = getStockStatus(count);
          return (
            <div key={item.id} className="stock-status__item">
              <span className="stock-status__name">{item.name}</span>
              <span className={`stock-status__badge ${className}`}>{label}</span>
              <span className="stock-status__count">{count}개</span>
              <div className="stock-status__controls">
                <button
                  className="stock-status__btn"
                  onClick={() => onDecrease(item.id)}
                  disabled={count <= 0}
                  aria-label="재고 감소"
                >
                  -
                </button>
                <button
                  className="stock-status__btn"
                  onClick={() => onIncrease(item.id)}
                  aria-label="재고 증가"
                >
                  +
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default StockStatus;
