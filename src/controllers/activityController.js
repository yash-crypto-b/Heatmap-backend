import Activity from '../models/Activity.js';
import generateHeatmap from '../services/heatmapService.js';

export const addActivity =
  async (
    req,
    res
  ) => {

    try {

      const userId =
        req.user._id;

      const today =
        new Date()
          .toISOString()
          .split('T')[0];

      let activity =
        await Activity.findOne({
          userId,
          date: today
        });

      if (activity) {

        activity.count++;

        await activity.save();

      } else {

        activity =
          await Activity.create({
            userId,
            date: today,
            count: 1
          });

      }

      res.json(activity);

    } catch (error) {

      res.status(500).json({
        success: false,
        message:
          error.message
      });

    }

  };

export const getHeatmap =
  async (
    req,
    res
  ) => {

    try {

      const activities =
        await Activity.find({
          userId:
            req.user._id
        });

      const heatmap =
        generateHeatmap(
          activities
        );

      res.json(
        heatmap
      );

    } catch (error) {

      res.status(500).json({
        success: false,
        message:
          error.message
      });

    }

  };