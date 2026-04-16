import React from "react";
import {
  Grid,
  Paper,
  Typography,
  Box,
  Chip,
  Fade,
  Zoom,
} from "@mui/material";
import { EmojiEvents as TrophyIcon, SmartToy as BotIcon, Business as SolutionIcon } from "@mui/icons-material";

function getTopSolutions(dataMap, topN = 5) {
  return Array.from(dataMap.entries())
    .map(([solutionName, results]) => ({
      name: solutionName,
      count: results.sumData,
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, topN);
}

// For each bot, find the solution where it had the most conversations
function getTopBotsWithSolution(dataMap, topN = 5) {
  const botStats = {};
  Array.from(dataMap.entries()).forEach(([solutionName, { data }]) => {
    Object.entries(data).forEach(([botName, numConversations]) => {
      if (!botStats[botName]) {
        botStats[botName] = { total: 0, topSolution: solutionName, topCount: numConversations };
      }
      botStats[botName].total += numConversations;
      if (numConversations > botStats[botName].topCount) {
        botStats[botName].topSolution = solutionName;
        botStats[botName].topCount = numConversations;
      }
    });
  });
  return Object.entries(botStats)
    .map(([name, { total, topSolution }]) => ({ name, total, topSolution }))
    .sort((a, b) => b.total - a.total)
    .slice(0, topN);
}

const TopPerformers = ({ dataMap }) => {
  const topSolutions = getTopSolutions(dataMap);
  const topBots = getTopBotsWithSolution(dataMap);

  return (
    <Fade in timeout={600}>
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} md={8} sx={{ display: 'flex', flexGrow: 1 }}>
          <Paper elevation={0} sx={{ p: 3, borderRadius: 3, border: '1px solid rgba(0,0,0,0.06)', backgroundColor: '#FFFFFF', height: '100%', width: '100%' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <Box sx={{ p: 1.5, borderRadius: 2, backgroundColor: '#F2F2F7', mr: 2, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <SolutionIcon sx={{ fontSize: 20, color: 'primary.main' }} />
              </Box>
              <Typography variant="h6" fontWeight="600" color="#1D1D1F">
                Top 5 Solutions
              </Typography>
            </Box>
            {topSolutions.length === 0 ? (
              <Typography variant="body2" color="#86868B">No data available</Typography>
            ) : (
              topSolutions.map((item, idx) => (
                <Zoom in timeout={800 + idx * 100} key={item.name}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, pl: 1 }}>
                    <TrophyIcon sx={{ color: idx === 0 ? '#FFD700' : '#C0C0C0', fontSize: 20, mr: 1 }} />
                    <Typography variant="body1" fontWeight={idx === 0 ? 700 : 500} color="#1D1D1F" sx={{ flex: 1 }}>
                      {item.name}
                    </Typography>
                    <Chip label={item.count.toLocaleString()} color="primary" sx={{ fontWeight: 500, backgroundColor: 'primary.main', color: 'white', borderRadius: 2, ml: 1 }} />
                  </Box>
                </Zoom>
              ))
            )}
          </Paper>
        </Grid>
        <Grid item xs={12} md={4} sx={{ display: 'flex' }}>
          <Paper elevation={0} sx={{ p: 3, borderRadius: 3, border: '1px solid rgba(0,0,0,0.06)', backgroundColor: '#FFFFFF', height: '100%', width: '100%' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <Box sx={{ p: 1.5, borderRadius: 2, backgroundColor: '#F2F2F7', mr: 2, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <BotIcon sx={{ fontSize: 20, color: 'primary.main' }} />
              </Box>
              <Typography variant="h6" fontWeight="600" color="#1D1D1F">
                Top 5 Bots
              </Typography>
            </Box>
            {topBots.length === 0 ? (
              <Typography variant="body2" color="#86868B">No data available</Typography>
            ) : (
              topBots.map((item, idx) => (
                <Zoom in timeout={800 + idx * 100} key={item.name}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, pl: 1 }}>
                    <TrophyIcon sx={{ color: idx === 0 ? '#FFD700' : '#C0C0C0', fontSize: 20, mr: 1 }} />
                    <Typography variant="body1" fontWeight={idx === 0 ? 700 : 500} color="#1D1D1F" sx={{ flex: 1 }}>
                      <span style={{ color: '#86868B', fontWeight: 500, marginRight: 8 }}>{item.topSolution}</span>
                      {item.name}
                    </Typography>
                    <Chip label={item.total.toLocaleString()} color="primary" sx={{ fontWeight: 500, backgroundColor: 'primary.main', color: 'white', borderRadius: 2, ml: 1 }} />
                  </Box>
                </Zoom>
              ))
            )}
          </Paper>
        </Grid>
      </Grid>
    </Fade>
  );
};

export default TopPerformers; 