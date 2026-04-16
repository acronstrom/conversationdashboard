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
  ComposedChart,
  Line,
  Bar,
  Legend,
} from "recharts";
import {
  TrendingUp as TrendIcon,
} from "@mui/icons-material";

const MonthlyTrendDualAxisChart = ({ data, sx }) => {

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
            No monthly trend data available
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
              {entry.name}: {entry.value.toLocaleString()}
              {entry.name === 'Conversations' ? ' conversations' : 
               entry.name === 'Unique Bots' ? ' bots' : ' solutions'}
            </Typography>
          ))}
        </Paper>
      );
    }
    return null;
  };

  const CustomLegend = (props) => {
    const { payload } = props;
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', gap: 3, mt: 2 }}>
        {payload.map((entry, index) => (
          <Box key={index} sx={{ display: 'flex', alignItems: 'center' }}>
            <Box
              sx={{
                width: 12,
                height: 12,
                backgroundColor: entry.color,
                borderRadius: entry.type === 'line' ? '50%' : 1,
                mr: 1,
              }}
            />
            <Typography variant="body2" color="#86868B" fontWeight="500">
              {entry.value}
            </Typography>
          </Box>
        ))}
      </Box>
    );
  };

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
          ...sx,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
          <TrendIcon sx={{ color: '#34C759', mr: 2, fontSize: 28 }} />
          <Typography variant="h5" fontWeight="700" color="#1D1D1F">
            Monthly Trends Overview
          </Typography>
        </Box>

        <Box sx={{ width: '100%', height: 450 }}>
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart
              data={data}
              margin={{
                top: 20,
                right: 30,
                left: 20,
                bottom: 80,
              }}
            >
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
              
              {/* Left Y-axis for Conversations */}
              <YAxis
                yAxisId="left"
                axisLine={false}
                tickLine={false}
                tick={{ 
                  fontSize: 12, 
                  fill: '#86868B',
                  fontWeight: 500 
                }}
                tickFormatter={(value) => value.toLocaleString()}
                label={{ 
                  value: 'Conversations', 
                  angle: -90, 
                  position: 'insideLeft',
                  style: { textAnchor: 'middle', fontSize: '12px', fill: '#86868B' }
                }}
              />
              
              {/* Right Y-axis for Bots/Solutions */}
              <YAxis
                yAxisId="right"
                orientation="right"
                axisLine={false}
                tickLine={false}
                tick={{ 
                  fontSize: 12, 
                  fill: '#86868B',
                  fontWeight: 500 
                }}
                tickFormatter={(value) => Math.round(value)}
                domain={[0, 'dataMax + 1']}
                label={{ 
                  value: 'Count', 
                  angle: 90, 
                  position: 'insideRight',
                  style: { textAnchor: 'middle', fontSize: '12px', fill: '#86868B' }
                }}
              />
              
              <Tooltip content={<CustomTooltip />} />
              <Legend content={<CustomLegend />} />
              
              {/* Bars for Bots and Solutions on right axis */}
              <Bar 
                yAxisId="right"
                dataKey="totalBots" 
                fill="#FF9500"
                name="Unique Bots"
                radius={[2, 2, 0, 0]}
                opacity={0.9}
                minPointSize={3}
              />
              <Bar 
                yAxisId="right"
                dataKey="totalSolutions" 
                fill="#5856D6"
                name="Active Solutions"
                radius={[2, 2, 0, 0]}
                opacity={0.9}
                minPointSize={3}
              />
              
              {/* Line for Conversations on left axis */}
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="totalConversations"
                stroke="#34C759"
                strokeWidth={3}
                dot={{ fill: '#34C759', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: '#34C759', strokeWidth: 2 }}
                name="Conversations"
                connectNulls={false}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </Box>
      </Paper>
    </Fade>
  );
};

export default MonthlyTrendDualAxisChart;
