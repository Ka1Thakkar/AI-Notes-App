import { NextResponse } from 'next/server'
import { createClient } from './server'

// Returns a 401 response when nobody is signed in, or null when the request may go on.
export async function requireUser() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  return user
    ? null
    : NextResponse.json({ error: 'Sign in to use this feature.' }, { status: 401 })
}
