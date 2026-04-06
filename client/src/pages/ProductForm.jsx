import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import api from '../api'

function ProductForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [form, setForm] = useState({ title: '', category: '', description: '', price: '' })

  useEffect(() => {
    if (id) {
      api.get(`/products/${id}`).then(res => setForm(res.data))
    }
  }, [id])

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (id) {
      await api.put(`/products/${id}`, form)
    } else {
      await api.post('/products', form)
    }
    navigate('/products')
  }

  return (
    <div className="row justify-content-center">
      <div className="col-md-6">
        <h2 className="mb-4">{id ? 'Редактировать товар' : 'Новый товар'}</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Название</label>
            <input name="title" className="form-control" value={form.title} onChange={handleChange} required />
          </div>
          <div className="mb-3">
            <label className="form-label">Категория</label>
            <input name="category" className="form-control" value={form.category} onChange={handleChange} required />
          </div>
          <div className="mb-3">
            <label className="form-label">Описание</label>
            <textarea name="description" className="form-control" rows="3" value={form.description} onChange={handleChange} required />
          </div>
          <div className="mb-3">
            <label className="form-label">Цена</label>
            <input name="price" type="number" step="0.01" className="form-control" value={form.price} onChange={handleChange} required />
          </div>
          <button type="submit" className="btn btn-primary">Сохранить</button>
          <button type="button" className="btn btn-secondary ms-2" onClick={() => navigate('/products')}>Отмена</button>
        </form>
      </div>
    </div>
  )
}

export default ProductForm