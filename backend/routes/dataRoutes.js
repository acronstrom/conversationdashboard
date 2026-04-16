const express = require("express");
const dataController = require("../controllers/dataController");

const router = express.Router();

router.get("/data", dataController.getUsageData);
router.get("/quarterly", dataController.getQuarterlyData);
router.get("/monthly", dataController.getMonthlyData);
router.get("/debug", (req, res) => {
  res.json({
    message: "Debug endpoint active - code changes are loaded",
    timestamp: new Date().toISOString()
  });
});

module.exports = router; 