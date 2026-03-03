function Home({ onOpenGame }) {
  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
        boxSizing: 'border-box',
      }}
    >
      <section style={{ width: '100%', maxWidth: 960 }}>
        <h1 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>Home</h1>

        <button
          type='button'
          onClick={onOpenGame}
          style={{
            width: '100%',
            maxWidth: 360,
            margin: '0 auto',
            display: 'block',
            padding: '1.75rem 1.25rem',
            borderRadius: 14,
            border: '1px solid #4a4a4a',
            background: '#1f1f1f',
            color: '#f2f2f2',
            fontSize: '1.2rem',
            fontWeight: 700,
            cursor: 'pointer',
          }}
          aria-label='Open Game 2'
        >
          game 2
        </button>
      </section>
    </main>
  )
}

export default Home
