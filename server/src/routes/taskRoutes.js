const express = require('express');
const router = express.Router();

const {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
  getTaskStats,
} = require('../controllers/taskController');
const { protect } = require('../middleware/authMiddleware');
const { validate } = require('../middleware/validationMiddleware');
const {
  createTaskValidator,
  updateTaskValidator,
} = require('../validators/taskValidators');

// All task routes require authentication
router.use(protect);

// IMPORTANT: /stats must be declared before /:id to avoid being treated as an id
router.get('/stats', getTaskStats);

router.route('/')
  .post(createTaskValidator, validate, createTask)
  .get(getTasks);

router.route('/:id')
  .get(getTaskById)
  .put(updateTaskValidator, validate, updateTask)
  .delete(deleteTask);

module.exports = router;
