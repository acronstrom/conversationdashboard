import React from "react";
import {
  Grid,
  Paper,
  Typography,
  Box,
  Fade,
  Zoom,
} from "@mui/material";
import {
  TrendingUp as TrendingUpIcon,
  People as PeopleIcon,
  Chat as ChatIcon,
  Speed as SpeedIcon,
  RecordVoiceOver as VoiceIcon,
  Email as EmailIcon,
  SmartToy as BotIcon,
} from "@mui/icons-material";

const StatsSummary = ({ dataMap, totalConversations, selectedCustomers, selectedBotType, onBotTypeFilter }) => {
  // Count bots by type
  let chatBots = 0, voiceBots = 0, emailBots = 0;
  Array.from(dataMap.values()).forEach(({ data }) => {
    Object.keys(data).forEach((botName) => {
      const lower = botName.toLowerCase();
      if (lower.includes('voice')) voiceBots++;
      else if (lower.includes('email')) emailBots++;
      else chatBots++;
    });
  });
  const totalBots = chatBots + voiceBots + emailBots;

  const stats = [
    {
      title: selectedBotType ? `${selectedBotType.charAt(0).toUpperCase() + selectedBotType.slice(1)} Bot Conversations` : "Total Conversations",
      value: totalConversations.toLocaleString(),
      icon: <ChatIcon />,
      color: "primary.main",
      backgroundColor: "#F2F2F7",
    },
    {
      title: "Active Solutions",
      value: dataMap.size,
      icon: <PeopleIcon />,
      color: "#34C759",
      backgroundColor: "#F2F2F7",
    },
    {
      title: "Total Bots",
      value: totalBots,
      icon: <SpeedIcon />,
      color: "#FF9500",
      backgroundColor: "#F2F2F7",
    },
    {
      title: "Chat Bots",
      value: chatBots,
      icon: <BotIcon />,
      color: "primary.main",
      backgroundColor: "#F2F2F7",
      botType: "chat",
      clickable: true,
    },
    {
      title: "Voice Bots",
      value: voiceBots,
      icon: <VoiceIcon />,
      color: "#7B3DF4",
      backgroundColor: "#F2F2F7",
      botType: "voice",
      clickable: true,
    },
    {
      title: "Email Bots",
      value: emailBots,
      icon: <EmailIcon />,
      color: "#3D1A7A",
      backgroundColor: "#F2F2F7",
      botType: "email",
      clickable: true,
    },
    {
      title: "Filtered Customers",
      value: selectedCustomers.length || "All",
      icon: <TrendingUpIcon />,
      color: "#5856D6",
      backgroundColor: "#F2F2F7",
    },
  ];

  // Arrange stats into two rows, max 4 per row
  const firstRowStats = [
    stats[0], // Total Conversations
    stats[1], // Active Solutions
    stats[2], // Total Bots
    stats[6], // Filtered Customers
  ];
  const secondRowStats = [
    stats[3], // Chat Bots
    stats[4], // Voice Bots
    stats[5], // Email Bots
  ];

  return (
    <Fade in timeout={600}>
      <Box sx={{ mb: 3 }}>
        <Grid container spacing={3} sx={{ mb: 1 }} justifyContent="stretch" alignItems="stretch">
          {firstRowStats.map((stat, index) => {
            const isFiltered = stat.title.includes("Bot Conversations");
            return (
              <Grid item xs={12} sm={6} md={3} lg={3} xl={3} key={stat.title} sx={{ display: 'flex', flex: 1 }}>
                <Zoom in timeout={800 + index * 200}>
                  <Paper
                    elevation={0}
                    sx={{
                      p: 3,
                      width: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      backgroundColor: isFiltered ? '#F0EBFF' : '#FFFFFF',
                      borderRadius: 3,
                      border: isFiltered ? '2px solid #5C2DB5' : '1px solid rgba(0, 0, 0, 0.06)',
                      position: 'relative',
                      overflow: 'hidden',
                      '&:hover': {
                        transform: 'translateY(-2px)',
                        boxShadow: isFiltered 
                          ? '0px 12px 20px rgba(92, 45, 181, 0.2), 0px 6px 8px rgba(92, 45, 181, 0.1)'
                          : '0px 10px 15px rgba(0, 0, 0, 0.1), 0px 4px 6px rgba(0, 0, 0, 0.05)',
                        backgroundColor: isFiltered ? '#E6DDFF' : '#F9F9F9',
                      },
                      transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                    }}
                  >
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Box
                      sx={{
                        p: 1.5,
                        borderRadius: 2,
                        backgroundColor: stat.backgroundColor,
                        mr: 2,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      {React.cloneElement(stat.icon, { 
                        sx: { fontSize: 20, color: stat.color } 
                      })}
                    </Box>
                    <Typography variant="h6" fontWeight="600" color="#1D1D1F">
                      {stat.title}
                    </Typography>
                  </Box>
                  <Typography 
                    variant="h4" 
                    fontWeight="700" 
                    sx={{ 
                      color: '#1D1D1F',
                      mb: 1,
                      letterSpacing: '-0.02em',
                    }}
                  >
                    {stat.value}
                  </Typography>
                  <Typography 
                    variant="body2" 
                    sx={{ 
                      color: '#86868B',
                      lineHeight: 1.4,
                    }}
                  >
                    {stat.title === "Filtered Customers" && selectedCustomers.length === 0 
                      ? "Showing all customers" 
                      : stat.title.includes("Bot Conversations")
                      ? `Filtered by ${selectedBotType} bots`
                      : "Active in selected period"
                    }
                  </Typography>
                </Paper>
              </Zoom>
            </Grid>
          );
          })}
        </Grid>
        <Grid container spacing={3} justifyContent="stretch" alignItems="stretch">
          {secondRowStats.map((stat, index) => {
            const isSelected = selectedBotType === stat.botType;
            return (
              <Grid item xs={12} sm={6} md={3} lg={3} xl={3} key={stat.title} sx={{ display: 'flex', flex: 1 }}>
                <Zoom in timeout={1200 + index * 200}>
                  <Paper
                    elevation={0}
                    onClick={() => stat.clickable && onBotTypeFilter && onBotTypeFilter(stat.botType)}
                    sx={{
                      p: 3,
                      width: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      backgroundColor: isSelected ? '#F0EBFF' : '#FFFFFF',
                      borderRadius: 3,
                      border: isSelected ? '2px solid #5C2DB5' : '1px solid rgba(0, 0, 0, 0.06)',
                      position: 'relative',
                      overflow: 'hidden',
                      cursor: stat.clickable ? 'pointer' : 'default',
                      '&:hover': {
                        transform: 'translateY(-2px)',
                        boxShadow: isSelected 
                          ? '0px 12px 20px rgba(92, 45, 181, 0.2), 0px 6px 8px rgba(92, 45, 181, 0.1)'
                          : '0px 10px 15px rgba(0, 0, 0, 0.1), 0px 4px 6px rgba(0, 0, 0, 0.05)',
                        backgroundColor: isSelected ? '#E6DDFF' : '#F9F9F9',
                      },
                      transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                    }}
                  >
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Box
                      sx={{
                        p: 1.5,
                        borderRadius: 2,
                        backgroundColor: stat.backgroundColor,
                        mr: 2,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      {React.cloneElement(stat.icon, { 
                        sx: { fontSize: 20, color: stat.color } 
                      })}
                    </Box>
                    <Typography variant="h6" fontWeight="600" color="#1D1D1F">
                      {stat.title}
                    </Typography>
                  </Box>
                  <Typography 
                    variant="h4" 
                    fontWeight="700" 
                    sx={{ 
                      color: '#1D1D1F',
                      mb: 1,
                      letterSpacing: '-0.02em',
                    }}
                  >
                    {stat.value}
                  </Typography>
                  <Typography 
                    variant="body2" 
                    sx={{ 
                      color: '#86868B',
                      lineHeight: 1.4,
                    }}
                  >
                    {stat.title === "Filtered Customers" && selectedCustomers.length === 0 
                      ? "Showing all customers" 
                      : "Active in selected period"
                    }
                  </Typography>
                </Paper>
              </Zoom>
            </Grid>
          );
          })}
        </Grid>
      </Box>
    </Fade>
  );
};

export default StatsSummary; 