import React, { useEffect, useState, useContext } from 'react'
import { Link } from 'react-router-dom'
import api from '../api'
import { AuthContext } from '../context/AuthContext'

function Products() {
  const [products, setProducts] = useState([])
  const { user } = useContext(AuthContext)

  useEffect(() => {
    api.get('/products').then(res => setProducts(res.data))
  }, [])

  const handleDelete = async (id) => {
    if (window.confirm('Удалить товар?')) {
      await api.delete(`/products/${id}`)
      setProducts(products.filter(p => p.id !== id))
    }
  }

  return (
    <div>
      <h2 className="mb-4">Товары</h2>
      {(user?.role === 'seller' || user?.role === 'admin') && (
        <Link to="/products/new" className="btn btn-success mb-3">+ Добавить товар</Link>
      )}
      <div className="row">
        {products.map(p => (
          <div key={p.id} className="col-md-4 mb-3">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">{p.title}</h5>
                <p className="card-text">{p.category}</p>
                <p className="card-text"><strong>{p.price} ₽</strong></p>
                <Link to={`/products/${p.id}`} className="btn btn-primary btn-sm">Подробнее</Link>
                {(user?.role === 'seller' || user?.role === 'admin') && (
                  <Link to={`/products/${p.id}/edit`} className="btn btn-warning btn-sm ms-2">Редактировать</Link>
                )}
                {user?.role === 'admin' && (
                  <button onClick={() => handleDelete(p.id)} className="btn btn-danger btn-sm ms-2">Удалить</button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Products