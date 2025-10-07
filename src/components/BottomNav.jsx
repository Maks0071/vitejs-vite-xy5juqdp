import {
  FaRegUser,
  FaClipboardList,
  FaCheckCircle,
  FaPlusCircle,
} from 'react-icons/fa';
import { GiReceiveMoney } from 'react-icons/gi';

export default function BottomNav({ activePage, setActivePage }) {
  const buttons = [
    { key: 'refill', icon: <GiReceiveMoney size={22} />, label: 'Поповнення' },
    { key: 'orders', icon: <FaPlusCircle size={22} />, label: 'Ордери' },
    { key: 'users', icon: <FaRegUser size={22} />, label: 'Дропи' },
    {
      key: 'completed',
      icon: <FaCheckCircle size={22} />,
      label: 'Статус',
    },
  ];

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-around',
        alignItems: 'center',
        padding: '0.6rem 0.5rem',
        backgroundColor: '#f9f6f2',
        boxShadow: '0 -2px 8px rgba(0,0,0,0.08)',
        borderTop: '1px solid #e4ded9',
      }}
    >
      {buttons.map((btn) => (
        <div
          key={btn.key}
          onClick={() => setActivePage(btn.key)}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            color: activePage === btn.key ? '#52796f' : '#aaa',
            transition: 'all 0.2s ease',
          }}
        >
          <div
            style={{
              width: 50,
              height: 50,
              borderRadius: '50%',
              backgroundColor: activePage === btn.key ? '#bde0fe' : '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow:
                activePage === btn.key
                  ? '0 3px 8px rgba(0,0,0,0.15)'
                  : '0 1px 3px rgba(0,0,0,0.05)',
              marginBottom: '0.3rem',
            }}
          >
            {btn.icon}
          </div>
          <span style={{ fontSize: '0.7rem' }}>{btn.label}</span>
        </div>
      ))}
    </div>
  );
}
