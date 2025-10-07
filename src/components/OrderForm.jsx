import { useState } from 'react';

export default function OrderForm() {
  const [text, setText] = useState('');

  const handlePublish = () => {
    if (!text.trim()) return;
    console.log('Оголошення опубліковано:', text);
    setText(''); // очищаємо поле
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <textarea
        placeholder="Введіть оголошення..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{
          padding: '0.9rem',
          fontSize: '1rem',
          borderRadius: '14px',
          border: '1px solid #ccc',
          resize: 'none',
          backgroundColor: '#fff',
          boxShadow: '0 2px 6px rgba(0,0,0,0.05)',
          minHeight: '90px',
        }}
      />
      <button
        onClick={handlePublish}
        style={{
          padding: '0.9rem',
          backgroundColor: '#a4c3b2', // ніжно-м'ятний
          color: '#fff',
          fontWeight: '600',
          border: 'none',
          borderRadius: '14px',
          cursor: 'pointer',
          transition: 'all 0.2s ease',
          boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
        }}
      >
        Опублікувати
      </button>
    </div>
  );
}
