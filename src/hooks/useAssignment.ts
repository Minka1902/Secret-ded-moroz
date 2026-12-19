import { useEffect, useState } from 'react'
import type { AssignmentResult } from '../types'

export function useAssignment(credential: string) {
  const [result, setResult] = useState<AssignmentResult | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetch('/api/assignment', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ credential }),
    })
      .then(async res => {
        const data = await res.json()
        if (res.ok) setResult(data)
        else setError(data.error)
      })
      .catch(() => setError('Could not reach the server, try again in a minute'))
  }, [credential])

  return { result, error, loading: !result && !error }
}
