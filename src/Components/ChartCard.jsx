import { Box, Typography } from "@mui/material";

const ChartCard = ({ title, rightContent, children }) => {
  return (
    <Box
      flex="1"
      minWidth="300px"
      p={2}
      borderRadius="12px"
      bgcolor="#fff"
      boxShadow="0 2px 8px rgba(0,0,0,0.05)"
    >
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h6" fontWeight="bold" color="#000">
          {title}
        </Typography>
        {rightContent}
      </Box>
      {children}
    </Box>
  );
};

export default ChartCard;
