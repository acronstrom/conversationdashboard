import React, { useState } from "react";
import {
  Paper,
  Typography,
  Box,
  Fade,
  Zoom,
  Modal,
  IconButton,
  Backdrop,
} from "@mui/material";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import {
  TrendingUp as TrendingUpIcon,
  Close as CloseIcon,
  Fullscreen as FullscreenIcon,
} from "@mui/icons-material";

const ConversationsBarChart = ({ data }) => {
  const [modalOpen, setModalOpen] = useState(false);

  const handleOpenModal = () => {
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <Paper
          elevation={0}
          sx={{
            p: 2,
            backgroundColor: '#FFFFFF',
            border: '1px solid rgba(0, 0, 0, 0.06)',
            borderRadius: 2,
            boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.1), 0px 2px 4px rgba(0, 0, 0, 0.06)',
          }}
        >
          <Typography variant="subtitle2" fontWeight="600" color="#1D1D1F">
            {label}
          </Typography>
          <Typography variant="body2" color="#86868B">
            Conversations: {payload[0].value.toLocaleString()}
          </Typography>
        </Paper>
      );
    }
    return null;
  };

  return (
    <>
      <Fade in timeout={800}>
        <Paper
          elevation={0}
          sx={{
            p: 3,
            mb: 3,
            backgroundColor: '#FFFFFF',
            borderRadius: 3,
            border: '1px solid rgba(0, 0, 0, 0.06)',
            cursor: 'pointer',
            transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
            '&:hover': {
              transform: 'translateY(-2px)',
              boxShadow: '0px 8px 16px rgba(0, 0, 0, 0.1), 0px 4px 8px rgba(0, 0, 0, 0.06)',
              borderColor: 'primary.main',
            },
          }}
          onClick={handleOpenModal}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <Box sx={{ 
                display: 'flex', 
                alignItems: 'center', 
                p: 1, 
                borderRadius: 2,
                backgroundColor: '#F2F2F7',
                mr: 2 
              }}>
                <TrendingUpIcon sx={{ fontSize: 20, color: 'primary.main' }} />
              </Box>
              <Typography variant="h6" fontWeight="600" color="#1D1D1F">
                Total Conversations by Solution
              </Typography>
            </Box>
            <IconButton
              size="small"
              sx={{
                color: 'primary.main',
                backgroundColor: '#F2F2F7',
                '&:hover': {
                  backgroundColor: '#E5E5EA',
                },
              }}
            >
              <FullscreenIcon fontSize="small" />
            </IconButton>
          </Box>

          <Zoom in timeout={1000}>
            <ResponsiveContainer width="100%" height={400}>
              <BarChart 
                data={data}
                margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#F2F2F7" />
                <XAxis 
                  dataKey="solutionName" 
                  tick={{ fontSize: 12, fill: '#86868B' }}
                  tickLine={{ stroke: '#E5E5EA' }}
                  axisLine={{ stroke: '#E5E5EA' }}
                />
                <YAxis 
                  tick={{ fontSize: 12, fill: '#86868B' }}
                  tickLine={{ stroke: '#E5E5EA' }}
                  axisLine={{ stroke: '#E5E5EA' }}
                  label={{
                    value: 'Total Conversations',
                    angle: -90,
                    position: 'insideLeft',
                    offset: -10,
                    style: { textAnchor: 'middle', fill: '#86868B', fontSize: 13, fontWeight: 500 }
                  }}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar
                  dataKey="sumData"
                  fill="#5C2DB5"
                  name="Total Conversations"
                  radius={[4, 4, 0, 0]}
                  animationDuration={2000}
                  animationEasing="ease-out"
                />
              </BarChart>
            </ResponsiveContainer>
          </Zoom>
          
          {data.length === 0 && (
            <Box sx={{ textAlign: 'center', py: 4 }}>
              <Typography variant="body1" color="#86868B">
                No data available for the selected date range
              </Typography>
            </Box>
          )}
        </Paper>
      </Fade>

      {/* Full Screen Modal */}
      <Modal
        open={modalOpen}
        onClose={handleCloseModal}
        BackdropComponent={Backdrop}
        BackdropProps={{
          timeout: 500,
          sx: { backgroundColor: 'rgba(0, 0, 0, 0.8)' }
        }}
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Fade in={modalOpen}>
          <Box
            sx={{
              width: '95vw',
              height: '95vh',
              backgroundColor: '#FFFFFF',
              borderRadius: 3,
              p: 4,
              outline: 'none',
              position: 'relative',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {/* Close Button */}
            <IconButton
              onClick={handleCloseModal}
              sx={{
                position: 'absolute',
                top: 16,
                right: 16,
                color: '#86868B',
                backgroundColor: '#F2F2F7',
                '&:hover': {
                  backgroundColor: '#E5E5EA',
                  color: '#1D1D1F',
                },
                zIndex: 1,
              }}
            >
              <CloseIcon />
            </IconButton>

            {/* Modal Header */}
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 4, pr: 8 }}>
              <Box sx={{ 
                display: 'flex', 
                alignItems: 'center', 
                p: 1.5, 
                borderRadius: 2,
                backgroundColor: '#F2F2F7',
                mr: 3 
              }}>
                <TrendingUpIcon sx={{ fontSize: 28, color: 'primary.main' }} />
              </Box>
              <Typography variant="h4" fontWeight="600" color="#1D1D1F">
                Total Conversations by Solution
              </Typography>
            </Box>

            {/* Expanded Chart */}
            <Box sx={{ flex: 1, minHeight: 0 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart 
                  data={data}
                  margin={{ top: 40, right: 40, left: 40, bottom: 40 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#F2F2F7" />
                  <XAxis 
                    dataKey="solutionName" 
                    tick={{ fontSize: 14, fill: '#86868B' }}
                    tickLine={{ stroke: '#E5E5EA' }}
                    axisLine={{ stroke: '#E5E5EA' }}
                    interval={0}
                    angle={-45}
                    textAnchor="end"
                    height={100}
                  />
                  <YAxis 
                    tick={{ fontSize: 14, fill: '#86868B' }}
                    tickLine={{ stroke: '#E5E5EA' }}
                    axisLine={{ stroke: '#E5E5EA' }}
                    label={{
                      value: 'Total Conversations',
                      angle: -90,
                      position: 'insideLeft',
                      offset: -20,
                      style: { textAnchor: 'middle', fill: '#86868B', fontSize: 16, fontWeight: 500 }
                    }}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar
                    dataKey="sumData"
                    fill="#5C2DB5"
                    name="Total Conversations"
                    radius={[8, 8, 0, 0]}
                    animationDuration={2000}
                    animationEasing="ease-out"
                  />
                </BarChart>
              </ResponsiveContainer>
            </Box>

            {data.length === 0 && (
              <Box sx={{ 
                flex: 1, 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center' 
              }}>
                <Typography variant="h6" color="#86868B">
                  No data available for the selected date range
                </Typography>
              </Box>
            )}
          </Box>
        </Fade>
      </Modal>
    </>
  );
};

export default ConversationsBarChart; 