// 관리자 화면용 초기 데이터 (백엔드 연동 전)
export const initialStock = {
  1: 10, // 아메리카노(ICE)
  2: 10, // 아메리카노(HOT)
  3: 10, // 카페라떼
};

export const initialOrders = [
  {
    id: 1,
    date: '7월 31일',
    time: '13:00',
    items: [{ name: '아메리카노(ICE)', quantity: 1, unitPrice: 4000 }],
    totalAmount: 4000,
    status: 'received', // received | in_production | completed
  },
];
