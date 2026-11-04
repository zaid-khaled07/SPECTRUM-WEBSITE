export interface ApplicationPayload {
  fullName: string
  universityId: string
  email: string
  phone: string
  major: string
  academicYear: string
  preferredTeam: string
  motivation: string
  skills: string
}

const endpoint = (import.meta.env.VITE_APPLICATION_ENDPOINT ?? '').trim()

export const isApplicationConfigured = endpoint.length > 0

export class ApplicationError extends Error {}

const extractMessage = (body: unknown, fallback: string) => {
  if (body && typeof body === 'object') {
    const record = body as { errors?: unknown; error?: unknown; message?: unknown }
    if (Array.isArray(record.errors) && record.errors.length > 0) {
      const first = record.errors[0]
      if (first && typeof first === 'object' && 'message' in first) {
        const message = (first as { message?: unknown }).message
        if (typeof message === 'string' && message.trim()) return message
      }
      if (typeof first === 'string' && first.trim()) return first
    }
    if (typeof record.error === 'string' && record.error.trim()) return record.error
    if (typeof record.message === 'string' && record.message.trim()) return record.message
  }
  return fallback
}

export async function submitApplication(
  payload: ApplicationPayload,
  honeypot = '',
): Promise<void> {
  if (!isApplicationConfigured) {
    throw new ApplicationError(
      'Applications are not connected yet. Please try again later or reach us on Instagram.',
    )
  }

  const controller = new AbortController()
  const timeout = window.setTimeout(() => controller.abort(), 20000)

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        ...payload,
        _subject: `New Spectrum application — ${payload.fullName}`,
        _replyto: payload.email,
        _gotcha: honeypot,
        submittedAt: new Date().toISOString(),
      }),
      signal: controller.signal,
    })

    let body: unknown = null
    try {
      body = await response.json()
    } catch {
      body = null
    }

    if (!response.ok) {
      throw new ApplicationError(
        extractMessage(
          body,
          'The application service rejected the request. Please check your details and try again.',
        ),
      )
    }
  } catch (error) {
    if (error instanceof ApplicationError) throw error
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw new ApplicationError('The request timed out. Check your connection and try again.')
    }
    throw new ApplicationError(
      'We could not reach the application service. Check your connection and try again.',
    )
  } finally {
    window.clearTimeout(timeout)
  }
}
