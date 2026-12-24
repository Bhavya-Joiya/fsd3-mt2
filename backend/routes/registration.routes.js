const router = require('express').Router();
const c = require('../controllers/registration.controller');
router.route('/').get(c.list).post(c.create);
module.exports = router;
