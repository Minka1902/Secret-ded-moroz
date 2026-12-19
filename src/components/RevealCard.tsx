import { useState } from 'react'

type RevealCardProps = {
  name: string
  receiver: string
  hiddenLabel?: string
  revealedLabel?: string
  startRevealed?: boolean
}

export default function RevealCard({
  name,
  receiver,
  hiddenLabel = 'Tap to reveal',
  revealedLabel = 'Tap to hide',
  startRevealed = false,
}: RevealCardProps) {
  const [revealed, setRevealed] = useState(startRevealed)

  return (
    <section>
      <h2>Hi {name}!</h2>
      <p className="muted">You are Ded Moroz for…</p>
      <button type="button" className={`reveal ${revealed ? 'is-revealed' : ''}`} onClick={() => setRevealed(r => !r)}>
        <span className="reveal-name">{revealed ? receiver : '🎁'}</span>
        <span className="reveal-hint">{revealed ? revealedLabel : hiddenLabel}</span>
      </button>
    </section>
  )
}
