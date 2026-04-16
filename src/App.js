// React App - App.jsx
import React, { useState } from "react";
import { Container, Box, Dialog, DialogTitle, DialogContent, DialogActions, Button, Typography } from "@mui/material";

// Components
import DashboardHeader from "./components/DashboardHeader";
import DateRangePicker from "./components/DateRangePicker";
import CustomerFilter from "./components/CustomerFilter";
import CustomerExport from "./components/CustomerExport";
import SolutionExcludeFilter from "./components/SolutionExcludeFilter";
import StatsSummary from "./components/StatsSummary";
import ConversationsBarChart from "./components/charts/ConversationsBarChart";
import BotsPieChart from "./components/charts/BotsPieChart";
import MonthlyTrendCustomerChart from "./components/charts/MonthlyTrendCustomerChart";
import MonthlyTrendDualAxisChart from "./components/charts/MonthlyTrendDualAxisChart";
import QuarterlyTrendDualAxisChart from "./components/charts/QuarterlyTrendDualAxisChart";
import DataTable from "./components/DataTable";
import MonthlyDataTable from "./components/MonthlyDataTable";
import LoadingState from "./components/LoadingState";
import TopPerformers from "./components/TopPerformers";
import PDFExportButton from "./components/PDFExportButton";

// Hooks
import { useApi } from "./hooks/useApi";
import { useConversationData } from "./hooks/useConversationData";

// Utils
import { exportToCSV } from "./utils/exportUtils";

function App() {
  const [data, setData] = useState([]);
  const [startValue, setStartValue] = useState(new Date());
  const [endValue, setEndValue] = useState(new Date());
  const [selectedCustomers, setSelectedCustomers] = useState([]);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [infoDialogOpen, setInfoDialogOpen] = useState(false);
  const [selectedBotType, setSelectedBotType] = useState(null); // null, 'chat', 'voice', 'email'

  // Additional state for monthly and quarterly data
  const [monthlyData, setMonthlyData] = useState([]);
  const [quarterlyData, setQuarterlyData] = useState([]);
  const [excludedSolutions, setExcludedSolutions] = useState([]);

  // Custom hooks
  const { loading, monthlyLoading, quarterlyLoading, error, fetchConversationData, fetchMonthlyData, fetchQuarterlyData } = useApi();
  const { dataMap, chartData, pieChartData, allCustomers, totalConversations } = 
    useConversationData(data, selectedCustomers, excludedSolutions);

  // Process trend data for dual-axis charts (conversations, bots, and solutions combined)
  const monthlyDualAxisData = monthlyData.map(item => ({
    month: item.month,
    totalConversations: item.totalConversations || 0,
    totalBots: item.totalBots || 0,
    totalSolutions: item.totalSolutions || 0
  }));

  const quarterlyDualAxisData = quarterlyData.map(item => ({
    quarter: item.quarter,
    totalConversations: item.totalConversations || 0,
    totalBots: item.totalBots || 0,
    totalSolutions: item.totalSolutions || 0
  }));

  const handleSubmit = async () => {
    try {
      const result = await fetchConversationData(startValue, endValue);
      setData(result);
      setLastUpdated(new Date());
    } catch (err) {
      // Error is handled by the hook
      console.error("Failed to fetch data:", err);
    }
  };

  const handleFetchMonthly = async () => {
    try {
      const result = await fetchMonthlyData(startValue, endValue, excludedSolutions);
      setMonthlyData(result);
      setLastUpdated(new Date());
    } catch (err) {
      console.error("Failed to fetch monthly data:", err);
    }
  };

  const handleFetchQuarterly = async () => {
    try {
      const result = await fetchQuarterlyData(startValue, endValue, excludedSolutions);
      setQuarterlyData(result);
      setLastUpdated(new Date());
    } catch (err) {
      console.error("Failed to fetch quarterly data:", err);
    }
  };

  const handleExport = () => {
    exportToCSV(dataMap);
  };

  const handleCustomerChange = (event, newValue) => {
    setSelectedCustomers(newValue);
  };

  const handleExcludedSolutionsChange = (event, newValue) => {
    setExcludedSolutions(newValue);
  };

  const handleRefresh = () => {
    if (data.length > 0) {
      handleSubmit();
    }
  };

  const handleInfoClick = () => {
    setInfoDialogOpen(true);
  };

  const handleBotTypeFilter = (botType) => {
    // Toggle the bot type filter - if same type is clicked, clear filter
    setSelectedBotType(selectedBotType === botType ? null : botType);
  };

  // Helper function to determine bot type
  const getBotType = (botName) => {
    const lower = botName.toLowerCase();
    if (lower.includes('voice')) return 'voice';
    if (lower.includes('email')) return 'email';
    return 'chat';
  };

  // Calculate total conversations filtered by bot type
  const getFilteredTotalConversations = () => {
    if (!selectedBotType) return totalConversations;
    
    let filteredTotal = 0;
    Array.from(dataMap.values()).forEach(({ data }) => {
      Object.entries(data).forEach(([botName, numConversations]) => {
        if (getBotType(botName) === selectedBotType) {
          filteredTotal += numConversations;
        }
      });
    });
    
    return filteredTotal;
  };

  const filteredTotalConversations = getFilteredTotalConversations();

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#F2F2F7' }}>
      <DashboardHeader
        totalConversations={filteredTotalConversations}
        lastUpdated={lastUpdated}
        onRefresh={handleRefresh}
        onInfoClick={handleInfoClick}
      />
      
      <Container maxWidth="lg" sx={{ py: 3 }}>
        <DateRangePicker
          startValue={startValue}
          endValue={endValue}
          onStartChange={setStartValue}
          onEndChange={setEndValue}
          onSubmit={handleSubmit}
          onExport={handleExport}
          onFetchMonthly={handleFetchMonthly}
          onFetchQuarterly={handleFetchQuarterly}
          loading={loading}
          monthlyLoading={monthlyLoading}
          quarterlyLoading={quarterlyLoading}
          hasData={dataMap.size > 0}
        />

        <CustomerFilter
          allCustomers={allCustomers}
          selectedCustomers={selectedCustomers}
          onCustomerChange={handleCustomerChange}
        />

        <CustomerExport
          allCustomers={allCustomers}
          selectedCustomers={selectedCustomers}
          dataMap={dataMap}
        />

        <SolutionExcludeFilter
          allSolutions={allCustomers}
          excludedSolutions={excludedSolutions}
          onExcludedSolutionsChange={handleExcludedSolutionsChange}
        />

        {/* PDF Export Section */}
        {monthlyData.length > 0 && (
          <Box sx={{ 
            display: 'flex', 
            justifyContent: 'center', 
            mb: 3,
            p: 2,
            backgroundColor: '#FAFAFA',
            borderRadius: 3,
            border: '1px solid rgba(0, 0, 0, 0.06)',
          }}>
            <PDFExportButton
              monthlyData={monthlyData}
              selectedCustomers={selectedCustomers}
              pieChartData={pieChartData}
              totalConversations={totalConversations}
              dateRange={{ start: startValue, end: endValue }}
              disabled={monthlyData.length === 0}
            />
          </Box>
        )}

        <LoadingState 
          loading={loading} 
          hasData={data && data.length > 0} 
          error={error} 
        />

        {data && data.length > 0 && (
          <>
            <StatsSummary 
              dataMap={dataMap}
              totalConversations={filteredTotalConversations}
              selectedCustomers={selectedCustomers}
              selectedBotType={selectedBotType}
              onBotTypeFilter={handleBotTypeFilter}
              sx={{ px: 0 }}
            />

            {/* Top Performers: Only show if no custom filter is active */}
            {selectedCustomers.length === 0 && (
              <TopPerformers dataMap={dataMap} sx={{ px: 0 }} />
            )}

            {/* Bar Chart: Total Conversations */}
            <ConversationsBarChart data={chartData} sx={{ px: 0 }} />

            {/* Pie Chart: Breakdown by Bots (only when customers are selected) */}
            {selectedCustomers.length > 0 && pieChartData.length > 0 && (
              <BotsPieChart data={pieChartData} sx={{ px: 0 }} />
            )}

            {/* Monthly Customer-Filtered Trend Chart */}
            {monthlyData && monthlyData.length > 0 && (
              <MonthlyTrendCustomerChart 
                monthlyData={monthlyData} 
                selectedCustomers={selectedCustomers}
                sx={{ px: 0 }} 
              />
            )}

            {/* Monthly Data Table */}
            {monthlyData && monthlyData.length > 0 && (
              <MonthlyDataTable 
                monthlyData={monthlyData} 
                selectedCustomers={selectedCustomers}
                sx={{ px: 0 }} 
              />
            )}

            {/* Monthly Dual-Axis Trend Chart */}
            {monthlyDualAxisData && monthlyDualAxisData.length > 0 && (
              <MonthlyTrendDualAxisChart data={monthlyDualAxisData} sx={{ px: 0 }} />
            )}

            {/* Quarterly Dual-Axis Trend Chart */}
            {quarterlyDualAxisData && quarterlyDualAxisData.length > 0 && (
              <QuarterlyTrendDualAxisChart data={quarterlyDualAxisData} sx={{ px: 0 }} />
            )}

            {/* Data Table */}
            <DataTable dataMap={dataMap} selectedBotType={selectedBotType} sx={{ px: 0 }} />
          </>
        )}
      </Container>

      {/* Info Dialog */}
      <Dialog 
        open={infoDialogOpen} 
        onClose={() => setInfoDialogOpen(false)}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 3,
            border: '1px solid rgba(0, 0, 0, 0.06)',
          }
        }}
      >
        <DialogTitle sx={{ 
          backgroundColor: 'primary.main',
          color: 'white',
          fontWeight: '600',
          borderRadius: '12px 12px 0 0',
        }}>
          About Conversation Dashboard
        </DialogTitle>
        <DialogContent sx={{ pt: 3 }}>
          <Typography variant="h6" gutterBottom color="#1D1D1F" fontWeight="600">
            Features
          </Typography>
          <Typography variant="body1" paragraph color="#1D1D1F">
            • <strong>Real-time Data:</strong> Fetch conversation data for any date range
          </Typography>
          <Typography variant="body1" paragraph color="#1D1D1F">
            • <strong>Interactive Charts:</strong> Visualize data with bar charts and pie charts
          </Typography>
          <Typography variant="body1" paragraph color="#1D1D1F">
            • <strong>Customer Filtering:</strong> Filter data by specific customers
          </Typography>
          <Typography variant="body1" paragraph color="#1D1D1F">
            • <strong>Data Export:</strong> Export filtered data to CSV format
          </Typography>
          <Typography variant="body1" paragraph color="#1D1D1F">
            • <strong>Responsive Design:</strong> Works on desktop and mobile devices
          </Typography>
          
          <Typography variant="h6" gutterBottom color="#1D1D1F" fontWeight="600" sx={{ mt: 3 }}>
            How to Use
          </Typography>
          <Typography variant="body1" paragraph color="#1D1D1F">
            1. Select a date range using the date pickers
          </Typography>
          <Typography variant="body1" paragraph color="#1D1D1F">
            2. Click "Fetch Data" to load conversation data
          </Typography>
          <Typography variant="body1" paragraph color="#1D1D1F">
            3. Optionally filter by specific customers
          </Typography>
          <Typography variant="body1" paragraph color="#1D1D1F">
            4. View charts and detailed breakdown in the table
          </Typography>
          <Typography variant="body1" paragraph color="#1D1D1F">
            5. Export data to CSV when needed
          </Typography>
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button 
            onClick={() => setInfoDialogOpen(false)}
            variant="contained"
            sx={{
              backgroundColor: 'primary.main',
              color: 'white',
              fontWeight: 600,
              borderRadius: 2,
              px: 3,
              py: 1,
              '&:hover': {
                backgroundColor: 'primary.dark',
              }
            }}
          >
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default App;
