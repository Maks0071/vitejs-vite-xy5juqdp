export default function Header({ title }) {
  return (
    <header
      style={{
        textAlign: 'center',
        padding: '1rem 0',
        fontSize: '1.2rem',
        fontWeight: '600',
        backgroundColor: '#d0e8d0', // фісташковий
        color: '#2f4f4f', // темно-зелений для контрасту
        boxShadow: '0 2px 6px rgba(0,0,0,0.05)',
        borderBottom: '1px solid #e4ede4',
      }}
    >
      {title}
    </header>
  );
}
