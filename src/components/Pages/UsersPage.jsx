import { useState } from 'react';

// 🧑‍💼 Початкові дані користувачів
const initialUsers = [
  {
    id: 1,
    name: 'Іван Петров',
    methods: [
      { name: 'Wise', short: 'W', balance: 25 },
      { name: 'Revolut', short: 'R', balance: 17 },
    ],
    orders: [
      {
        id: 'ORD-2145',
        time: '2025-10-01 14:22',
        iban: 'LT327300010098123456',
        method: 'Wise',
        amount: 20,
        status: 'Завершено',
        startBalance: 45,
        endBalance: 25,
      },
      {
        id: 'ORD-2146',
        time: '2025-10-03 11:47',
        iban: 'LT557300011004678912',
        method: 'Revolut',
        amount: 10,
        status: 'В обробці',
        startBalance: 27,
      },
      {
        id: 'ORD-2147',
        time: '2025-10-05 12:21',
        iban: 'LT337300010001122334',
        method: 'Wise',
        amount: 15,
        status: 'Скасовано',
        startBalance: 40,
        endBalance: 40, // не змінюється
      },
    ],
  },
  {
    id: 2,
    name: 'Sara Costa',
    methods: [
      { name: 'Revolut', short: 'R', balance: 50 },
      { name: 'Paysera', short: 'P', balance: 17 },
    ],
    orders: [
      {
        id: 'ORD-2013',
        time: '2025-09-29 18:12',
        iban: 'LT907300010094321567',
        method: 'Paysera',
        amount: 15,
        status: 'Завершено',
        startBalance: 32,
        endBalance: 17,
      },
      {
        id: 'ORD-2051',
        time: '2025-10-02 10:15',
        iban: 'LT457300010000887712',
        method: 'Revolut',
        amount: 10,
        status: 'В обробці',
        startBalance: 60,
      },
    ],
  },
  {
    id: 3,
    name: 'Mark Johnson',
    methods: [{ name: 'Wise', short: 'W', balance: 35 }],
    orders: [
      {
        id: 'ORD-3001',
        time: '2025-09-25 13:05',
        iban: 'LT887300010000222333',
        method: 'Wise',
        amount: 25,
        status: 'Скасовано',
        startBalance: 35,
        endBalance: 35,
      },
    ],
  },
  {
    id: 4,
    name: 'Олена Гнатюк',
    methods: [
      { name: 'Paysera', short: 'P', balance: 8 },
      { name: 'Wise', short: 'W', balance: 4 },
    ],
    orders: [
      {
        id: 'ORD-1020',
        time: '2025-09-30 09:41',
        iban: 'LT007300010005987654',
        method: 'Paysera',
        amount: 5,
        status: 'Завершено',
        startBalance: 13,
        endBalance: 8,
      },
    ],
  },
  {
    id: 5,
    name: 'Alex Müller',
    methods: [
      { name: 'Revolut', short: 'R', balance: 70 },
      { name: 'Wise', short: 'W', balance: 12 },
    ],
    orders: [
      {
        id: 'ORD-3331',
        time: '2025-09-27 15:00',
        iban: 'LT887300010044321789',
        method: 'Wise',
        amount: 12,
        status: 'Завершено',
        startBalance: 24,
        endBalance: 12,
      },
      {
        id: 'ORD-3332',
        time: '2025-10-06 09:55',
        iban: 'LT667300011009876543',
        method: 'Revolut',
        amount: 20,
        status: 'В обробці',
        startBalance: 90,
      },
    ],
  },
];

export default function UsersPage() {
  const [users] = useState(initialUsers);
  const [selectedUser, setSelectedUser] = useState(null);
  const [search, setSearch] = useState('');

  const filteredUsers = users.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase())
  );

  if (selectedUser) {
    // 📄 Детальна сторінка користувача
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <button
          onClick={() => setSelectedUser(null)}
          style={{
            alignSelf: 'flex-start',
            padding: '0.5rem 1rem',
            borderRadius: '12px',
            backgroundColor: '#bde0fe',
            border: 'none',
            cursor: 'pointer',
            fontWeight: '600',
          }}
        >
          ← Назад
        </button>

        <div
          style={{
            backgroundColor: '#fff',
            borderRadius: '14px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
            padding: '1rem',
          }}
        >
          <h3 style={{ color: '#2f4f4f', marginBottom: '0.5rem' }}>
            {selectedUser.name}
          </h3>

          <div style={{ marginTop: '1rem' }}>
            <strong>Платіжки:</strong>
            {selectedUser.methods.map((m) => (
              <div
                key={m.name}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  backgroundColor: '#f8f9fa',
                  marginTop: '0.5rem',
                  padding: '0.6rem 1rem',
                  borderRadius: '10px',
                }}
              >
                <span>
                  {m.name} ({m.short})
                </span>
                <span style={{ fontWeight: '600', color: '#52796f' }}>
                  {m.balance} €
                </span>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '1.5rem' }}>
            <strong>Історія ордерів:</strong>
            {selectedUser.orders.map((order) => (
              <div
                key={order.id}
                style={{
                  backgroundColor: '#fff',
                  border: '1px solid #eee',
                  borderRadius: '12px',
                  marginTop: '0.7rem',
                  padding: '0.8rem',
                  boxShadow: '0 1px 4px rgba(0,0,0,0.05)',
                }}
              >
                <p style={{ margin: 0 }}>
                  <strong>ID:</strong> {order.id}
                </p>
                <p style={{ margin: 0 }}>
                  <strong>Час:</strong> {order.time}
                </p>
                <p style={{ margin: 0 }}>
                  <strong>IBAN:</strong> {order.iban}
                </p>
                <p style={{ margin: 0 }}>
                  <strong>Метод:</strong> {order.method}
                </p>
                <p style={{ margin: 0 }}>
                  <strong>Сума:</strong> {order.amount} €
                </p>
                <p style={{ margin: 0 }}>
                  <strong>Статус:</strong>{' '}
                  <span style={{ color: getStatusColor(order.status) }}>
                    {order.status}
                  </span>
                </p>
                <p style={{ margin: 0 }}>
                  <strong>Баланс до:</strong> {order.startBalance} €
                </p>
                {/* логіка відображення балансу після */}
                {order.status === 'Завершено' ? (
                  <p style={{ margin: 0 }}>
                    <strong>Баланс після:</strong> {order.endBalance} €
                  </p>
                ) : order.status === 'Скасовано' ? (
                  <p style={{ margin: 0 }}>
                    <strong>Баланс після:</strong> {order.startBalance} €
                  </p>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 📋 Список користувачів
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <input
        type="text"
        placeholder="Пошук дропа..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: '0.7rem 1rem',
          borderRadius: '12px',
          border: '1px solid #ccc',
          backgroundColor: '#fff',
          boxShadow: '0 2px 6px rgba(0,0,0,0.05)',
        }}
      />

      {filteredUsers.length > 0 ? (
        filteredUsers.map((user) => (
          <div
            key={user.id}
            onClick={() => setSelectedUser(user)}
            style={{
              backgroundColor: '#fff',
              borderRadius: '14px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
              padding: '1rem',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              cursor: 'pointer',
              flexWrap: 'wrap',
              gap: '0.5rem',
            }}
          >
            <div>
              <h4 style={{ margin: 0, color: '#2f4f4f' }}>{user.name}</h4>
              <small style={{ color: '#888' }}>ID: {user.id}</small>
            </div>
            <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
              {user.methods.map((m) => (
                <span
                  key={m.name}
                  style={{
                    fontWeight: '600',
                    color: '#52796f',
                    backgroundColor: '#d8e2dc',
                    padding: '0.3rem 0.6rem',
                    borderRadius: '10px',
                    fontSize: '0.85rem',
                  }}
                >
                  {m.short}: {m.balance}€
                </span>
              ))}
            </div>
          </div>
        ))
      ) : (
        <p style={{ textAlign: 'center', color: '#777' }}>
          Користувача не знайдено
        </p>
      )}
    </div>
  );
}

// 🎨 кольори статусів
const getStatusColor = (status) => {
  switch (status) {
    case 'В обробці':
      return '#b296c6';
    case 'Скасовано':
      return '#e76f51';
    case 'Завершено':
      return '#6a994e';
    default:
      return '#555';
  }
};
