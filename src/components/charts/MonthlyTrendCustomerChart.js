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
  LineChart,
  Line,
  Legend,
  LabelList,
} from "recharts";
import {
  CalendarToday as CalendarIcon,
} from "@mui/icons-material";

const MonthlyTrendCustomerChart = ({ monthlyData, selectedCustomers, sx }) => {

  // Apple-like color palette for different bots
  const COLORS = [
    '#007AFF', // Blue
    '#34C759', // Green  
    '#FF9500', // Orange
    '#5856D6', // Purple
    '#FF3B30', // Red
    '#5AC8FA', // Light Blue
    '#FF2D92', // Pink
    '#AF52DE', // Purple variant
    '#32D74B', // Green variant
    '#64D2FF', // Light Blue variant
  ];

  // Process monthly data to get bot breakdowns by month
  const processMonthlyBotData = () => {
    if (!monthlyData || monthlyData.length === 0) return { processedData: [], allBots: [] };

    // First, collect all unique bots across all months and customers
    const allBotsSet = new Set();
    
    monthlyData.forEach(monthItem => {
      const { rawData } = monthItem;
      if (rawData && rawData.length > 0) {
        rawData.forEach(item => {
          const customerName = item?.masterdata_solution?.name;
          const includeCustomer = selectedCustomers.length > 0 ? 
            selectedCustomers.includes(customerName) : true;
          
          if (includeCustomer && item?.botstudio?.results) {
            item.botstudio.results.forEach(result => {
              if (result.num_conversations > 0) {
                allBotsSet.add(result.name);
              }
            });
          }
        });
      }
    });

    const allBots = Array.from(allBotsSet).sort();

    // Process each month to get bot conversations
    const processedData = monthlyData.map(monthItem => {
      const { month, rawData } = monthItem;
      const monthData = { month };
      
      // Initialize all bots with 0
      allBots.forEach(bot => {
        monthData[bot] = 0;
      });

      if (rawData && rawData.length > 0) {
        rawData.forEach(item => {
          const customerName = item?.masterdata_solution?.name;
          const includeCustomer = selectedCustomers.length > 0 ? 
            selectedCustomers.includes(customerName) : true;
          
          if (includeCustomer && item?.botstudio?.results) {
            item.botstudio.results.forEach(result => {
              if (result.num_conversations > 0) {
                monthData[result.name] = (monthData[result.name] || 0) + result.num_conversations;
              }
            });
          }
        });
      }

      // Calculate total across all bots for this month
      monthData['Total All Bots'] = allBots.reduce((sum, bot) => sum + (monthData[bot] || 0), 0);

      return monthData;
    });

    return { processedData, allBots };
  };

  const { processedData, allBots } = processMonthlyBotData();

  // Custom label component for showing counts in red
  const CustomLabel = (props) => {
    const { x, y, value, index } = props;
    
    // Only show label if value > 0 to avoid clutter
    if (!value || value === 0) return null;
    
    // Special positioning for the "Total All Bots" line (index -1)
    let yOffset, fontSize, fontWeight, fill;
    
    if (index === -1) {
      // Total line - position higher and make more prominent
      yOffset = -35;
      fontSize = "12";
      fontWeight = "700";
      fill = "#1D1D1F";
    } else {
      // Individual bot lines
      yOffset = -10 - (index % 3) * 12;
      fontSize = "10";
      fontWeight = "600";
      fill = "#FF3B30";
    }
    
    return (
      <g>
        <text
          x={x}
          y={y + yOffset}
          fill={fill}
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize={fontSize}
          fontWeight={fontWeight}
        >
          {value.toLocaleString()}
        </text>
      </g>
    );
  };

  if (!processedData || processedData.length === 0 || allBots.length === 0) {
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
            No bot data available for selected customers and date range
          </Typography>
        </Paper>
      </Fade>
    );
  }

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      // Sort payload by value descending to show highest first
      const sortedPayload = [...payload].sort((a, b) => b.value - a.value);
      
      return (
        <Paper
          elevation={8}
          sx={{
            p: 2,
            backgroundColor: 'rgba(255, 255, 255, 0.98)',
            borderRadius: 2,
            border: '1px solid rgba(0, 0, 0, 0.06)',
            backdropFilter: 'blur(10px)',
            maxWidth: 280,
          }}
        >
          <Typography variant="subtitle2" fontWeight="600" color="#1D1D1F" sx={{ mb: 1 }}>
            {label}
          </Typography>
          {sortedPayload
            .filter(entry => entry.value > 0) // Only show bots with conversations
            .map((entry, index) => (
            <Typography
              key={index}
              variant="body2"
              sx={{ color: entry.color, mt: 0.5, display: 'flex', justifyContent: 'space-between' }}
            >
              <span style={{ fontWeight: '500' }}>{entry.dataKey}:</span>
              <span>{entry.value.toLocaleString()}</span>
            </Typography>
          ))}
          {sortedPayload.filter(entry => entry.value > 0).length === 0 && (
            <Typography variant="body2" color="#86868B" sx={{ fontStyle: 'italic' }}>
              No conversations this month
            </Typography>
          )}
        </Paper>
      );
    }
    return null;
  };

  const getFilterTitle = () => {
    if (selectedCustomers.length === 0) {
      return "Monthly Bot Conversation Trends (All Customers)";
    } else if (selectedCustomers.length === 1) {
      return `Monthly Bot Conversation Trends (${selectedCustomers[0]})`;
    } else {
      return `Monthly Bot Conversation Trends (${selectedCustomers.length} Customers)`;
    }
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
            backgroundColor: '#E3F2FD',
            mr: 2 
          }}>
            <CalendarIcon sx={{ fontSize: 20, color: '#007AFF' }} />
          </Box>
          <Typography variant="h6" fontWeight="600" color="#1D1D1F">
            {getFilterTitle()}
          </Typography>
        </Box>

        {/* Filter indicator */}
        {selectedCustomers.length > 0 && (
          <Box sx={{ mb: 2 }}>
            <Typography variant="body2" color="#86868B" sx={{ fontStyle: 'italic' }}>
              Filtered by: {selectedCustomers.join(', ')}
            </Typography>
          </Box>
        )}

        <Box sx={{ width: '100%', height: 450 }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={processedData}
              margin={{
                top: 70,
                right: 30,
                left: 20,
                bottom: 20,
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
              <Legend 
                wrapperStyle={{ paddingTop: '20px' }}
                iconType="line"
                align="center"
                verticalAlign="top"
              />
              
              {/* Create a Line component for each bot */}
              {allBots.map((bot, index) => (
                <Line
                  key={bot}
                  type="monotone"
                  dataKey={bot}
                  stroke={COLORS[index % COLORS.length]}
                  strokeWidth={3}
                  dot={{
                    fill: COLORS[index % COLORS.length],
                    strokeWidth: 2,
                    stroke: "#FFFFFF",
                    r: 4,
                  }}
                  activeDot={{
                    r: 6,
                    stroke: COLORS[index % COLORS.length],
                    strokeWidth: 2,
                    fill: "#FFFFFF",
                  }}
                  name={bot}
                  connectNulls={false}
                >
                  <LabelList 
                    dataKey={bot}
                    content={(props) => <CustomLabel {...props} index={index} />}
                    position="top"
                  />
                </Line>
              ))}
              
              {/* Total summary line for all bots combined */}
              <Line
                key="total-all-bots"
                type="monotone"
                dataKey="Total All Bots"
                stroke="#1D1D1F"
                strokeWidth={4}
                strokeDasharray="8 4"
                dot={{
                  fill: "#1D1D1F",
                  strokeWidth: 3,
                  stroke: "#FFFFFF",
                  r: 6,
                }}
                activeDot={{
                  r: 8,
                  stroke: "#1D1D1F",
                  strokeWidth: 3,
                  fill: "#FFFFFF",
                }}
                name="Total All Bots"
                connectNulls={false}
              >
                <LabelList 
                  dataKey="Total All Bots"
                  content={(props) => <CustomLabel {...props} index={-1} />}
                  position="top"
                />
              </Line>
            </LineChart>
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
              {allBots.length}
            </Typography>
            <Typography variant="body2" color="#86868B">
              Active Bots
            </Typography>
          </Box>
          <Box sx={{ textAlign: 'center' }}>
            <Typography variant="h6" fontWeight="600" color="#1D1D1F">
              {processedData.length}
            </Typography>
            <Typography variant="body2" color="#86868B">
              Months
            </Typography>
          </Box>
          <Box sx={{ textAlign: 'center' }}>
            <Typography variant="h6" fontWeight="600" color="#1D1D1F">
              {processedData.length > 0 ? 
                Math.max(...processedData.map(d => 
                  allBots.reduce((sum, bot) => sum + (d[bot] || 0), 0)
                )).toLocaleString() : 
                '0'
              }
            </Typography>
            <Typography variant="body2" color="#86868B">
              Peak Month
            </Typography>
          </Box>
        </Box>

        {/* Customer filter status */}
        {selectedCustomers.length === 0 && (
          <Box sx={{ mt: 2, textAlign: 'center' }}>
            <Typography variant="body2" color="#86868B" sx={{ fontStyle: 'italic' }}>
              Select specific customers using the filter above to see bot trends for those customers only
            </Typography>
          </Box>
        )}
      </Paper>
    </Fade>
  );
};

export default MonthlyTrendCustomerChart;
