import React from "react";
import {
  Autocomplete,
  TextField,
  Chip,
  Paper,
  Typography,
  Box,
  Fade,
  Zoom,
} from "@mui/material";
import {
  FilterList as FilterIcon,
  Clear as ClearIcon,
} from "@mui/icons-material";

const CustomerFilter = ({ 
  allCustomers, 
  selectedCustomers, 
  onCustomerChange 
}) => {
  return (
    <Fade in timeout={1000}>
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
            <FilterIcon sx={{ fontSize: 20, color: '#007AFF' }} />
          </Box>
          <Typography variant="h6" fontWeight="600" color="#1D1D1F">
            Customer Filter
          </Typography>
        </Box>
        
        <Zoom in timeout={1200}>
          <Autocomplete
            multiple
            options={allCustomers}
            value={selectedCustomers}
            onChange={onCustomerChange}
            renderTags={(value, getTagProps) =>
              value.map((option, index) => (
                <Chip
                  key={option}
                  label={option}
                  {...getTagProps({ index })}
                  color="primary"
                  variant="filled"
                  deleteIcon={<ClearIcon />}
                  sx={{
                    borderRadius: 2,
                    fontWeight: '500',
                    backgroundColor: 'primary.main',
                    color: 'white',
                    '&:hover': {
                      backgroundColor: 'primary.dark',
                      transform: 'scale(1.02)',
                    },
                    transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                  }}
                />
              ))
            }
            renderInput={(params) => (
              <TextField
                {...params}
                variant="outlined"
                label="Select customers to filter"
                placeholder={selectedCustomers.length === 0 ? "All customers will be shown" : "Add more customers..."}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                    backgroundColor: '#FFFFFF',
                    '&:hover': {
                      backgroundColor: '#F9F9F9',
                    },
                    '&.Mui-focused': {
                      backgroundColor: '#FFFFFF',
                    },
                    '& .MuiAutocomplete-tag': {
                      margin: '2px',
                    }
                  }
                }}
              />
            )}
            sx={{
              '& .MuiAutocomplete-paper': {
                borderRadius: 2,
                boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.1), 0px 2px 4px rgba(0, 0, 0, 0.06)',
              },
              '& .MuiAutocomplete-option': {
                borderRadius: 1,
                margin: '2px 8px',
                '&:hover': {
                  backgroundColor: '#F2F2F7',
                },
                '&.Mui-focused': {
                  backgroundColor: '#E5E5EA',
                }
              }
            }}
          />
        </Zoom>
        
        {selectedCustomers.length > 0 && (
          <Fade in timeout={500}>
            <Typography 
              variant="body2" 
              color="#86868B" 
              sx={{ mt: 2, fontStyle: 'italic' }}
            >
              Showing data for {selectedCustomers.length} selected customer{selectedCustomers.length !== 1 ? 's' : ''}
            </Typography>
          </Fade>
        )}
      </Paper>
    </Fade>
  );
};

export default CustomerFilter; 