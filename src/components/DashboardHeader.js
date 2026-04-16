import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Chip,
  IconButton,
  Tooltip,
} from "@mui/material";
import {
  Analytics as AnalyticsIcon,
  Refresh as RefreshIcon,
  Info as InfoIcon,
} from "@mui/icons-material";

const DashboardHeader = ({ 
  totalConversations, 
  lastUpdated, 
  onRefresh,
  onInfoClick 
}) => {
  return (
    <AppBar 
      position="static" 
      elevation={0}
      sx={{
        backgroundColor: '#FFFFFF',
        color: '#1D1D1F',
        mb: 2
      }}
    >
      <Toolbar sx={{ px: { xs: 2, md: 4 } }}>
        <Box sx={{ 
          display: 'flex', 
          alignItems: 'center', 
          p: 1, 
          borderRadius: 2,
          backgroundColor: '#F2F2F7',
          mr: 2 
        }}>
          <AnalyticsIcon sx={{ fontSize: 24, color: 'primary.main' }} />
        </Box>
        
        <Box sx={{ flexGrow: 1 }}>
          <Typography variant="h5" component="h1" fontWeight="600" color="#1D1D1F">
            Conversation Analytics
          </Typography>
          <Typography variant="body2" sx={{ color: '#86868B', mt: 0.5 }}>
            Real-time insights into your bot conversations
          </Typography>
        </Box>
        
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          {totalConversations > 0 && (
            <Chip
              label={`${totalConversations.toLocaleString()} Conversations`}
              color="primary"
              variant="filled"
              sx={{ 
                fontWeight: '500',
                backgroundColor: 'primary.main',
                color: 'white',
                borderRadius: 2,
                '&:hover': {
                  backgroundColor: 'primary.dark',
                }
              }}
            />
          )}
          
          {lastUpdated && (
            <Typography variant="caption" sx={{ color: '#86868B', whiteSpace: 'nowrap' }}>
              Updated: {new Date(lastUpdated).toLocaleTimeString()}
            </Typography>
          )}
          
          <Tooltip title="Refresh Data">
            <IconButton 
              onClick={onRefresh}
              sx={{ 
                color: 'primary.main',
                backgroundColor: '#F2F2F7',
                '&:hover': { 
                  backgroundColor: '#E5E5EA',
                  transform: 'scale(1.05)',
                },
                transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
              }}
            >
              <RefreshIcon />
            </IconButton>
          </Tooltip>
          
          <Tooltip title="About Dashboard">
            <IconButton 
              onClick={onInfoClick}
              sx={{ 
                color: 'primary.main',
                backgroundColor: '#F2F2F7',
                '&:hover': { 
                  backgroundColor: '#E5E5EA',
                  transform: 'scale(1.05)',
                },
                transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
              }}
            >
              <InfoIcon />
            </IconButton>
          </Tooltip>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default DashboardHeader; 