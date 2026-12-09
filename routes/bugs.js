const express = require('express');
const router = express.Router();
const bugController = require('../controllers/bugController');
const { isAuthenticated } = require('../middleware/auth');
const { bugValidators, handleValidationErrors } =
  require('../middleware/validators');
 
// Todas las rutas de este router, protegidas
router.use(isAuthenticated);
 
router.get('/new', bugController.showNewBug);
router.post('/new',
  bugValidators,
  handleValidationErrors('bugs/newBug'),
  bugController.createBug);

router.get('/mine', bugController.listMine);

 
module.exports = router;
