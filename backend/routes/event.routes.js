const router = require('express').Router();
const c = require('../controllers/event.controller');
router.route('/').get(c.list).post(c.create);
router.delete('/:id', c.remove);
module.exports = router;
