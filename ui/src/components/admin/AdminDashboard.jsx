import './AdminDashboard.css';

function AdminDashboard({ total, received, inProduction, completed }) {
  return (
    <section className="admin-dashboard">
      <h2 className="admin-dashboard__title">관리자 대시보드</h2>
      <p className="admin-dashboard__stats">
        총 주문 {total} / 주문 접수 {received} / 제조 중 {inProduction} / 제조 완료 {completed}
      </p>
    </section>
  );
}

export default AdminDashboard;
