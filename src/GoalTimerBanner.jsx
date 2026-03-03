function formatCountdown(secondsLeft) {
  const minutes = Math.floor(secondsLeft / 60)
  const seconds = secondsLeft % 60
  return `${minutes}:${String(seconds).padStart(2, '0')}`
}

function GoalTimerBanner({ secondsLeft }) {
  return (
    <div
      style={{
        width: 'min(100%, 1040px)',
        boxSizing: 'border-box',
        padding: '10px 16px',
        marginBottom: 16,
        background: '#1a3a1a',
        color: '#c8e6c9',
        fontWeight: 'bold',
        border: '1px solid #2f6b2f',
        borderRadius: 10,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 14,
      }}
    >
      <div style={{ textAlign: 'left', lineHeight: 1.35 }}>
        <div>You must end with at least $70,000.</div>
        <div>If you lose more than 25% of your portfolio, You're fired.</div>
      </div>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          alignSelf: 'center',
          padding: '8px 12px',
          border: '1px solid #8b2f2f',
          borderRadius: 10,
          background: '#4b1010',
          color: '#ffd7d7',
          fontWeight: 900,
          minWidth: 78,
          height: 42,
          boxSizing: 'border-box',
          textAlign: 'center',
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        {formatCountdown(secondsLeft)}
      </div>
    </div>
  )
}

export default GoalTimerBanner
