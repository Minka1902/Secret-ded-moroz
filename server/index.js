import express from 'express'
import { fileURLToPath } from 'node:url'
import { OAuth2Client } from 'google-auth-library'
import { draw } from './draw.js'
import { parseParticipants } from './participants.js'

const { PORT = 3000, GOOGLE_CLIENT_ID, DRAW_SEED, PARTICIPANTS = '' } = process.env
const DIST = fileURLToPath(new URL('../dist', import.meta.url))

if (!DRAW_SEED) throw new Error('DRAW_SEED is required')

const participants = parseParticipants(PARTICIPANTS)
const assignments = draw([...participants.values()], DRAW_SEED)
const client = new OAuth2Client()
const app = express()

async function getAssignment(req, res) {
  if (!GOOGLE_CLIENT_ID) return res.status(503).json({ error: 'Google sign-in is not configured yet' })

  let payload
  try {
    const ticket = await client.verifyIdToken({ idToken: req.body?.credential, audience: GOOGLE_CLIENT_ID })
    payload = ticket.getPayload()
  } catch {
    return res.status(401).json({ error: 'Google sign-in could not be verified' })
  }

  const email = payload?.email?.toLowerCase() ?? null
  const name = payload?.email_verified && email ? (participants.get(email) ?? null) : null

  res.json({ email, name, receiver: name && assignments.get(name) })
}

app.post('/api/assignment', express.json(), getAssignment)
app.use(express.static(DIST))
app.listen(PORT, () => console.log(`Listening on ${PORT}`))
