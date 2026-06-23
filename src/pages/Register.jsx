import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useStore } from '../store/useStore'

const emptyForm = {
  name: '',
  username: '',
  email: '',
  mobile: '',
}

const validateForm = (form) => {
  const errors = {}
  const namePattern = /^[A-Za-z ]{2,}$/
  const usernamePattern = /^[A-Za-z0-9_]{3,}$/
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  const phonePattern = /^\d{10}$/

  if (!namePattern.test(form.name.trim())) {
    errors.name = 'Use at least 2 alphabetic characters.'
  }
  if (!usernamePattern.test(form.username.trim())) {
    errors.username = 'Use 3+ letters, numbers, or underscores. No spaces.'
  }
  if (!emailPattern.test(form.email.trim())) {
    errors.email = 'Enter a valid email address.'
  }
  if (!phonePattern.test(form.mobile.trim())) {
    errors.mobile = 'Mobile number must be exactly 10 digits.'
  }

  return errors
}

function Register() {
  const savedUser = useStore((state) => state.user)
  const setUser = useStore((state) => state.setUser)
  const [form, setForm] = useState(savedUser || emptyForm)
  const [errors, setErrors] = useState({})
  const navigate = useNavigate()

  const handleChange = (field) => (event) => {
    const value = field === 'mobile' ? event.target.value.replace(/\D/g, '') : event.target.value
    setForm((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: '' }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validateForm(form)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length === 0) {
      setUser({
        name: form.name.trim(),
        username: form.username.trim(),
        email: form.email.trim(),
        mobile: form.mobile.trim(),
      })
      navigate('/categories')
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-visual" aria-label="Super App">
        <img
          src="https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?auto=format&fit=crop&w=1400&q=80"
          alt=""
        />
        <div className="auth-visual__copy">
          <p className="brand">Super app</p>
          <h1>One dashboard for your day.</h1>
        </div>
      </section>

      <section className="auth-panel">
        <div className="form-header">
          <p className="brand">Super app</p>
          <h2>Create your account</h2>
          <p>Register once, pick your interests, and enter the dashboard.</p>
        </div>

        <form className="stacked-form" onSubmit={handleSubmit} noValidate>
          <label>
            <span>Name</span>
            <input
              type="text"
              value={form.name}
              onChange={handleChange('name')}
              aria-invalid={Boolean(errors.name)}
              placeholder="Mark Anthony"
            />
            {errors.name && <small>{errors.name}</small>}
          </label>

          <label>
            <span>Username</span>
            <input
              type="text"
              value={form.username}
              onChange={handleChange('username')}
              aria-invalid={Boolean(errors.username)}
              placeholder="mark_1304"
            />
            {errors.username && <small>{errors.username}</small>}
          </label>

          <label>
            <span>Email</span>
            <input
              type="email"
              value={form.email}
              onChange={handleChange('email')}
              aria-invalid={Boolean(errors.email)}
              placeholder="mark@example.com"
            />
            {errors.email && <small>{errors.email}</small>}
          </label>

          <label>
            <span>Mobile</span>
            <input
              type="tel"
              value={form.mobile}
              onChange={handleChange('mobile')}
              aria-invalid={Boolean(errors.mobile)}
              maxLength="10"
              placeholder="9876543210"
            />
            {errors.mobile && <small>{errors.mobile}</small>}
          </label>

          <button type="submit" className="primary-action form-submit">
            Continue
            <ArrowRight size={18} />
          </button>
        </form>
      </section>
    </main>
  )
}

export default Register
