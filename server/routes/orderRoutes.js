const express = require('express');
const { v4: uuidv4 } = require('uuid');
const {
  getOrders,
  addOrder,
  findOrderById,
  persistOrders,
  removeOrderById
} = require('../data/orderStore');

const router = express.Router();

const validStatuses = ['Order Received', 'Preparing', 'Out for Delivery', 'Delivered'];

const validateOrderPayload = (items, customer) => {
  if (!Array.isArray(items) || items.length === 0) {
    return 'Cart is empty';
  }

  if (!customer || !customer.name || !customer.address || !customer.phone) {
    return 'Invalid customer details';
  }

  return null;
};

router.post('/', (req, res) => {
  const { items, customer } = req.body;
  const payloadError = validateOrderPayload(items, customer);

  if (payloadError) {
    return res.status(400).json({ message: payloadError });
  }

  const newOrder = {
    id: uuidv4(),
    items,
    customer,
    status: 'Order Received',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  addOrder(newOrder);

  setTimeout(() => {
    const order = findOrderById(newOrder.id);

    if (!order) {
      return;
    }

    newOrder.status = 'Preparing';
    newOrder.updatedAt = new Date().toISOString();
    persistOrders();
  }, 10000);

  setTimeout(() => {
    const order = findOrderById(newOrder.id);

    if (!order) {
      return;
    }

    newOrder.status = 'Out for Delivery';
    newOrder.updatedAt = new Date().toISOString();
    persistOrders();
  }, 20000);

  setTimeout(() => {
    const order = findOrderById(newOrder.id);

    if (!order) {
      return;
    }

    newOrder.status = 'Delivered';
    newOrder.updatedAt = new Date().toISOString();
    persistOrders();
  }, 30000);

  return res.status(201).json(newOrder);
});

router.get('/', (_req, res) => {
  return res.json(getOrders());
});

router.get('/:id', (req, res) => {
  const order = findOrderById(req.params.id);

  if (!order) {
    return res.status(404).json({ message: 'Order not found' });
  }

  return res.json(order);
});

router.patch('/:id/status', (req, res) => {
  const { status } = req.body;
  const order = findOrderById(req.params.id);

  if (!order) {
    return res.status(404).json({ message: 'Order not found' });
  }

  if (!validStatuses.includes(status)) {
    return res.status(400).json({ message: 'Invalid status value' });
  }

  order.status = status;
  order.updatedAt = new Date().toISOString();
  persistOrders();
  return res.json(order);
});

router.put('/:id', (req, res) => {
  const order = findOrderById(req.params.id);

  if (!order) {
    return res.status(404).json({ message: 'Order not found' });
  }

  const { items, customer } = req.body;

  if (items) {
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: 'Cart is empty' });
    }
    order.items = items;
  }

  if (customer) {
    if (!customer.name || !customer.address || !customer.phone) {
      return res.status(400).json({ message: 'Invalid customer details' });
    }
    order.customer = customer;
  }

  order.updatedAt = new Date().toISOString();
  persistOrders();
  return res.json(order);
});

router.delete('/:id', (req, res) => {
  const removed = removeOrderById(req.params.id);

  if (!removed) {
    return res.status(404).json({ message: 'Order not found' });
  }

  return res.status(204).send();
});

module.exports = router;