const express = require('express');
const router = express.Router();
const test_controller = require('../controller/test.controller');

router.post('/', test_controller.createtest);
router.get('/', test_controller.getAlltests);
router.get('/:id', test_controller.gettestById);
router.put('/:id', test_controller.updatetest);
router.delete('/:id', test_controller.deletetest);

module.exports = router;
