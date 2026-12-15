import { useState } from 'react'
import type { FormEvent } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import FormField from '../components/FormField'
import { loginRequest } from '../services/authService'
import { useAuthStore } from '../store/authStore'

function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [formError, setFormError] = useState<string | null>(null)

  const login = useAuthStore((state) => state.login)
  const navigate = useNavigate()
  const location = useLocation()
  const from = (location.state as { from?: string } | null)?.from ?? '/movies'

  const usernameError = username.trim() === '' ? 'Username is required.' : ''
  const passwordError = password === '' ? 'Password is required.' : ''
  const isValid = !usernameError && !passwordError

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!isValid) return
    setSubmitting(true)
    setFormError(null)
    try {
      const result = await loginRequest(username.trim(), password)
      login(result.token, result.username)
      navigate(from, { replace: true })
    } catch (err) {
      setFormError((err as Error).message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section>
      <h1>Log in</h1>
      <p>
        Demo account: username <strong>demo</strong>, password{' '}
        <strong>movies123</strong>
      </p>
      <form onSubmit={handleSubmit} noValidate>
        <FormField
          id="username"
          label="Username"
          value={username}
          onChange={setUsername}
          error={username !== '' ? usernameError : ''}
        />
        <FormField
          id="password"
          label="Password"
          type="password"
          value={password}
          onChange={setPassword}
          error={password !== '' ? passwordError : ''}
        />
        {formError && (
          <p role="alert" className="field-error">
            {formError}
          </p>
        )}
        <button type="submit" disabled={!isValid || submitting}>
          {submitting ? 'Logging in...' : 'Log in'}
        </button>
      </form>
    </section>
  )
}

export default Login