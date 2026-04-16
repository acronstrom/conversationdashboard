import React from "react";
import {
  CircularProgress,
  Typography,
  Box,
  Paper,
  Fade,
  Zoom,
  Alert,
  AlertTitle,
} from "@mui/material";
import {
  Error as ErrorIcon,
  Info as InfoIcon,
  CheckCircle as SuccessIcon,
} from "@mui/icons-material";

const LoadingState = ({ loading, hasData, error }) => {
  if (loading) {
    return (
      <Fade in timeout={500}>
        <Paper
          elevation={0}
          sx={{
            p: 4,
            mb: 3,
            backgroundColor: '#FFFFFF',
            borderRadius: 3,
            border: '1px solid rgba(0, 0, 0, 0.06)',
          }}
        >
          <Box 
            display="flex" 
            flexDirection="column"
            justifyContent="center" 
            alignItems="center" 
            minHeight="200px"
            gap={2}
          >
            <Zoom in timeout={800}>
              <CircularProgress 
                size={60}
                thickness={4}
                sx={{
                  color: 'primary.main',
                  '& .MuiCircularProgress-circle': {
                    strokeLinecap: 'round',
                  }
                }}
              />
            </Zoom>
            <Fade in timeout={1200}>
              <Typography variant="h6" color="#1D1D1F" fontWeight="600">
                Loading Conversation Data...
              </Typography>
            </Fade>
            <Fade in timeout={1500}>
              <Typography variant="body2" color="#86868B" textAlign="center">
                Fetching data from the server. This may take a few moments.
              </Typography>
            </Fade>
          </Box>
        </Paper>
      </Fade>
    );
  }

  if (error) {
    return (
      <Fade in timeout={500}>
        <Alert 
          severity="error" 
          icon={<ErrorIcon />}
          sx={{
            mb: 3,
            borderRadius: 3,
            backgroundColor: '#FFFFFF',
            border: '1px solid rgba(255, 59, 48, 0.2)',
            '& .MuiAlert-icon': {
              fontSize: 28,
              color: '#FF3B30',
            },
            '& .MuiAlert-message': {
              width: '100%',
            }
          }}
        >
          <AlertTitle sx={{ fontWeight: '600', color: '#1D1D1F' }}>Error Loading Data</AlertTitle>
          <Typography variant="body1" sx={{ mb: 1, color: '#1D1D1F' }}>
            {error}
          </Typography>
          <Typography variant="body2" color="#86868B">
            Please check your connection and try again. If the problem persists, contact support.
          </Typography>
        </Alert>
      </Fade>
    );
  }

  if (!hasData) {
    return (
      <Fade in timeout={500}>
        <Paper
          elevation={0}
          sx={{
            p: 4,
            mb: 3,
            backgroundColor: '#FFFFFF',
            borderRadius: 3,
            border: '1px solid rgba(0, 0, 0, 0.06)',
          }}
        >
          <Box 
            display="flex" 
            flexDirection="column"
            justifyContent="center" 
            alignItems="center" 
            minHeight="200px"
            gap={2}
          >
            <Zoom in timeout={800}>
              <Box sx={{ 
                display: 'flex', 
                alignItems: 'center', 
                p: 2, 
                borderRadius: 2,
                backgroundColor: '#F2F2F7',
              }}>
                <InfoIcon sx={{ fontSize: 48, color: '#FF9500' }} />
              </Box>
            </Zoom>
            <Fade in timeout={1200}>
              <Typography variant="h6" color="#1D1D1F" fontWeight="600">
                No Data Found
              </Typography>
            </Fade>
            <Fade in timeout={1500}>
              <Typography variant="body1" color="#86868B" textAlign="center" sx={{ maxWidth: 400 }}>
                No conversation data is available for the selected date range and filters. 
                Try adjusting your search criteria or selecting a different time period.
              </Typography>
            </Fade>
          </Box>
        </Paper>
      </Fade>
    );
  }

  return null;
};

export default LoadingState; 