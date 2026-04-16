import React from "react";
import {
  Paper,
  Typography,
  Box,
  Fade,
} from "@mui/material";
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
  LabelList,
} from "recharts";
import {
  CalendarToday as CalendarIcon,
} from "@mui/icons-material";

const MonthlyTrendChart = ({ data, sx }) => {

  if (!data || data.length === 0) {
    return (
      <Fade in timeout={800}>
        <Paper
          elevation={0}
          sx={{
            p: 4,
            mb: 3,
            backgroundColor: '#FFFFFF',
            borderRadius: 3,
            border: '1px solid rgba(0, 0, 0, 0.06)',
            textAlign: 'center',
            ...sx,
          }}
        >
          <Typography variant="body1" color="#86868B">
            No monthly data available
          </Typography>
        </Paper>
      </Fade>
    );
  }

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <Paper
          elevation={8}
          sx={{
            p: 2,
            backgroundColor: 'rgba(255, 255, 255, 0.98)',
            borderRadius: 2,
            border: '1px solid rgba(0, 0, 0, 0.06)',
            backdropFilter: 'blur(10px)',
          }}
        >
          <Typography variant="subtitle2" fontWeight="600" color="#1D1D1F">
            {label}
          </Typography>
          {payload.map((entry, index) => (
            <Typography
              key={index}
              variant="body2"
              sx={{ color: entry.color, mt: 0.5 }}
            >
              {entry.name}: {entry.value.toLocaleString()} conversations
            </Typography>
          ))}
        </Paper>
      );
    }
    return null;
  };

  const CustomLabel = (props) => {
    const { x, y, value } = props;
    return (
      <g>
        <text
          x={x}
          y={y - 10}
          fill="#34C759"
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize="12"
          fontWeight="600"
        >
          {value.toLocaleString()}
        </text>
      </g>
    );
  };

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
          ...sx,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
          <Box sx={{ 
            display: 'flex', 
            alignItems: 'center', 
            p: 1, 
            borderRadius: 2,
            backgroundColor: '#E8F5E8',
            mr: 2 
          }}>
            <CalendarIcon sx={{ fontSize: 20, color: '#34C759' }} />
          </Box>
          <Typography variant="h6" fontWeight="600" color="#1D1D1F">
            Monthly Conversation Trends
          </Typography>
        </Box>

        <Box sx={{ width: '100%', height: 400 }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={data}
              margin={{
                top: 20,
                right: 30,
                left: 20,
                bottom: 20,
              }}
            >
              <defs>
                <linearGradient id="monthlyConversationGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#34C759" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#34C759" stopOpacity={0.05}/>
                </linearGradient>
              </defs>
              <CartesianGrid 
                strokeDasharray="3 3" 
                stroke="rgba(0, 0, 0, 0.1)"
                horizontal={true}
                vertical={false}
              />
              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{ 
                  fontSize: 12, 
                  fill: '#86868B',
                  fontWeight: 500 
                }}
                interval={0}
                angle={-45}
                textAnchor="end"
                height={80}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ 
                  fontSize: 12, 
                  fill: '#86868B',
                  fontWeight: 500 
                }}
                tickFormatter={(value) => value.toLocaleString()}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="totalConversations"
                stroke="#34C759"
                strokeWidth={3}
                fill="url(#monthlyConversationGradient)"
                dot={{
                  fill: "#34C759",
                  strokeWidth: 2,
                  stroke: "#FFFFFF",
                  r: 6,
                }}
                activeDot={{
                  r: 8,
                  stroke: "#34C759",
                  strokeWidth: 2,
                  fill: "#FFFFFF",
                }}
                name="Total Conversations"
              >
                <LabelList 
                  dataKey="totalConversations" 
                  content={CustomLabel}
                  position="top"
                />
              </Area>
            </AreaChart>
          </ResponsiveContainer>
        </Box>

        {/* Summary Statistics */}
        <Box sx={{ 
          display: 'flex', 
          justifyContent: 'space-around', 
          mt: 3, 
          pt: 3, 
          borderTop: '1px solid rgba(0, 0, 0, 0.06)' 
        }}>
          <Box sx={{ textAlign: 'center' }}>
            <Typography variant="h6" fontWeight="600" color="#1D1D1F">
              {data.length}
            </Typography>
            <Typography variant="body2" color="#86868B">
              Months
            </Typography>
          </Box>
          <Box sx={{ textAlign: 'center' }}>
            <Typography variant="h6" fontWeight="600" color="#1D1D1F">
              {Math.max(...data.map(d => d.totalConversations)).toLocaleString()}
            </Typography>
            <Typography variant="body2" color="#86868B">
              Peak Month
            </Typography>
          </Box>
          <Box sx={{ textAlign: 'center' }}>
            <Typography variant="h6" fontWeight="600" color="#1D1D1F">
              {data.length > 1 ? 
                `${((data[data.length - 1].totalConversations - data[0].totalConversations) / data[0].totalConversations * 100).toFixed(1)}%` 
                : 'N/A'
              }
            </Typography>
            <Typography variant="body2" color="#86868B">
              Growth Rate
            </Typography>
          </Box>
        </Box>
      </Paper>
    </Fade>
  );
};

export default MonthlyTrendChart;
