import { useState } from 'react';

const initialWorkers = [
  {
    id: 1,
    name: 'Іван Петров',
    balance: '4 €',
    method: 'Paysera',
    screenshot: 'https://via.placeholder.com/300x150?text=Paysera+Balance',
    status: 'Новий',
  },
  {
    id: 2,
    name: 'Sara Costa',
    balance: '10 €',
    method: 'Revolut',
    screenshot: 'https://via.placeholder.com/300x150?text=Revolut+Balance',
    status: 'В обробці',
  },
  {
    id: 3,
    name: 'Mark Johnson',
    balance: '15 €',
    method: 'Wise',
    screenshot: 'https://via.placeholder.com/300x150?text=Wise+Balance',
    status: 'Завершено',
  },
  {
    id: 4,
    name: 'Олена Гнатюк',
    balance: '7 €',
    method: 'Paysera',
    screenshot: 'https://via.placeholder.com/300x150?text=Paysera+Balance',
    status: 'Скасовано',
  },
  {
    id: 5,
    name: 'Alex Müller',
    balance: '20 €',
    method: 'Revolut',
    screenshot: 'https://via.placeholder.com/300x150?text=Revolut+Balance',
    status: 'Новий',
  },
];

export default function RefillRequestsPage() {
  const [workers, setWorkers] = useState(initialWorkers);
  const [selectedWorker, setSelectedWorker] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const updateStatus = (id, newStatus) => {
    setWorkers((prev) =>
      prev.map((w) => (w.id === id ? { ...w, status: newStatus } : w))
    );
    if (selectedWorker) {
      setSelectedWorker((prev) => ({ ...prev, status: newStatus }));
    }
  };

  if (selectedWorker) {
    // 🔹 Детальна сторінка заявки
    const { id, name, balance, method, screenshot, status } = selectedWorker;

    const renderButtons = () => {
      if (status === 'Новий') {
        return (
          <>
            <button
              onClick={() => updateStatus(id, 'В обробці')}
              style={btnStyle('#a4c3b2')}
            >
              Прийняти
            </button>
            <button
              onClick={() => updateStatus(id, 'Скасовано')}
              style={btnStyle('#e5989b')}
            >
              Скасувати
            </button>
          </>
        );
      } else if (status === 'В обробці') {
        return (
          <>
            <button
              onClick={() => updateStatus(id, 'Завершено')}
              style={btnStyle('#b5e48c')}
            >
              Поповнено
            </button>
            <button
              onClick={() => updateStatus(id, 'Скасовано')}
              style={btnStyle('#e5989b')}
            >
              Скасувати
            </button>
          </>
        );
      } else {
        return null;
      }
    };

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <button
          onClick={() => setSelectedWorker(null)}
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
            borderRadius: '12px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
            padding: '1rem',
          }}
        >
          <h3 style={{ marginBottom: '0.5rem', color: '#2f4f4f' }}>{name}</h3>
          <p>
            <strong>Баланс:</strong> {balance}
          </p>
          <p>
            <strong>Метод поповнення:</strong> {method}
          </p>
          <p>
            <strong>Статус:</strong>{' '}
            <span style={{ color: getStatusColor(status), fontWeight: '600' }}>
              {status}
            </span>
          </p>

          <div style={{ marginTop: '1rem' }}>
            <strong>Скрін балансу:</strong>
            <img
              src={screenshot}
              alt="Скрін балансу"
              style={{
                width: '100%',
                marginTop: '0.5rem',
                borderRadius: '10px',
                boxShadow: '0 2px 6px rgba(0,0,0,0.05)',
              }}
            />
          </div>

          {status !== 'Завершено' && status !== 'Скасовано' && (
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-around',
                marginTop: '1.5rem',
              }}
            >
              {renderButtons()}
            </div>
          )}
        </div>
      </div>
    );
  }

  // 🔹 Фільтр користувачів за іменем
  const filteredWorkers = workers.filter((worker) =>
    worker.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // 🔹 Головна сторінка із заявками
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <input
        type="text"
        placeholder="Пошук за іменем..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{
          padding: '0.7rem 1rem',
          borderRadius: '12px',
          border: '1px solid #ccc',
          backgroundColor: '#fff',
          boxShadow: '0 2px 6px rgba(0,0,0,0.05)',
        }}
      />

      {filteredWorkers.length > 0 ? (
        filteredWorkers.map((worker) => (
          <div
            key={worker.id}
            onClick={() => setSelectedWorker(worker)}
            style={{
              backgroundColor: '#fff',
              borderRadius: '14px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
              padding: '1rem',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
          >
            <div>
              <h4 style={{ margin: 0, color: '#2f4f4f' }}>{worker.name}</h4>
              <small style={{ color: '#888' }}>
                {worker.method} ·{' '}
                <span
                  style={{
                    color: getStatusColor(worker.status),
                    fontWeight: '600',
                  }}
                >
                  {worker.status}
                </span>
              </small>
            </div>
            <span
              style={{
                fontWeight: '600',
                color: '#52796f',
                backgroundColor: '#d0e8d0',
                padding: '0.3rem 0.7rem',
                borderRadius: '10px',
              }}
            >
              {worker.balance}
            </span>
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

// 🟢 стиль кнопок
const btnStyle = (bg) => ({
  padding: '0.7rem 1rem',
  borderRadius: '10px',
  border: 'none',
  backgroundColor: bg,
  color: '#fff',
  fontWeight: '600',
  cursor: 'pointer',
  minWidth: '45%',
  boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
  transition: 'all 0.2s ease',
});

// 🎨 кольори статусів
const getStatusColor = (status) => {
  switch (status) {
    case 'Новий':
      return '#52796f'; // зелено-сірий
    case 'В обробці':
      return '#b296c6'; // лавандовий
    case 'Скасовано':
      return '#e76f51'; // кораловий
    case 'Завершено':
      return '#6a994e'; // трав'янисто-зелений
    default:
      return '#555';
  }
};
