import { useState } from 'react';
import HomePage from './pages/HomePage';
import OrderPage from './pages/OrderPage';
import AdminPage from './pages/AdminPage';
import './App.css';

function App() {
  const [view, setView] = useState('home');

  if (view === 'home') {
    return <HomePage onNavigate={setView} />;
  }
  if (view === 'order') {
    return <OrderPage onNavigate={setView} />;
  }
  return <AdminPage onNavigate={setView} />;
}

export default App;
