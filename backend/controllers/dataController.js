const apiService = require("../services/apiService");

class DataController {
  async getUsageData(req, res) {
    try {
      const { startValue, endValue } = req.query;

      if (!startValue || !endValue) {
        return res.status(400).json({
          error: "Missing required parameters: startValue and endValue",
        });
      }

      const data = await apiService.fetchUsageData(startValue, endValue);
      res.json(data);
    } catch (error) {
      console.error("Data Controller Error:", error.message);
      res.status(500).json({
        error: "Failed to fetch usage data",
        message: error.message,
      });
    }
  }

  async getQuarterlyData(req, res) {
    try {
      const { startValue, endValue, excludedSolutions } = req.query;

      if (!startValue || !endValue) {
        return res.status(400).json({
          error: "Missing required parameters: startValue and endValue",
        });
      }

      // Parse excluded solutions if provided
      const excluded = excludedSolutions ? 
        (Array.isArray(excludedSolutions) ? excludedSolutions : excludedSolutions.split(',').map(s => s.trim())) : 
        [];

      const quarterlyData = await apiService.fetchQuarterlyData(startValue, endValue, excluded);
      res.json(quarterlyData);
    } catch (error) {
      console.error("Quarterly Data Controller Error:", error.message);
      res.status(500).json({
        error: "Failed to fetch quarterly data",
        message: error.message,
      });
    }
  }

  async getMonthlyData(req, res) {
    try {
      const { startValue, endValue, excludedSolutions } = req.query;

      if (!startValue || !endValue) {
        return res.status(400).json({
          error: "Missing required parameters: startValue and endValue",
        });
      }

      // Parse excluded solutions if provided
      const excluded = excludedSolutions ? 
        (Array.isArray(excludedSolutions) ? excludedSolutions : excludedSolutions.split(',').map(s => s.trim())) : 
        [];

      const monthlyData = await apiService.fetchMonthlyData(startValue, endValue, excluded);
      res.json(monthlyData);
    } catch (error) {
      console.error("Monthly Data Controller Error:", error.message);
      res.status(500).json({
        error: "Failed to fetch monthly data",
        message: error.message,
      });
    }
  }
}

module.exports = new DataController(); 