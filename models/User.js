const users = [];

const findUserByEmail = (email) => users.find(user => user.email === email);
const findUserById = (id) => users.find(user => user.id === id);

const createUser = ({ email, firstName, lastName, passwordHash, role = 'user' }) => {
  const newUser = {
    id: String(users.length + 1),
    email,
    firstName,
    lastName,
    passwordHash,
    role,
  };
  users.push(newUser);
  return newUser;
};

const getAllUsers = () => users.map(({ passwordHash, ...rest }) => rest);

const updateUser = (id, data) => {
  const index = users.findIndex(u => u.id === id);
  if (index === -1) return null;
  users[index] = { ...users[index], ...data };
  const { passwordHash, ...userWithoutHash } = users[index];
  return userWithoutHash;
};

const deleteUser = (id) => {
  const index = users.findIndex(u => u.id === id);
  if (index === -1) return false;
  users.splice(index, 1);
  return true;
};

module.exports = {
  users,
  findUserByEmail,
  findUserById,
  createUser,
  getAllUsers,
  updateUser,
  deleteUser
};