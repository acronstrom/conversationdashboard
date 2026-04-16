import React from "react";
import {
  Box,
  Button,
  Stack,
  Paper,
  Typography,
  Fade,
  Zoom,
} from "@mui/material";
import {
  DateRange as DateRangeIcon,
  GetApp as ExportIcon,
  Search as SearchIcon,
  TrendingUp as TrendIcon,
  CalendarMonth as CalendarIcon,
} from "@mui/icons-material";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import { subWeeks, subMonths, endOfToday, startOfYear, endOfYear } from "date-fns";

const PRESETS = [
  { label: "1W", desc: "1 week", getRange: () => [subWeeks(endOfToday(), 1), endOfToday()] },
  { label: "2W", desc: "2 weeks", getRange: () => [subWeeks(endOfToday(), 2), endOfToday()] },
  { label: "1M", desc: "1 month", getRange: () => [subMonths(endOfToday(), 1), endOfToday()] },
  { label: "2M", desc: "2 months", getRange: () => [subMonths(endOfToday(), 2), endOfToday()] },
  { label: "3M", desc: "3 months", getRange: () => [subMonths(endOfToday(), 3), endOfToday()] },
  { label: "4M", desc: "4 months", getRange: () => [subMonths(endOfToday(), 4), endOfToday()] },
  { label: "5M", desc: "5 months", getRange: () => [subMonths(endOfToday(), 5), endOfToday()] },
  { label: "6M", desc: "6 months", getRange: () => [subMonths(endOfToday(), 6), endOfToday()] },
  { label: "Year", desc: "Current year", getRange: () => [startOfYear(new Date()), endOfYear(new Date())] },
  { label: "Q1", desc: "Q1 (Jan-Mar)", getRange: () => {
      const currentYear = new Date().getFullYear();
      const q1Start = new Date(currentYear, 0, 1); // January 1st of current year
      const q1End = new Date(currentYear, 2, 31, 23, 59, 59); // March 31st of current year
      return [q1Start, q1End];
    }
  },
  { label: "Q2", desc: "Q2 (Apr-Jun)", getRange: () => {
      const currentYear = new Date().getFullYear();
      const q2Start = new Date(currentYear, 3, 1); // April 1st of current year
      const q2End = new Date(currentYear, 5, 30, 23, 59, 59); // June 30th of current year
      return [q2Start, q2End];
    }
  },
  { label: "Q3", desc: "Q3 (Jul-Sep)", getRange: () => {
      const currentYear = new Date().getFullYear();
      const q3Start = new Date(currentYear, 6, 1); // July 1st of current year
      const q3End = new Date(currentYear, 8, 30, 23, 59, 59); // September 30th of current year
      return [q3Start, q3End];
    }
  },
  { label: "Q4", desc: "Q4 (Oct-Dec)", getRange: () => {
      const currentYear = new Date().getFullYear();
      const q4Start = new Date(currentYear, 9, 1); // October 1st of current year
      const q4End = new Date(currentYear, 11, 31, 23, 59, 59); // December 31st of current year
      return [q4Start, q4End];
    }
  },
];

function isSameDay(a, b) {
  return a && b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

function isPresetActive(startValue, endValue, preset) {
  if (!startValue || !endValue) return false;
  const [presetStart, presetEnd] = preset.getRange();
  return isSameDay(startValue, presetStart) && isSameDay(endValue, presetEnd);
}

const DateRangePicker = ({ 
  startValue, 
  endValue, 
  onStartChange, 
  onEndChange, 
  onSubmit, 
  onExport, 
  onFetchQuarterly,
  onFetchMonthly,
  loading, 
  quarterlyLoading,
  monthlyLoading,
  hasData 
}) => {

  const handlePreset = (preset) => {
    const [presetStart, presetEnd] = preset.getRange();
    onStartChange(presetStart);
    onEndChange(presetEnd);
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
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, gap: 2, flexWrap: 'wrap' }}>
          <Box sx={{ 
            display: 'flex', 
            alignItems: 'center', 
            p: 1, 
            borderRadius: 2,
            backgroundColor: '#F2F2F7',
            mr: 2 
          }}>
            <DateRangeIcon sx={{ fontSize: 20, color: 'primary.main' }} />
          </Box>
          <Typography variant="h6" fontWeight="600" color="#1D1D1F" sx={{ mr: 2 }}>
            Date Range Selection
          </Typography>
          <Stack direction="row" spacing={1}>
            {PRESETS.map((preset) => (
              <Button
                key={preset.label}
                size="small"
                variant={isPresetActive(startValue, endValue, preset) ? "contained" : "outlined"}
                color={isPresetActive(startValue, endValue, preset) ? "primary" : "inherit"}
                sx={{
                  minWidth: 36,
                  px: 2,
                  fontWeight: 600,
                  borderRadius: 2,
                  backgroundColor: isPresetActive(startValue, endValue, preset) ? 'primary.main' : '#F2F2F7',
                  color: isPresetActive(startValue, endValue, preset) ? 'white' : '#1D1D1F',
                  border: isPresetActive(startValue, endValue, preset) ? 'none' : '1px solid #E5E5EA',
                  boxShadow: 'none',
                  '&:hover': {
                    backgroundColor: isPresetActive(startValue, endValue, preset) ? 'primary.dark' : '#E5E5EA',
                  },
                  transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                }}
                onClick={() => handlePreset(preset)}
              >
                {preset.label}
              </Button>
            ))}
          </Stack>
        </Box>
        
        <Stack 
          direction={{ xs: 'column', md: 'row' }} 
          spacing={3} 
          alignItems="center"
          sx={{ mb: 3 }}
        >
          <LocalizationProvider dateAdapter={AdapterDateFns}>
            <DateTimePicker
              label="Start Date & Time"
              value={startValue}
              onChange={onStartChange}
              slotProps={{
                textField: {
                  variant: "outlined",
                  fullWidth: true,
                  sx: {
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2,
                      backgroundColor: '#FFFFFF',
                      '&:hover': {
                        backgroundColor: '#F9F9F9',
                      },
                      '&.Mui-focused': {
                        backgroundColor: '#FFFFFF',
                      }
                    }
                  }
                }
              }}
            />
          </LocalizationProvider>
          
          <Typography variant="body2" color="#86868B" sx={{ display: { xs: 'none', md: 'block' } }}>
            to
          </Typography>
          
          <LocalizationProvider dateAdapter={AdapterDateFns}>
            <DateTimePicker
              label="End Date & Time"
              value={endValue}
              onChange={onEndChange}
              slotProps={{
                textField: {
                  variant: "outlined",
                  fullWidth: true,
                  sx: {
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2,
                      backgroundColor: '#FFFFFF',
                      '&:hover': {
                        backgroundColor: '#F9F9F9',
                      },
                      '&.Mui-focused': {
                        backgroundColor: '#FFFFFF',
                      }
                    }
                  }
                }
              }}
            />
          </LocalizationProvider>
        </Stack>
        
        <Stack 
          direction={{ xs: 'column', sm: 'row' }} 
          spacing={2} 
          justifyContent="center"
          flexWrap="wrap"
        >
          <Zoom in timeout={1000}>
            <Button
              variant="contained"
              size="large"
              onClick={onSubmit}
              disabled={loading}
              startIcon={<SearchIcon />}
              sx={{
                borderRadius: 2,
                px: 4,
                py: 1.5,
                backgroundColor: 'primary.main',
                color: 'white',
                fontWeight: 600,
                '&:hover': {
                  backgroundColor: 'primary.dark',
                  transform: 'translateY(-1px)',
                },
                '&:disabled': {
                  backgroundColor: '#AEAEB2',
                  color: '#8E8E93',
                  transform: 'none',
                },
                transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
              }}
            >
              {loading ? 'Loading...' : 'Fetch Data'}
            </Button>
          </Zoom>

          <Zoom in timeout={1100}>
            <Button
              variant="outlined"
              size="large"
              onClick={onFetchQuarterly}
              disabled={quarterlyLoading}
              startIcon={<TrendIcon />}
              sx={{
                borderRadius: 2,
                px: 3,
                py: 1.5,
                borderColor: '#1976D2',
                color: '#1976D2',
                borderWidth: '1.5px',
                fontWeight: 600,
                '&:hover': {
                  borderColor: '#1565C0',
                  backgroundColor: '#1976D2',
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
              {quarterlyLoading ? 'Loading...' : 'Quarterly'}
            </Button>
          </Zoom>

          <Zoom in timeout={1150}>
            <Button
              variant="outlined"
              size="large"
              onClick={onFetchMonthly}
              disabled={monthlyLoading}
              startIcon={<CalendarIcon />}
              sx={{
                borderRadius: 2,
                px: 3,
                py: 1.5,
                borderColor: '#34C759',
                color: '#34C759',
                borderWidth: '1.5px',
                fontWeight: 600,
                '&:hover': {
                  borderColor: '#30B551',
                  backgroundColor: '#34C759',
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
              {monthlyLoading ? 'Loading...' : 'Monthly'}
            </Button>
          </Zoom>
          
          <Zoom in timeout={1200}>
            <Button
              variant="outlined"
              size="large"
              onClick={onExport}
              disabled={!hasData}
              startIcon={<ExportIcon />}
              sx={{
                borderRadius: 2,
                px: 3,
                py: 1.5,
                borderColor: 'primary.main',
                color: 'primary.main',
                borderWidth: '1.5px',
                fontWeight: 600,
                '&:hover': {
                  borderColor: 'primary.dark',
                  backgroundColor: 'primary.main',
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
              Export CSV
            </Button>
          </Zoom>
        </Stack>
      </Paper>
    </Fade>
  );
};

export default DateRangePicker; 