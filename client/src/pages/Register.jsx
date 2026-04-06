import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api'

function Register() {
  const [form, setForm] = useState({ email: '', firstName: '', lastName: '', password: '' })
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await api.post('/auth/register', form)
      navigate('/login')
    } catch (err) {
      setError(err.response?.data?.error || 'Ошибка регистрации')
    }
  }

  return (
    <div className="row justify-content-center">
      <div className="col-md-4">
        <h2 className="mb-4">Регистрация</h2>
        {error && <div className="alert alert-danger">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input name="email" type="email" className="form-control" value={form.email} onChange={handleChange} required />
          </div>
          <div className="mb-3">
            <label className="form-label">Имя</label>
            <input name="firstName" className="form-control" value={form.firstName} onChange={handleChange} required />
          </div>
          <div className="mb-3">
            <label className="form-label">Фамилия</label>
            <input name="lastName" className="form-control" value={form.lastName} onChange={handleChange} required />
          </div>
          <div className="mb-3">
            <label className="form-label">Пароль</label>
            <input name="password" type="password" className="form-control" value={form.password} onChange={handleChange} required />
          </div>
          <button type="submit" className="btn btn-success w-100">Зарегистрироваться</button>
        </form>
      </div>
    </div>
  )
}

export default Register