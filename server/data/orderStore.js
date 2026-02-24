const fs = require('fs');
const path = require('path');

const ordersFilePath = path.join(__dirname, 'orders.json');

const loadOrders = () => {
	if (!fs.existsSync(ordersFilePath)) {
		return [];
	}

	try {
		const fileData = fs.readFileSync(ordersFilePath, 'utf8');
		const parsed = JSON.parse(fileData || '[]');
		return Array.isArray(parsed) ? parsed : [];
	} catch (_error) {
		return [];
	}
};

const saveOrders = (orders) => {
	fs.writeFileSync(ordersFilePath, JSON.stringify(orders, null, 2), 'utf8');
};

let orders = loadOrders();

const getOrders = () => orders;

const addOrder = (order) => {
	orders.push(order);
	saveOrders(orders);
};

const findOrderById = (id) => orders.find((entry) => entry.id === id);

const persistOrders = () => {
	saveOrders(orders);
};

const removeOrderById = (id) => {
	const index = orders.findIndex((entry) => entry.id === id);

	if (index === -1) {
		return false;
	}

	orders.splice(index, 1);
	saveOrders(orders);
	return true;
};

const clearOrders = () => {
	orders = [];
	saveOrders(orders);
};

module.exports = {
	getOrders,
	addOrder,
	findOrderById,
	persistOrders,
	removeOrderById,
	clearOrders
};