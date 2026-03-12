import './Header.css';

function Header({ currentView, onNavigate }) {
  return (
    <header className="header">
      <h1 className="logo">COZY</h1>
      <nav className="nav">
        <button
          className={`nav-tab ${currentView === 'home' ? 'nav-tab--active' : ''}`}
          onClick={() => onNavigate('home')}
        >
          홈
        </button>
        <button
          className={`nav-tab ${currentView === 'order' ? 'nav-tab--active' : ''}`}
          onClick={() => onNavigate('order')}
        >
          주문하기
        </button>
        <button
          className={`nav-tab ${currentView === 'admin' ? 'nav-tab--active' : ''}`}
          onClick={() => onNavigate('admin')}
        >
          관리자
        </button>
      </nav>
    </header>
  );
}

export default Header;
