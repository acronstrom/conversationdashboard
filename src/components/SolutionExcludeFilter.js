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
  BlockOutlined as ExcludeIcon,
  Clear as ClearIcon,
} from "@mui/icons-material";

const SolutionExcludeFilter = ({ 
  allSolutions, 
  excludedSolutions, 
  onExcludedSolutionsChange 
}) => {
  return (
    <Fade in timeout={1100}>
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
            backgroundColor: '#FFEBEE',
            mr: 2 
          }}>
            <ExcludeIcon sx={{ fontSize: 20, color: '#D32F2F' }} />
          </Box>
          <Typography variant="h6" fontWeight="600" color="#1D1D1F">
            Exclude Solutions
          </Typography>
        </Box>
        
        <Zoom in timeout={1300}>
          <Autocomplete
            multiple
            options={allSolutions}
            value={excludedSolutions}
            onChange={onExcludedSolutionsChange}
            renderTags={(value, getTagProps) =>
              value.map((option, index) => (
                <Chip
                  key={option}
                  label={option}
                  {...getTagProps({ index })}
                  color="error"
                  variant="filled"
                  deleteIcon={<ClearIcon />}
                  sx={{
                    borderRadius: 2,
                    fontWeight: '500',
                    backgroundColor: '#D32F2F',
                    color: 'white',
                    '&:hover': {
                      backgroundColor: '#B71C1C',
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
                label="Select solutions to exclude"
                placeholder={excludedSolutions.length === 0 ? "No solutions excluded" : "Add more solutions to exclude..."}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                    backgroundColor: '#FFFFFF',
                    '&:hover': {
                      backgroundColor: '#FFF9F9',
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
                  backgroundColor: '#FFEBEE',
                },
                '&.Mui-focused': {
                  backgroundColor: '#FFCDD2',
                }
              }
            }}
          />
        </Zoom>
        
        {excludedSolutions.length > 0 && (
          <Fade in timeout={500}>
            <Typography 
              variant="body2" 
              color="#D32F2F" 
              sx={{ mt: 2, fontStyle: 'italic' }}
            >
              Excluding {excludedSolutions.length} solution{excludedSolutions.length !== 1 ? 's' : ''} from display
            </Typography>
          </Fade>
        )}
      </Paper>
    </Fade>
  );
};

export default SolutionExcludeFilter;

