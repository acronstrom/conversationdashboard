import React, { useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Typography,
  Chip,
  Stack,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Switch,
  FormControlLabel,
  RadioGroup,
  Radio,
  FormControl,
  FormLabel,
  Alert,
  Fade,
  Zoom,
  IconButton,
  Divider,
} from "@mui/material";
import {
  Download as DownloadIcon,
  ContentCopy as CopyIcon,
  Group as GroupIcon,
  FileDownload as FileDownloadIcon,
  Close as CloseIcon,
} from "@mui/icons-material";
import {
  exportCustomersToCSV,
  copyCustomersToClipboard,
  exportCustomersToJSON,
} from "../utils";

const CustomerExport = ({ allCustomers, selectedCustomers, dataMap }) => {
  const [open, setOpen] = useState(false);
  const [includeStats, setIncludeStats] = useState(false);
  const [copyFormat, setCopyFormat] = useState("plain");
  const [alertMessage, setAlertMessage] = useState("");
  const [alertType, setAlertType] = useState("success");
  const [showAlert, setShowAlert] = useState(false);

  // Determine which customers to export
  const customersToExport = selectedCustomers.length > 0 ? selectedCustomers : allCustomers;

  const handleOpenDialog = () => setOpen(true);
  const handleCloseDialog = () => setOpen(false);

  const showAlertMessage = (message, type = "success") => {
    setAlertMessage(message);
    setAlertType(type);
    setShowAlert(true);
    setTimeout(() => setShowAlert(false), 4000);
  };

  const handleExportCSV = () => {
    try {
      exportCustomersToCSV(customersToExport, includeStats, dataMap);
      showAlertMessage(
        `Successfully exported ${customersToExport.length} customers to CSV!`
      );
      handleCloseDialog();
    } catch (error) {
      showAlertMessage("Failed to export CSV. Please try again.", "error");
    }
  };

  const handleExportJSON = () => {
    try {
      exportCustomersToJSON(customersToExport, includeStats, dataMap);
      showAlertMessage(
        `Successfully exported ${customersToExport.length} customers to JSON!`
      );
      handleCloseDialog();
    } catch (error) {
      showAlertMessage("Failed to export JSON. Please try again.", "error");
    }
  };

  const handleCopyToClipboard = async () => {
    try {
      const result = await copyCustomersToClipboard(customersToExport, copyFormat);
      if (result.success) {
        showAlertMessage(result.message);
        handleCloseDialog();
      } else {
        showAlertMessage(result.message, "error");
      }
    } catch (error) {
      showAlertMessage("Failed to copy to clipboard. Please try again.", "error");
    }
  };

  return (
    <>
      <Fade in timeout={800}>
        <Card
          elevation={0}
          sx={{
            backgroundColor: '#FAFAFA',
            borderRadius: 3,
            border: '1px solid rgba(0, 0, 0, 0.06)',
            mb: 3,
          }}
        >
          <CardContent sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Box sx={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  p: 1, 
                  borderRadius: 2,
                  backgroundColor: '#E3F2FD',
                  mr: 2 
                }}>
                  <GroupIcon sx={{ fontSize: 20, color: '#1976D2' }} />
                </Box>
                <Box>
                  <Typography variant="h6" fontWeight="600" color="#1D1D1F">
                    Customer List Export
                  </Typography>
                  <Typography variant="body2" color="#86868B" sx={{ mt: 0.5 }}>
                    Export your customer list in various formats
                  </Typography>
                </Box>
              </Box>
              
              <Stack direction="row" spacing={1} alignItems="center">
                <Chip
                  icon={<GroupIcon />}
                  label={`${customersToExport.length} customer${customersToExport.length !== 1 ? 's' : ''}`}
                  color="primary"
                  variant="outlined"
                  sx={{
                    borderRadius: 2,
                    fontWeight: '500',
                  }}
                />
                <Zoom in timeout={1000}>
                  <Button
                    variant="contained"
                    onClick={handleOpenDialog}
                    startIcon={<DownloadIcon />}
                    disabled={customersToExport.length === 0}
                    sx={{
                      borderRadius: 2,
                      px: 3,
                      py: 1.5,
                      fontWeight: 600,
                      textTransform: 'none',
                      backgroundColor: '#007AFF',
                      '&:hover': {
                        backgroundColor: '#0056CC',
                        transform: 'translateY(-1px)',
                      },
                      '&:disabled': {
                        backgroundColor: '#C7C7CC',
                        color: '#8E8E93',
                      },
                      transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                    }}
                  >
                    Export Customers
                  </Button>
                </Zoom>
              </Stack>
            </Box>

            {selectedCustomers.length > 0 && (
              <Fade in timeout={500}>
                <Typography 
                  variant="body2" 
                  color="#86868B" 
                  sx={{ mt: 2, fontStyle: 'italic' }}
                >
                  Currently exporting {selectedCustomers.length} selected customers. Clear filter to export all {allCustomers.length} customers.
                </Typography>
              </Fade>
            )}
          </CardContent>
        </Card>
      </Fade>

      {/* Export Options Dialog */}
      <Dialog 
        open={open} 
        onClose={handleCloseDialog} 
        maxWidth="sm" 
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 3,
            p: 1,
          }
        }}
      >
        <DialogTitle sx={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between',
          pb: 1,
        }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <GroupIcon sx={{ mr: 1, color: 'primary.main' }} />
            Export Customer List
          </Box>
          <IconButton onClick={handleCloseDialog} size="small">
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        
        <DialogContent sx={{ pt: 2 }}>
          <Typography variant="body1" sx={{ mb: 3, color: '#1D1D1F' }}>
            Exporting <strong>{customersToExport.length}</strong> customer{customersToExport.length !== 1 ? 's' : ''}
            {selectedCustomers.length > 0 && ' (filtered)'}
          </Typography>

          <FormControlLabel
            control={
              <Switch
                checked={includeStats}
                onChange={(e) => setIncludeStats(e.target.checked)}
                color="primary"
              />
            }
            label="Include conversation statistics"
            sx={{ mb: 3 }}
          />

          <Divider sx={{ my: 3 }} />

          <Typography variant="subtitle1" fontWeight="600" sx={{ mb: 2 }}>
            Export Options
          </Typography>

          <Stack spacing={2}>
            {/* CSV Export */}
            <Button
              variant="outlined"
              startIcon={<FileDownloadIcon />}
              onClick={handleExportCSV}
              sx={{
                justifyContent: 'flex-start',
                p: 2,
                borderRadius: 2,
                textAlign: 'left',
                textTransform: 'none',
                '&:hover': {
                  backgroundColor: 'rgba(25, 118, 210, 0.04)',
                  transform: 'translateY(-1px)',
                },
                transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
              }}
            >
              <Box>
                <Typography variant="body1" fontWeight="600">
                  Download as CSV
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Excel-compatible spreadsheet format
                </Typography>
              </Box>
            </Button>

            {/* JSON Export */}
            <Button
              variant="outlined"
              startIcon={<FileDownloadIcon />}
              onClick={handleExportJSON}
              sx={{
                justifyContent: 'flex-start',
                p: 2,
                borderRadius: 2,
                textAlign: 'left',
                textTransform: 'none',
                '&:hover': {
                  backgroundColor: 'rgba(25, 118, 210, 0.04)',
                  transform: 'translateY(-1px)',
                },
                transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
              }}
            >
              <Box>
                <Typography variant="body1" fontWeight="600">
                  Download as JSON
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Structured data format for developers
                </Typography>
              </Box>
            </Button>

            {/* Copy to Clipboard */}
            <Box sx={{ border: 1, borderColor: 'divider', borderRadius: 2, p: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <CopyIcon sx={{ mr: 1, fontSize: 20 }} />
                <Typography variant="body1" fontWeight="600">
                  Copy to Clipboard
                </Typography>
              </Box>
              
              <FormControl component="fieldset" sx={{ mb: 2 }}>
                <FormLabel component="legend" sx={{ fontSize: '0.875rem', mb: 1 }}>
                  Format
                </FormLabel>
                <RadioGroup
                  value={copyFormat}
                  onChange={(e) => setCopyFormat(e.target.value)}
                  sx={{ ml: 1 }}
                >
                  <FormControlLabel
                    value="plain"
                    control={<Radio size="small" />}
                    label="Plain text (one per line)"
                    sx={{ '& .MuiFormControlLabel-label': { fontSize: '0.875rem' } }}
                  />
                  <FormControlLabel
                    value="numbered"
                    control={<Radio size="small" />}
                    label="Numbered list"
                    sx={{ '& .MuiFormControlLabel-label': { fontSize: '0.875rem' } }}
                  />
                  <FormControlLabel
                    value="json"
                    control={<Radio size="small" />}
                    label="JSON format"
                    sx={{ '& .MuiFormControlLabel-label': { fontSize: '0.875rem' } }}
                  />
                </RadioGroup>
              </FormControl>
              
              <Button
                variant="contained"
                onClick={handleCopyToClipboard}
                startIcon={<CopyIcon />}
                size="small"
                sx={{
                  textTransform: 'none',
                  borderRadius: 2,
                }}
              >
                Copy to Clipboard
              </Button>
            </Box>
          </Stack>
        </DialogContent>
        
        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button onClick={handleCloseDialog} sx={{ borderRadius: 2 }}>
            Cancel
          </Button>
        </DialogActions>
      </Dialog>

      {/* Success/Error Alert */}
      {showAlert && (
        <Alert
          severity={alertType}
          onClose={() => setShowAlert(false)}
          sx={{
            position: 'fixed',
            bottom: 24,
            right: 24,
            zIndex: 9999,
            borderRadius: 2,
            boxShadow: 3,
          }}
        >
          {alertMessage}
        </Alert>
      )}
    </>
  );
};

export default CustomerExport;