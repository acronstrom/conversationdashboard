import React from "react";
import {
  Paper,
  Typography,
  Box,
  Fade,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
} from "@mui/material";
import {
  TableChart as TableIcon,
} from "@mui/icons-material";

const MonthlyDataTable = ({ monthlyData, selectedCustomers, sx }) => {

  // Apple-like color palette for different bots (same as chart)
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

  // Process monthly data to get bot breakdowns by month (same logic as chart)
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
            No monthly bot data available to display in table
          </Typography>
        </Paper>
      </Fade>
    );
  }

  const getFilterTitle = () => {
    if (selectedCustomers.length === 0) {
      return "Monthly Bot Conversation Data Table (All Customers)";
    } else if (selectedCustomers.length === 1) {
      return `Monthly Bot Conversation Data Table (${selectedCustomers[0]})`;
    } else {
      return `Monthly Bot Conversation Data Table (${selectedCustomers.length} Customers)`;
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
            backgroundColor: '#F0F9FF',
            mr: 2 
          }}>
            <TableIcon sx={{ fontSize: 20, color: '#0066CC' }} />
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

        <TableContainer sx={{ 
          maxHeight: 600, 
          borderRadius: 2,
          border: '1px solid rgba(0, 0, 0, 0.06)',
        }}>
          <Table stickyHeader size="small">
            <TableHead>
              <TableRow>
                <TableCell 
                  sx={{ 
                    fontWeight: '600',
                    backgroundColor: '#F8F9FA',
                    color: '#1D1D1F',
                    borderBottom: '2px solid #E5E5EA',
                    minWidth: 120,
                  }}
                >
                  Month
                </TableCell>
                {allBots.map((bot, index) => (
                  <TableCell 
                    key={bot}
                    align="center"
                    sx={{ 
                      fontWeight: '600',
                      backgroundColor: '#F8F9FA',
                      color: COLORS[index % COLORS.length],
                      borderBottom: '2px solid #E5E5EA',
                      minWidth: 100,
                    }}
                  >
                    {bot}
                  </TableCell>
                ))}
                <TableCell 
                  align="center"
                  sx={{ 
                    fontWeight: '700',
                    backgroundColor: '#F2F2F7',
                    color: '#1D1D1F',
                    borderBottom: '2px solid #E5E5EA',
                    minWidth: 120,
                  }}
                >
                  Total All Bots
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {processedData.map((monthData, monthIndex) => (
                <TableRow 
                  key={monthData.month}
                  sx={{ 
                    '&:hover': { backgroundColor: '#F9F9F9' },
                    '&:nth-of-type(even)': { backgroundColor: '#FAFAFA' },
                  }}
                >
                  <TableCell 
                    component="th" 
                    scope="row"
                    sx={{ 
                      fontWeight: '600',
                      color: '#1D1D1F',
                      borderRight: '1px solid #E5E5EA',
                    }}
                  >
                    {monthData.month}
                  </TableCell>
                  {allBots.map((bot, botIndex) => (
                    <TableCell 
                      key={bot}
                      align="center"
                      sx={{ color: '#1D1D1F' }}
                    >
                      {monthData[bot] > 0 ? (
                        <Chip
                          label={monthData[bot].toLocaleString()}
                          size="small"
                          sx={{
                            backgroundColor: `${COLORS[botIndex % COLORS.length]}20`,
                            color: COLORS[botIndex % COLORS.length],
                            fontWeight: '600',
                            minWidth: 60,
                          }}
                        />
                      ) : (
                        <Typography variant="body2" color="#86868B">
                          -
                        </Typography>
                      )}
                    </TableCell>
                  ))}
                  <TableCell 
                    align="center"
                    sx={{ 
                      fontWeight: '700',
                      borderLeft: '1px solid #E5E5EA',
                      backgroundColor: '#F8F9FA',
                    }}
                  >
                    <Chip
                      label={monthData['Total All Bots'].toLocaleString()}
                      size="small"
                      sx={{
                        backgroundColor: '#1D1D1F',
                        color: 'white',
                        fontWeight: '700',
                        minWidth: 80,
                      }}
                    />
                  </TableCell>
                </TableRow>
              ))}
              
              {/* Summary row - totals for each bot across all months */}
              <TableRow sx={{ backgroundColor: '#F2F2F7', borderTop: '2px solid #E5E5EA' }}>
                <TableCell 
                  sx={{ 
                    fontWeight: '700',
                    color: '#1D1D1F',
                    borderRight: '1px solid #E5E5EA',
                  }}
                >
                  <strong>Total</strong>
                </TableCell>
                {allBots.map((bot, botIndex) => {
                  const botTotal = processedData.reduce((sum, monthData) => sum + (monthData[bot] || 0), 0);
                  return (
                    <TableCell 
                      key={bot}
                      align="center"
                      sx={{ fontWeight: '600' }}
                    >
                      {botTotal > 0 ? (
                        <Chip
                          label={botTotal.toLocaleString()}
                          size="small"
                          sx={{
                            backgroundColor: COLORS[botIndex % COLORS.length],
                            color: 'white',
                            fontWeight: '700',
                            minWidth: 60,
                          }}
                        />
                      ) : (
                        <Typography variant="body2" color="#86868B">
                          -
                        </Typography>
                      )}
                    </TableCell>
                  );
                })}
                <TableCell 
                  align="center"
                  sx={{ 
                    fontWeight: '700',
                    borderLeft: '1px solid #E5E5EA',
                  }}
                >
                  <Chip
                    label={processedData.reduce((sum, monthData) => sum + monthData['Total All Bots'], 0).toLocaleString()}
                    size="small"
                    sx={{
                      backgroundColor: '#FF3B30',
                      color: 'white',
                      fontWeight: '700',
                      minWidth: 80,
                    }}
                  />
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>

        {/* Table summary info */}
        <Box sx={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          mt: 2, 
          pt: 2, 
          borderTop: '1px solid rgba(0, 0, 0, 0.06)' 
        }}>
          <Typography variant="body2" color="#86868B">
            Showing {processedData.length} months × {allBots.length} bots
          </Typography>
          <Typography variant="body2" color="#86868B">
            Grand Total: {processedData.reduce((sum, monthData) => sum + monthData['Total All Bots'], 0).toLocaleString()} conversations
          </Typography>
        </Box>

        {/* Customer filter status */}
        {selectedCustomers.length === 0 && (
          <Box sx={{ mt: 2, textAlign: 'center' }}>
            <Typography variant="body2" color="#86868B" sx={{ fontStyle: 'italic' }}>
              Select specific customers using the filter above to see data for those customers only
            </Typography>
          </Box>
        )}
      </Paper>
    </Fade>
  );
};

export default MonthlyDataTable;

