import React, { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'

function Navbar() {
  const { user, logout } = useContext(AuthContext)
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <nav className="navbar navbar-expand navbar-dark bg-dark">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">Мой Магазин</Link>
        <div className="navbar-nav">
          <Link className="nav-link" to="/products">Товары</Link>
          {user?.role === 'admin' && <Link className="nav-link" to="/users">Пользователи</Link>}
          {user ? (
            <>
              <span className="nav-link text-light">Привет, {user.firstName} ({user.role})</span>
              <button className="btn btn-outline-light btn-sm" onClick={handleLogout}>Выйти</button>
            </>
          ) : (
            <>
              <Link className="nav-link" to="/login">Вход</Link>
              <Link className="nav-link" to="/register">Регистрация</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar