const express = require('express');
const menu = require('../data/menuData');

const router = express.Router();

router.get('/', (_req, res) => {
  res.json(menu);
});

module.exports = router;