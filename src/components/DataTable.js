import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
  List,
  ListItem,
  ListItemText,
  Paper,
  Box,
  Fade,
  Zoom,
  Chip,
  IconButton,
  Tooltip,
  TextField,
} from "@mui/material";
import {
  TableChart as TableIcon,
  ExpandMore as ExpandIcon,
  ExpandLess as CollapseIcon,
  SmartToy as ChatBotIcon,
  RecordVoiceOver as VoiceBotIcon,
  Email as EmailBotIcon,
} from "@mui/icons-material";

const DataTable = ({ dataMap, selectedBotType }) => {
  const [expandedRows, setExpandedRows] = React.useState(new Set());
  const [filter, setFilter] = React.useState("");

  const toggleRow = (solutionName) => {
    const newExpanded = new Set(expandedRows);
    if (newExpanded.has(solutionName)) {
      newExpanded.delete(solutionName);
    } else {
      newExpanded.add(solutionName);
    }
    setExpandedRows(newExpanded);
  };

  // Helper function to determine bot type
  const getBotType = (botName) => {
    const lower = botName.toLowerCase();
    if (lower.includes('voice')) return 'voice';
    if (lower.includes('email')) return 'email';
    return 'chat';
  };

  // Filter solutions based on bot type
  const filterByBotType = (entries) => {
    if (!selectedBotType) return entries;
    
    return entries.filter(([solutionName, results]) => {
      // Check if this solution has any bots of the selected type
      return Object.keys(results.data).some(botName => 
        getBotType(botName) === selectedBotType
      );
    });
  };

  // Helper function to calculate filtered total conversations for a solution
  const getFilteredSolutionTotal = (results) => {
    if (!selectedBotType) return results.sumData;
    
    return Object.entries(results.data)
      .filter(([botName]) => getBotType(botName) === selectedBotType)
      .reduce((sum, [, numConversations]) => sum + numConversations, 0);
  };

  // Prepare and filter/sort data
  const filteredSortedEntries = filterByBotType(
    Array.from(dataMap.entries())
      .filter(([solutionName]) =>
        solutionName.toLowerCase().includes(filter.toLowerCase())
      )
      .sort(([a], [b]) => a.localeCompare(b))
  );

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
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
          <Box sx={{ 
            display: 'flex', 
            alignItems: 'center', 
            p: 1, 
            borderRadius: 2,
            backgroundColor: '#F2F2F7',
            mr: 2 
          }}>
            <TableIcon sx={{ fontSize: 20, color: 'primary.main' }} />
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Typography variant="h6" fontWeight="600" color="#1D1D1F">
              Detailed Breakdown by Solution and Bots
            </Typography>
            {selectedBotType && (
              <Chip
                label={`Filtered by ${selectedBotType.charAt(0).toUpperCase() + selectedBotType.slice(1)} Bots`}
                color="primary"
                size="small"
                sx={{
                  backgroundColor: 'primary.main',
                  color: 'white',
                  fontWeight: '500',
                }}
              />
            )}
          </Box>
        </Box>

        {/* Filter Box */}
        <Box sx={{ mb: 2, maxWidth: 320 }}>
          <TextField
            label="Filter by Solution Name"
            variant="outlined"
            size="small"
            fullWidth
            value={filter}
            onChange={e => setFilter(e.target.value)}
          />
        </Box>

        <Zoom in timeout={1000}>
          <Table
            sx={{ 
              minWidth: 650,
              '& .MuiTableCell-root': {
                borderColor: 'rgba(0, 0, 0, 0.06)',
              }
            }}
            size="medium"
            aria-label="detailed breakdown"
          >
            <TableHead>
              <TableRow sx={{ backgroundColor: '#F9F9F9' }}>
                <TableCell sx={{ fontWeight: '600', color: '#1D1D1F' }}>
                  Solution Name
                </TableCell>
                <TableCell sx={{ fontWeight: '600', color: '#1D1D1F' }}>
                  {selectedBotType ? `${selectedBotType.charAt(0).toUpperCase() + selectedBotType.slice(1)} Bot Conversations` : 'Total Conversations'}
                </TableCell>
                <TableCell sx={{ fontWeight: '600', color: '#1D1D1F' }}>
                  Breakdown by Bots
                </TableCell>
                <TableCell sx={{ fontWeight: '600', color: '#1D1D1F', width: 50 }}>
                  Actions
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredSortedEntries.map(
                ([solutionName, results], index) => (
                  <React.Fragment key={solutionName}>
                    <TableRow
                      sx={{
                        backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#F9F9F9',
                        '&:hover': {
                          backgroundColor: '#F2F2F7',
                          transform: 'scale(1.01)',
                        },
                        transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                        cursor: 'pointer',
                      }}
                      onClick={() => toggleRow(solutionName)}
                    >
                      <TableCell>
                        <Typography variant="body1" fontWeight="600" color="#1D1D1F">
                          {solutionName}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={getFilteredSolutionTotal(results).toLocaleString()}
                          color="primary"
                          sx={{
                            fontWeight: 500,
                            backgroundColor: 'primary.main',
                            color: 'white',
                            borderRadius: 2,
                            minWidth: 60,
                            textAlign: 'center',
                          }}
                        />
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" color="#86868B">
                          {selectedBotType 
                            ? Object.keys(results.data).filter(botName => getBotType(botName) === selectedBotType).length
                            : Object.keys(results.data).length
                          } {selectedBotType ? `${selectedBotType} ` : ''}bot{
                            (selectedBotType 
                              ? Object.keys(results.data).filter(botName => getBotType(botName) === selectedBotType).length
                              : Object.keys(results.data).length) !== 1 ? 's' : ''
                          }
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Tooltip title={expandedRows.has(solutionName) ? "Collapse" : "Expand"}>
                          <IconButton size="small">
                            {expandedRows.has(solutionName) ? <CollapseIcon /> : <ExpandIcon />}
                          </IconButton>
                        </Tooltip>
                      </TableCell>
                    </TableRow>
                    {expandedRows.has(solutionName) && (
                      <TableRow>
                        <TableCell colSpan={4} sx={{ p: 0, border: 0 }}>
                          <Fade in timeout={300}>
                            <Box sx={{ 
                              p: 2, 
                              backgroundColor: '#F2F2F7',
                              borderTop: '1px solid rgba(0, 0, 0, 0.06)',
                            }}>
                              <List dense>
                                {(() => {
                                  const filteredBots = Object.entries(results.data)
                                    .filter(([botName]) => !selectedBotType || getBotType(botName) === selectedBotType)
                                    .sort(([, a], [, b]) => b - a); // Sort by number of conversations (descending)
                                  
                                  // Find the longest bot name for alignment
                                  const longestNameLength = Math.max(...filteredBots.map(([botName]) => botName.length));
                                  const baseWidth = Math.min(Math.max(longestNameLength * 8 + 60, 200), 400); // Calculate width based on longest name
                                  
                                  return filteredBots.map(([botName, numConversations]) => (
                                    <ListItem 
                                      key={botName} 
                                      disablePadding
                                      sx={{ 
                                        mb: 1,
                                        p: 1.5,
                                        borderRadius: 2,
                                        backgroundColor: '#FFFFFF',
                                        border: '1px solid rgba(0, 0, 0, 0.06)',
                                        '&:hover': {
                                          backgroundColor: '#F9F9F9',
                                          transform: 'translateX(4px)',
                                        },
                                        transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                                      }}
                                    >
                                      <Box sx={{ 
                                        display: 'flex', 
                                        alignItems: 'center',
                                        width: '100%'
                                      }}>
                                        <Box sx={{ 
                                          width: baseWidth,
                                          pr: 2
                                        }}>
                                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                                            {getBotType(botName) === 'voice' && <VoiceBotIcon sx={{ fontSize: 16, color: '#7B3DF4' }} />}
                                            {getBotType(botName) === 'email' && <EmailBotIcon sx={{ fontSize: 16, color: '#3D1A7A' }} />}
                                            {getBotType(botName) === 'chat' && <ChatBotIcon sx={{ fontSize: 16, color: 'primary.main' }} />}
                                            <Typography variant="body2" fontWeight="600" color="#1D1D1F">
                                              {botName}
                                            </Typography>
                                          </Box>
                                          <Typography variant="caption" color="#86868B">
                                            {((numConversations / getFilteredSolutionTotal(results)) * 100).toFixed(1)}% of {selectedBotType ? `${selectedBotType} bot` : 'total'} conversations
                                          </Typography>
                                        </Box>
                                        <Chip
                                          label={numConversations.toLocaleString()}
                                          size="small"
                                          color="secondary"
                                          variant="outlined"
                                          sx={{
                                            borderColor: '#5856D6',
                                            color: '#5856D6',
                                            fontWeight: '500',
                                            minWidth: 80,
                                          }}
                                        />
                                      </Box>
                                    </ListItem>
                                  ));
                                })()}
                              </List>
                            </Box>
                          </Fade>
                        </TableCell>
                      </TableRow>
                    )}
                  </React.Fragment>
                )
              )}
            </TableBody>
          </Table>
        </Zoom>

        {dataMap.size === 0 && (
          <Box sx={{ textAlign: 'center', py: 4 }}>
            <Typography variant="body1" color="#86868B">
              No data available for the selected filters
            </Typography>
          </Box>
        )}
      </Paper>
    </Fade>
  );
};

export default DataTable; 