import React, { useContext } from 'react'
import { Navigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'

const PrivateRoute = ({ children, roles = [] }) => {
  const { user, loading } = useContext(AuthContext)
  if (loading) return <div className="text-center mt-5">Загрузка...</div>
  if (!user) return <Navigate to="/login" />
  if (roles.length && !roles.includes(user.role)) {
    return <Navigate to="/products" />
  }
  return children
}

export default PrivateRoute