import Header from '../components/Header';
import './HomePage.css';

function HomePage({ onNavigate }) {
  return (
    <div className="home-page">
      <Header currentView="home" onNavigate={onNavigate} />
      <main className="home-page__main">
        <section className="hero">
          <div className="hero__avatar" aria-hidden="true">
            <span className="hero__avatar-inner">👋</span>
          </div>
          <h1 className="hero__title">
            안녕하세요, <span className="hero__name">개발자</span>입니다
          </h1>
          <p className="hero__subtitle">
            커피 한 잔과 함께 더 나은 서비스를 만들어가는 것을 좋아합니다.
          </p>
        </section>

        <section className="intro">
          <h2 className="intro__heading">About Me</h2>
          <div className="intro__content">
            <p>
              풀스택 웹 개발에 관심이 있으며, 사용자 경험을 중시하는 서비스를 만들고자 합니다.
              React, Node.js, PostgreSQL 등을 활용한 프로젝트 경험이 있습니다.
            </p>
            <p>
              이 프로젝트는 <strong>COZY</strong> 커피 주문 앱으로, 메뉴 주문과 관리자 대시보드 기능을 제공합니다.
            </p>
          </div>
        </section>

        <section className="skills">
          <h2 className="skills__heading">Skills & Interests</h2>
          <ul className="skills__list">
            <li>React</li>
            <li>Node.js / Express</li>
            <li>PostgreSQL</li>
            <li>Vite</li>
            <li>웹 디자인 & UX</li>
          </ul>
        </section>

        <section className="cta">
          <p className="cta__text">COZY 앱을 둘러보세요</p>
          <div className="cta__buttons">
            <button
              className="cta__btn cta__btn--primary"
              onClick={() => onNavigate('order')}
            >
              주문하기
            </button>
            <button
              className="cta__btn cta__btn--secondary"
              onClick={() => onNavigate('admin')}
            >
              관리자
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}

export default HomePage;
