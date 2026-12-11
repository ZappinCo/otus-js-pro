let expenses = [
  { id: '101', money: 45000, category: 'home',    description: 'Аренда квартиры', date: '2025-02-01' },
  { id: '102', money: 6500,  category: 'home',    description: 'Коммунальные услуги', date: '2025-02-05' },
  { id: '103', money: 1500,  category: 'home',    description: 'Новая настольная лампа', date: '2025-02-10' },
  { id: '201', money: 1500,  category: 'food',    description: 'Обед в кафе', date: '2025-02-02' },
  { id: '202', money: 4500,  category: 'food',    description: 'Продукты в супермаркете', date: '2025-02-04' },
  { id: '203', money: 350,   category: 'food',    description: 'Кофе с коллегами', date: '2025-02-06' },
  { id: '204', money: 1200,  category: 'food',    description: 'Пицца на ужин', date: '2025-02-12' },
  { id: '301', money: 500,   category: 'transit', description: 'Проездной на месяц', date: '2025-02-01' },
  { id: '302', money: 850,   category: 'transit', description: 'Такси до вокзала', date: '2025-02-08' },
  { id: '303', money: 50,    category: 'transit', description: 'Метро', date: '2025-02-11' },
  { id: '401', money: 2000,  category: 'fun',     description: 'Кино', date: '2025-02-03' },
  { id: '402', money: 3500,  category: 'fun',     description: 'Концерт', date: '2025-02-14' },
  { id: '403', money: 400,   category: 'fun',     description: 'Подписка на стриминг', date: '2025-02-15' },
  { id: '501', money: 4900,  category: 'other',   description: 'Курс по Vue', date: '2025-02-07' },
  { id: '502', money: 2500,  category: 'other',   description: 'Новая футболка', date: '2025-02-09' },
  { id: '503', money: 800,   category: 'other',   description: 'Книга', date: '2025-02-13' },
]

export function getAllExpenses() {
  return expenses
}

export function addExpenseToStore(payload) {
  const item = {
    id: crypto.randomUUID(),
    ...payload,
  }
  expenses.unshift(item)
  return item
}

export function removeExpenseFromStore(id) {
  expenses = expenses.filter(e => e.id !== id)
}