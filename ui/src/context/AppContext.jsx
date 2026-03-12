import { createContext, useContext, useReducer } from 'react';
import { initialStock, initialOrders } from '../data/adminData';

const AppContext = createContext(null);

function appReducer(state, action) {
  switch (action.type) {
    case 'ADD_ORDER': {
      const newOrder = {
        id: state.nextOrderId,
        date: action.payload.date,
        time: action.payload.time,
        items: action.payload.items,
        totalAmount: action.payload.totalAmount,
        status: 'received',
      };
      return {
        ...state,
        orders: [...state.orders, newOrder],
        nextOrderId: state.nextOrderId + 1,
      };
    }
    case 'UPDATE_ORDER_STATUS': {
      return {
        ...state,
        orders: state.orders.map((o) =>
          o.id === action.payload.orderId
            ? { ...o, status: action.payload.status }
            : o
        ),
      };
    }
    case 'INCREASE_STOCK': {
      const { menuId } = action.payload;
      return {
        ...state,
        stock: {
          ...state.stock,
          [menuId]: (state.stock[menuId] ?? 0) + 1,
        },
      };
    }
    case 'DECREASE_STOCK': {
      const { menuId } = action.payload;
      const current = state.stock[menuId] ?? 0;
      if (current <= 0) return state;
      return {
        ...state,
        stock: {
          ...state.stock,
          [menuId]: current - 1,
        },
      };
    }
    default:
      return state;
  }
}

const initialState = {
  orders: initialOrders,
  stock: initialStock,
  nextOrderId: 2,
};

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  const addOrder = (payload) => {
    dispatch({ type: 'ADD_ORDER', payload });
  };

  const updateOrderStatus = (orderId, status) => {
    dispatch({ type: 'UPDATE_ORDER_STATUS', payload: { orderId, status } });
  };

  const increaseStock = (menuId) => {
    dispatch({ type: 'INCREASE_STOCK', payload: { menuId } });
  };

  const decreaseStock = (menuId) => {
    dispatch({ type: 'DECREASE_STOCK', payload: { menuId } });
  };

  return (
    <AppContext.Provider
      value={{
        orders: state.orders,
        stock: state.stock,
        addOrder,
        updateOrderStatus,
        increaseStock,
        decreaseStock,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}
