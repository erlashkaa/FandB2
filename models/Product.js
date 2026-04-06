const { nanoid } = require('nanoid');

let products = [];

const findAll = () => products;

const findById = (id) => products.find(p => p.id === id);

const create = ({ title, category, description, price }) => {
  const newProduct = {
    id: nanoid(),
    title,
    category,
    description,
    price: Number(price)
  };
  products.push(newProduct);
  return newProduct;
};

const updateById = (id, data) => {
  const index = products.findIndex(p => p.id === id);
  if (index === -1) return null;
  products[index] = { ...products[index], ...data };
  return products[index];
};

const deleteById = (id) => {
  const index = products.findIndex(p => p.id === id);
  if (index === -1) return false;
  products.splice(index, 1);
  return true;
};

module.exports = {
  findAll,
  findById,
  create,
  updateById,
  deleteById
};