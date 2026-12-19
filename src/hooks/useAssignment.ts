import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import type { Assignment } from '../types'

export function useAssignment() {
  const [assignment, setAssignment] = useState<Assignment | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    supabase.rpc('my_assignment').then(({ data, error }) => {
      if (error) setError(error.message)
      else setAssignment(data as Assignment | null)
      setLoading(false)
    })
  }, [])

  return { assignment, loading, error }
}
