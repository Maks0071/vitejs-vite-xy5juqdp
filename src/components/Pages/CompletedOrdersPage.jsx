import { useState } from 'react';

const initialOrders = [
  {
    id: 'ORD-1001',
    user: 'Іван Петров',
    time: '2025-10-01 14:22',
    iban: 'LT327300010098123456',
    method: 'Wise',
    amount: 20,
    status: 'Завершено',
    startBalance: 45,
    endBalance: 25,
    proofImage: 'https://i.imgur.com/J6M7Gsf.png',
    balanceImage: 'https://i.imgur.com/4YzXvPv.png',
  },
  {
    id: 'ORD-1002',
    user: 'Sara Costa',
    time: '2025-10-03 11:47',
    iban: 'LT557300011004678912',
    method: 'Revolut',
    amount: 10,
    status: 'В обробці',
    startBalance: 27,
    proofImage: null,
    balanceImage: null,
  },
  {
    id: 'ORD-1003',
    user: 'Олена Гнатюк',
    time: '2025-10-05 12:21',
    iban: 'LT337300010001122334',
    method: 'Paysera',
    amount: 15,
    status: 'Скасовано',
    startBalance: 40,
    endBalance: 40,
    proofImage: null,
    balanceImage: null,
  },
  {
    id: 'ORD-1004',
    user: 'Mark Johnson',
    time: '2025-10-02 09:30',
    iban: 'LT447300010005678921',
    method: 'Wise',
    amount: 12,
    status: 'Завершено',
    startBalance: 47,
    endBalance: 35,
    proofImage: 'https://i.imgur.com/kfAzDgf.png',
    balanceImage: 'https://i.imgur.com/xo3ZK4G.png',
  },
  {
    id: 'ORD-1005',
    user: 'Alex Müller',
    time: '2025-10-04 18:12',
    iban: 'LT887300010094321567',
    method: 'Revolut',
    amount: 30,
    status: 'В обробці',
    startBalance: 90,
  },
  {
    id: 'ORD-1006',
    user: 'Іван Петров',
    time: '2025-09-29 17:03',
    iban: 'LT907300010055678934',
    method: 'Paysera',
    amount: 18,
    status: 'Скасовано',
    startBalance: 50,
    endBalance: 50,
  },
  {
    id: 'ORD-1007',
    user: 'Sara Costa',
    time: '2025-09-30 21:44',
    iban: 'LT777300010007891234',
    method: 'Wise',
    amount: 22,
    status: 'Завершено',
    startBalance: 40,
    endBalance: 18,
    proofImage: 'https://i.imgur.com/ZCm8E3s.png',
    balanceImage: 'https://i.imgur.com/XZkQpXb.png',
  },
];

export default function OrdersPage() {
  const [orders] = useState(initialOrders);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [search, setSearch] = useState('');

  const filteredOrders = orders.filter((order) =>
    order.id.toLowerCase().includes(search.toLowerCase())
  );

  if (selectedOrder) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <button
          onClick={() => setSelectedOrder(null)}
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
            {selectedOrder.id}
          </h3>
          <p>
            <strong>Ім’я користувача:</strong> {selectedOrder.user}
          </p>
          <p>
            <strong>Метод:</strong> {selectedOrder.method}
          </p>
          <p>
            <strong>IBAN:</strong> {selectedOrder.iban}
          </p>
          <p>
            <strong>Сума:</strong> {selectedOrder.amount} €
          </p>
          <p>
            <strong>Статус:</strong>{' '}
            <span style={{ color: getStatusColor(selectedOrder.status) }}>
              {selectedOrder.status}
            </span>
          </p>
          <p>
            <strong>Баланс до:</strong> {selectedOrder.startBalance} €
          </p>

          {selectedOrder.status === 'Завершено' ? (
            <p>
              <strong>Баланс після:</strong> {selectedOrder.endBalance} €
            </p>
          ) : selectedOrder.status === 'Скасовано' ? (
            <p>
              <strong>Баланс після:</strong> {selectedOrder.startBalance} €
            </p>
          ) : null}

          {/* 🖼️ Зображення підтвердження */}
          {selectedOrder.proofImage && (
            <div style={{ marginTop: '1rem' }}>
              <strong>Скрін переказу:</strong>
              <img
                src={selectedOrder.proofImage}
                alt="Скрін переказу"
                style={{
                  width: '100%',
                  borderRadius: '12px',
                  marginTop: '0.5rem',
                }}
              />
            </div>
          )}

          {selectedOrder.balanceImage && (
            <div style={{ marginTop: '1rem' }}>
              <strong>Скрін балансу:</strong>
              <img
                src={selectedOrder.balanceImage}
                alt="Скрін балансу"
                style={{
                  width: '100%',
                  borderRadius: '12px',
                  marginTop: '0.5rem',
                }}
              />
            </div>
          )}
        </div>
      </div>
    );
  }

  // 📋 Список усіх ордерів
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <input
        type="text"
        placeholder="Пошук ордеру за номером..."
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

      {filteredOrders.length > 0 ? (
        filteredOrders.map((order) => (
          <div
            key={order.id}
            onClick={() => setSelectedOrder(order)}
            style={{
              backgroundColor: '#fff',
              borderRadius: '14px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
              padding: '1rem',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.3rem',
            }}
          >
            <strong style={{ color: '#2f4f4f' }}>{order.id}</strong>
            <span style={{ fontSize: '0.9rem', color: '#555' }}>
              {order.user} • {order.method}
            </span>
            <span style={{ fontSize: '0.9rem', color: '#555' }}>
              Сума: {order.amount} €
            </span>
            <span style={{ color: getStatusColor(order.status) }}>
              {order.status}
            </span>
          </div>
        ))
      ) : (
        <p style={{ textAlign: 'center', color: '#777' }}>Ордер не знайдено</p>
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
