import React, { useEffect, useState } from 'react'
import api from '../api'

function Users() {
  const [users, setUsers] = useState([])
  const [editingId, setEditingId] = useState(null)
  const [formData, setFormData] = useState({})

  useEffect(() => {
    api.get('/users').then(res => setUsers(res.data))
  }, [])

  const handleEdit = (user) => {
    setEditingId(user.id)
    setFormData({ firstName: user.firstName, lastName: user.lastName, email: user.email, role: user.role })
  }

  const handleUpdate = async (id) => {
    await api.put(`/users/${id}`, formData)
    setEditingId(null)
    const res = await api.get('/users')
    setUsers(res.data)
  }

  const handleDelete = async (id) => {
    if (window.confirm('Удалить/заблокировать пользователя?')) {
      await api.delete(`/users/${id}`)
      setUsers(users.filter(u => u.id !== id))
    }
  }

  return (
    <div>
      <h2 className="mb-4">Управление пользователями</h2>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>ID</th><th>Email</th><th>Имя</th><th>Фамилия</th><th>Роль</th><th>Действия</th>
          </tr>
        </thead>
        <tbody>
          {users.map(u => (
            <tr key={u.id}>
              {editingId === u.id ? (
                <>
                  <td>{u.id}</td>
                  <td><input className="form-control form-control-sm" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} /></td>
                  <td><input className="form-control form-control-sm" value={formData.firstName} onChange={e => setFormData({...formData, firstName: e.target.value})} /></td>
                  <td><input className="form-control form-control-sm" value={formData.lastName} onChange={e => setFormData({...formData, lastName: e.target.value})} /></td>
                  <td>
                    <select className="form-select form-select-sm" value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})}>
                      <option value="user">user</option>
                      <option value="seller">seller</option>
                      <option value="admin">admin</option>
                    </select>
                  </td>
                  <td>
                    <button className="btn btn-sm btn-success me-1" onClick={() => handleUpdate(u.id)}>Сохранить</button>
                    <button className="btn btn-sm btn-secondary" onClick={() => setEditingId(null)}>Отмена</button>
                  </td>
                </>
              ) : (
                <>
                  <td>{u.id}</td>
                  <td>{u.email}</td>
                  <td>{u.firstName}</td>
                  <td>{u.lastName}</td>
                  <td>{u.role}</td>
                  <td>
                    <button className="btn btn-sm btn-warning me-1" onClick={() => handleEdit(u)}>Редактировать</button>
                    <button className="btn btn-sm btn-danger" onClick={() => handleDelete(u.id)}>Удалить</button>
                  </td>
                </>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Users