import express from 'express';

import protect from '../middleware/authMiddleware.js';

import {
  addActivity,
  getHeatmap
} from '../controllers/activityController.js';

const router =
  express.Router();

router.post(
  '/add',
  protect,
  addActivity
);

router.get(
  '/heatmap',
  protect,
  getHeatmap
);

export default router;