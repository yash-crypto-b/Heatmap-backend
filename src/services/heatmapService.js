const generateHeatmap =
  (activities) => {

    const map = {};

    activities.forEach(
      (activity) => {
        map[
          activity.date
        ] =
          activity.count;
      }
    );

    const result = [];

    for (
      let i = 364;
      i >= 0;
      i--
    ) {

      const d =
        new Date();

      d.setDate(
        d.getDate() - i
      );

      const date =
        d.toISOString()
          .split('T')[0];

      result.push({
        date,
        count:
          map[date] || 0
      });

    }

    return result;
  };

export default generateHeatmap;