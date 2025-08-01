import React, { useContext } from 'react';
import { Box, IconButton, useTheme, InputBase, Typography } from "@mui/material";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import NotificationsOutlinedIcon from "@mui/icons-material/NotificationsOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import PersonOutlinedIcon from "@mui/icons-material/PersonOutlined";
import SearchIcon from "@mui/icons-material/Search";
import { ColorModeContext, tokens } from '../../Theme';

function Topbar() {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const colorMode = useContext(ColorModeContext);

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        px: 3,
        py: 1.5,
        backgroundColor: theme.palette.background.default,
        boxShadow: '0 1px 4px rgba(0,0,0,0.1)'
      }}
    >
      {/* Left: Dashboard title */}
      <Box sx={{ minWidth: '150px' }}>
        <Typography variant="h5" fontWeight="bold" color="textPrimary">
          Dashboard
        </Typography>
      </Box>

      {/* Center: Search bar */}
      <Box
        sx={{
          flex: 1,
          maxWidth: '500px',
          mx: 3,
          display: 'flex',
          alignItems: 'center',
          backgroundColor: theme.palette.mode === 'dark' ? colors.primary[500] : '#f0f0f0',
          borderRadius: '8px',
          padding: '4px 12px',
        }}
      >
        <InputBase
          placeholder="Search..."
          sx={{
            ml: 1,
            flex: 1,
            color: theme.palette.mode === 'dark' ? '#fff' : '#000'
          }}
        />
        <IconButton>
          <SearchIcon sx={{ color: theme.palette.mode === 'dark' ? '#fff' : '#000' }} />
        </IconButton>
      </Box>

      {/* Right: Icons + Profile */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <IconButton onClick={colorMode.toggleColorMode}>
          {theme.palette.mode === 'dark' ? <DarkModeOutlinedIcon /> : <LightModeOutlinedIcon />}
        </IconButton>
        <IconButton><NotificationsOutlinedIcon /></IconButton>
        <IconButton><SettingsOutlinedIcon /></IconButton>

        {/* Name and role with icon */}
        <Box display="flex" alignItems="center" gap={1}>
          <Box display="flex" flexDirection="column" alignItems="flex-end">
            <Typography variant="body1" fontWeight="500" color="textPrimary">
              Louis Anderson
            </Typography>
            <Typography variant="caption" color="textSecondary">
              Super Admin
            </Typography>
          </Box>
          <IconButton>
            <PersonOutlinedIcon />
          </IconButton>
        </Box>
      </Box>
    </Box>
  );
}

export default Topbar;
