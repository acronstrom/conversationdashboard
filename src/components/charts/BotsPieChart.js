import React from "react";
import {
  Paper,
  Typography,
  Box,
  Fade,
  Zoom,
} from "@mui/material";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from "recharts";
import {
  PieChart as PieChartIcon,
} from "@mui/icons-material";

const BotsPieChart = ({ data }) => {
  // Apple-like color palette
  const COLORS = [
    '#007AFF', // Blue
    '#34C759', // Green
    '#FF9500', // Orange
    '#5856D6', // Purple
    '#FF3B30', // Red
    '#5AC8FA', // Light Blue
    '#FF2D92', // Pink
    '#AF52DE', // Purple
  ];

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0];
      return (
        <Paper
          elevation={0}
          sx={{
            p: 2,
            backgroundColor: '#FFFFFF',
            border: '1px solid rgba(0, 0, 0, 0.06)',
            borderRadius: 2,
            boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.1), 0px 2px 4px rgba(0, 0, 0, 0.06)',
          }}
        >
          <Typography variant="subtitle2" fontWeight="600" color="#1D1D1F">
            {data.name}
          </Typography>
          <Typography variant="body2" color="#86868B">
            Conversations: {data.value.toLocaleString()}
          </Typography>
          <Typography variant="body2" color="#86868B">
            Percentage: {((data.value / data.payload.total) * 100).toFixed(1)}%
          </Typography>
        </Paper>
      );
    }
    return null;
  };

  const CustomLegend = ({ payload }) => (
    <Box sx={{ display: 'flex', flexWrap: { xs: 'wrap', md: 'nowrap' }, justifyContent: 'flex-start', gap: 2, mt: 2, overflowX: 'auto', pb: 1 }}>
      {payload.map((entry, index) => (
        <Box
          key={entry.value}
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            p: 1.5,
            borderRadius: 2,
            backgroundColor: '#F2F2F7',
            border: '1px solid rgba(0, 0, 0, 0.06)',
            '&:hover': {
              backgroundColor: '#E5E5EA',
              transform: 'scale(1.02)',
            },
            transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
            minWidth: 120,
            flexShrink: 0,
          }}
        >
          <Box
            sx={{
              width: 12,
              height: 12,
              borderRadius: '50%',
              backgroundColor: COLORS[index % COLORS.length],
            }}
          />
          <Typography variant="body2" fontWeight="500" color="#1D1D1F">
            {entry.value}
          </Typography>
        </Box>
      ))}
    </Box>
  );

  // Calculate total for percentage calculations
  const total = data.reduce((sum, item) => sum + item.numConversations, 0);

  return (
    <Fade in timeout={800}>
      <Paper
        elevation={0}
        sx={{
          p: 3,
          mb: 3,
          backgroundColor: '#FFFFFF',
          borderRadius: 3,
          border: '1px solid rgba(0, 0, 0, 0.06)',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
          <Box sx={{ 
            display: 'flex', 
            alignItems: 'center', 
            p: 1, 
            borderRadius: 2,
            backgroundColor: '#F2F2F7',
            mr: 2 
          }}>
            <PieChartIcon sx={{ fontSize: 20, color: 'primary.main' }} />
          </Box>
          <Typography variant="h6" fontWeight="600" color="#1D1D1F">
            Bot Conversation Breakdown
          </Typography>
        </Box>

        <Zoom in timeout={1000}>
          <ResponsiveContainer width="100%" height={400}>
            <PieChart>
              <Pie
                data={data}
                dataKey="numConversations"
                nameKey="botName"
                cx="50%"
                cy="50%"
                outerRadius={120}
                innerRadius={60}
                fill="#5C2DB5"
                label={({ botName, numConversations }) => 
                  `${botName}: ${numConversations}`
                }
                labelLine={false}
                animationDuration={2000}
                animationEasing="ease-out"
              >
                {data.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={COLORS[index % COLORS.length]}
                    stroke="#FFFFFF"
                    strokeWidth={2}
                  />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </Zoom>

        <Box sx={{ width: '100%', mt: 2 }}>
          <CustomLegend payload={data.map((d, i) => ({ value: d.botName, color: COLORS[i % COLORS.length] }))} />
        </Box>

        {data.length === 0 && (
          <Box sx={{ textAlign: 'center', py: 4 }}>
            <Typography variant="body1" color="#86868B">
              No bot data available for the selected customers
            </Typography>
          </Box>
        )}
      </Paper>
    </Fade>
  );
};

export default BotsPieChart; 