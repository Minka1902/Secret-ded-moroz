export function parseParticipants(raw) {
  const byEmail = new Map()

  for (const entry of raw.split(',')) {
    const [name, email] = entry.split('=').map(part => part.trim())
    if (name && email) byEmail.set(email.toLowerCase(), name)
  }

  return byEmail
}
