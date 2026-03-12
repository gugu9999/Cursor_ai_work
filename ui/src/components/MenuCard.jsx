import { useState } from 'react';
import './MenuCard.css';

function MenuCard({ item, onAddToCart }) {
  const [selectedOptions, setSelectedOptions] = useState([]);

  const toggleOption = (option) => {
    setSelectedOptions((prev) =>
      prev.some((o) => o.id === option.id)
        ? prev.filter((o) => o.id !== option.id)
        : [...prev, option]
    );
  };

  const handleAddToCart = () => {
    const optionPrice = selectedOptions.reduce((sum, o) => sum + o.price, 0);
    const totalPrice = item.price + optionPrice;
    onAddToCart({
      menuId: item.id,
      menuName: item.name,
      options: [...selectedOptions],
      quantity: 1,
      unitPrice: totalPrice,
    });
  };

  const formatPrice = (price) => price.toLocaleString('ko-KR') + '원';

  return (
    <article className="menu-card">
      <div className="menu-card__image">
        {item.image ? (
          <img src={item.image} alt={item.name} className="menu-card__img" />
        ) : (
          <span className="menu-card__image-placeholder">이미지</span>
        )}
      </div>
      <h3 className="menu-card__name">{item.name}</h3>
      <p className="menu-card__price">{formatPrice(item.price)}</p>
      <p className="menu-card__desc">{item.description}</p>
      <div className="menu-card__options">
        {item.options.map((option) => (
          <label key={option.id} className="menu-card__option">
            <input
              type="checkbox"
              checked={selectedOptions.some((o) => o.id === option.id)}
              onChange={() => toggleOption(option)}
            />
            <span>
              {option.name} ({option.price > 0 ? `+${formatPrice(option.price)}` : '+0원'})
            </span>
          </label>
        ))}
      </div>
      <button className="menu-card__btn" onClick={handleAddToCart}>
        담기
      </button>
    </article>
  );
}

export default MenuCard;
