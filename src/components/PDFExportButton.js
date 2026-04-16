import React, { useState } from "react";
import {
  Button,
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  CircularProgress,
  Chip,
  Divider,
  Alert,
  Zoom,
} from "@mui/material";
import {
  PictureAsPdf as PdfIcon,
  Download as DownloadIcon,
  Close as CloseIcon,
  Check as CheckIcon,
  CalendarMonth as CalendarIcon,
  Group as GroupIcon,
  Assessment as AssessmentIcon,
} from "@mui/icons-material";
import { downloadMonthlyPDFReport } from "../utils/pdfExportUtils";

const PDFExportButton = ({
  monthlyData = [],
  selectedCustomers = [],
  pieChartData = [],
  totalConversations = 0,
  dateRange = { start: new Date(), end: new Date() },
  disabled = false,
  size = "large",
  variant = "outlined"
}) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const hasData = monthlyData.length > 0 && totalConversations > 0;

  const handleGeneratePDF = async () => {
    if (!hasData) {
      setError("No data available to export. Please fetch data first.");
      return;
    }

    setIsGenerating(true);
    setError(null);
    setSuccess(false);

    try {
      const reportData = {
        monthlyData,
        selectedCustomers,
        pieChartData,
        totalConversations,
        dateRange,
        reportTitle: 'Monthly Conversation Analytics Report'
      };

      await downloadMonthlyPDFReport(reportData);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      console.error('PDF generation error:', err);
      setError(err.message || 'Failed to generate PDF report');
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePreviewClick = () => {
    setShowPreview(true);
  };

  const handleClosePreview = () => {
    setShowPreview(false);
  };

  const getReportStats = () => {
    // Process monthly data to get bot statistics
    const allBotsSet = new Set();
    let totalMonths = monthlyData.length;
    
    monthlyData.forEach(monthItem => {
      if (monthItem.rawData && monthItem.rawData.length > 0) {
        monthItem.rawData.forEach(item => {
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

    return {
      totalMonths,
      totalBots: allBotsSet.size,
      totalCustomers: selectedCustomers.length > 0 ? selectedCustomers.length : 'All',
      totalConversations: totalConversations.toLocaleString()
    };
  };

  const stats = hasData ? getReportStats() : null;

  return (
    <>
      <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
        <Zoom in timeout={1200}>
          <Button
            variant={variant}
            size={size}
            onClick={handlePreviewClick}
            disabled={disabled || !hasData}
            startIcon={success ? <CheckIcon /> : <PdfIcon />}
            sx={{
              borderRadius: 2,
              px: 3,
              py: 1.5,
              borderColor: success ? '#34C759' : '#FF3B30',
              color: success ? '#34C759' : '#FF3B30',
              borderWidth: '1.5px',
              fontWeight: 600,
              '&:hover': {
                borderColor: success ? '#30B551' : '#D70015',
                backgroundColor: success ? '#34C759' : '#FF3B30',
                color: 'white',
                transform: 'translateY(-1px)',
              },
              '&:disabled': {
                borderColor: '#C7C7CC',
                color: '#8E8E93',
                transform: 'none',
              },
              transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
            }}
          >
            {success ? 'Downloaded!' : 'Export PDF Report'}
          </Button>
        </Zoom>

        {isGenerating && (
          <CircularProgress
            size={24}
            sx={{
              color: '#FF3B30',
            }}
          />
        )}
      </Box>

      {/* Preview Dialog */}
      <Dialog
        open={showPreview}
        onClose={handleClosePreview}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 3,
            p: 1,
          }
        }}
      >
        <DialogTitle sx={{ pb: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Box sx={{ 
              display: 'flex', 
              alignItems: 'center', 
              p: 1, 
              borderRadius: 2,
              backgroundColor: '#FFE5E5',
            }}>
              <PdfIcon sx={{ fontSize: 24, color: '#FF3B30' }} />
            </Box>
            <Typography variant="h6" fontWeight="600" color="#1D1D1F">
              Monthly PDF Report Preview
            </Typography>
          </Box>
        </DialogTitle>

        <DialogContent>
          {!hasData ? (
            <Alert severity="warning" sx={{ mb: 3 }}>
              No data available to export. Please fetch monthly data first using the "Monthly" button above.
            </Alert>
          ) : (
            <>
              {error && (
                <Alert severity="error" sx={{ mb: 3 }}>
                  {error}
                </Alert>
              )}

              <Typography variant="h6" fontWeight="600" sx={{ mb: 2 }}>
                Report Contents
              </Typography>

              <Box sx={{ mb: 3 }}>
                <Typography variant="body2" color="#86868B" sx={{ mb: 2 }}>
                  This report will include:
                </Typography>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  {/* Executive Summary */}
                  <Box sx={{ 
                    p: 2, 
                    backgroundColor: '#F8F9FA', 
                    borderRadius: 2,
                    border: '1px solid #E5E5EA'
                  }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                      <AssessmentIcon sx={{ fontSize: 20, color: '#007AFF' }} />
                      <Typography variant="subtitle2" fontWeight="600">
                        Executive Summary
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                      <Chip
                        size="small"
                        label={`${stats?.totalConversations} conversations`}
                        sx={{ backgroundColor: '#007AFF', color: 'white' }}
                      />
                      <Chip
                        size="small"
                        label={`${stats?.totalMonths} months`}
                        sx={{ backgroundColor: '#34C759', color: 'white' }}
                      />
                      <Chip
                        size="small"
                        label={`${stats?.totalBots} bots`}
                        sx={{ backgroundColor: '#FF9500', color: 'white' }}
                      />
                      <Chip
                        size="small"
                        label={`${stats?.totalCustomers} customers`}
                        sx={{ backgroundColor: '#5856D6', color: 'white' }}
                      />
                    </Box>
                  </Box>

                  {/* Date Range */}
                  <Box sx={{ 
                    p: 2, 
                    backgroundColor: '#F0F9FF', 
                    borderRadius: 2,
                    border: '1px solid #E0F2FE'
                  }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                      <CalendarIcon sx={{ fontSize: 20, color: '#0EA5E9' }} />
                      <Typography variant="subtitle2" fontWeight="600">
                        Report Period
                      </Typography>
                    </Box>
                    <Typography variant="body2" color="#86868B">
                      {dateRange.start.toLocaleDateString()} - {dateRange.end.toLocaleDateString()}
                    </Typography>
                  </Box>

                  {/* Customer Filter */}
                  <Box sx={{ 
                    p: 2, 
                    backgroundColor: '#F0FDF4', 
                    borderRadius: 2,
                    border: '1px solid #DCFCE7'
                  }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                      <GroupIcon sx={{ fontSize: 20, color: '#22C55E' }} />
                      <Typography variant="subtitle2" fontWeight="600">
                        Customer Filter
                      </Typography>
                    </Box>
                    {selectedCustomers.length > 0 ? (
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mt: 1 }}>
                        {selectedCustomers.map(customer => (
                          <Chip
                            key={customer}
                            size="small"
                            label={customer}
                            variant="outlined"
                            sx={{ fontSize: '0.75rem' }}
                          />
                        ))}
                      </Box>
                    ) : (
                      <Typography variant="body2" color="#86868B">
                        All customers included
                      </Typography>
                    )}
                  </Box>
                </Box>
              </Box>

              <Divider sx={{ my: 3 }} />

              <Typography variant="body2" color="#86868B" sx={{ fontStyle: 'italic' }}>
                The PDF will include detailed monthly statistics tables, bot conversation breakdowns, 
                and summary charts for the selected time period and customers.
              </Typography>
            </>
          )}
        </DialogContent>

        <DialogActions sx={{ p: 3, gap: 2 }}>
          <Button
            onClick={handleClosePreview}
            startIcon={<CloseIcon />}
            sx={{ 
              borderRadius: 2,
              color: '#86868B',
              '&:hover': { backgroundColor: '#F2F2F7' }
            }}
          >
            Cancel
          </Button>
          
          <Button
            variant="contained"
            onClick={handleGeneratePDF}
            disabled={!hasData || isGenerating}
            startIcon={isGenerating ? <CircularProgress size={16} color="inherit" /> : <DownloadIcon />}
            sx={{
              borderRadius: 2,
              px: 3,
              backgroundColor: '#FF3B30',
              '&:hover': { backgroundColor: '#D70015' },
              '&:disabled': { backgroundColor: '#AEAEB2' }
            }}
          >
            {isGenerating ? 'Generating...' : 'Generate & Download PDF'}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default PDFExportButton;
