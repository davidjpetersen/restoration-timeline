import { useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { PageFrame } from '@/components/shell/page-frame'
import { useAuth } from './auth-provider'

export function SignInPage() {
  const { configured, signInWithEmail } = useAuth()
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')
  const [error, setError] = useState<string | null>(null)

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setStatus('sending')
    setError(null)
    const result = await signInWithEmail(email.trim())
    if (result.error) {
      setError(result.error)
      setStatus('idle')
    } else {
      setStatus('sent')
    }
  }

  return (
    <PageFrame title="Sign in" subtitle="Editors and readers with a workspace">
      <section className="max-w-md rounded-card border border-line bg-card p-5 shadow-card">
        {!configured ? (
          <p className="m-0 font-serif text-[13.5px] text-ink">
            Sign-in is not configured for this deployment yet.
          </p>
        ) : status === 'sent' ? (
          <output className="m-0 block font-serif text-[13.5px] text-ink">
            Check your email for a sign-in link.
          </output>
        ) : (
          <form onSubmit={onSubmit} className="flex flex-col gap-3">
            <Label htmlFor="email">Email address</Label>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            {error ? (
              <p role="alert" className="m-0 text-xs text-conflict">
                {error}
              </p>
            ) : null}
            <Button type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Email me a sign-in link'}
            </Button>
          </form>
        )}
      </section>
    </PageFrame>
  )
}
