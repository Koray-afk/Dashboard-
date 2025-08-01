import { Box, Button, Typography, LinearProgress, Chip, Avatar, IconButton } from "@mui/material";
import DownloadOutlinedIcon from "@mui/icons-material/DownloadOutlined";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import BusinessIcon from "@mui/icons-material/Business";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";
import Header from "../../Components/Header";
import ChartCard from "../../Components/ChartCard";
import LineChart from "../../Components/LineChart";
import BarChart from "../../Components/BarChart";
import AdsEngagementChart from "../../Components/AdsEngagementChart";
import BalanceChart from "../../Components/BalanceChart";

const Dashboard = () => {
  return (
    <Box m="20px">
    
      <Box display="flex" justifyContent="space-between" alignItems="center">
        {/* <Header title="Dashboard" subtitle="Welcome to your dashboard" />
        <Button
          sx={{
            backgroundColor: "#FFA500",
            color: "white",
            fontSize: "14px",
            fontWeight: "bold",
            padding: "10px 20px",
            borderRadius: "8px",
            textTransform: "none",
          }}
        >
          <DownloadOutlinedIcon sx={{ mr: "10px" }} />
          Download Reports
        </Button> */}
      </Box>

    
      <Box display="flex" gap="20px" mt="30px" flexWrap="wrap">
   
        <Box
          flex="1 1 20%"
          p="20px"
          backgroundColor="#ffffff"
          borderRadius="12px"
          minWidth="200px"
          boxShadow="0 2px 8px rgba(0, 0, 0, 0.05)"
        >
          <Typography variant="h4" fontWeight="bold" color="#000">
            562
          </Typography>
          <Typography color="#555" mt="5px">Campaign</Typography>
        </Box>

  
        <Box
          flex="1 1 20%"
          p="20px"
          backgroundColor="#ffffff"
          borderRadius="12px"
          minWidth="200px"
          boxShadow="0 2px 8px rgba(0, 0, 0, 0.05)"
        >
          <Typography variant="h4" fontWeight="bold" color="#000">
            14,565k
          </Typography>
          <Typography color="#555" mt="5px">Audience</Typography>
        </Box>

        <Box
          flex="1 1 20%"
          p="20px"
          backgroundColor="#FFA500"
          borderRadius="12px"
          minWidth="200px"
          display="flex"
          alignItems="center"
          justifyContent="space-between"
          color="#fff"
        >
          <Box>
            <Typography fontSize="14px">Spends Today</Typography>
            <Typography variant="h4" fontWeight="bold">
              $5,245
            </Typography>
          </Box>
          <Box
            width="45px"
            height="45px"
            borderRadius="50%"
            backgroundColor="#000"
            display="flex"
            alignItems="center"
            justifyContent="center"
            fontWeight="bold"
            fontSize="14px"
          >
            +5%
          </Box>
        </Box>

     
        <Box
          flex="1 1 20%"
          p="20px"
          backgroundColor="#555555"
          borderRadius="12px"
          minWidth="200px"
          display="flex"
          alignItems="center"
          justifyContent="space-between"
          color="#fff"
        >
          <Box>
            <Typography fontSize="14px">Spends Yesterday</Typography>
            <Typography variant="h4" fontWeight="bold">
              $953.55
            </Typography>
          </Box>
          <Box
            width="45px"
            height="45px"
            borderRadius="50%"
            backgroundColor="#222"
            display="flex"
            alignItems="center"
            justifyContent="center"
            fontWeight="bold"
            fontSize="14px"
          >
            +5%
          </Box>
        </Box>
      </Box>

      <Box display="flex" gap={2} mt={4} flexWrap="wrap">
    
        <ChartCard
          title="Chart Activity"
          rightContent={
            <Button
              variant="contained"
              size="small"
              sx={{
                backgroundColor: '#FFA500',
                color: '#fff',
                textTransform: 'none',
                borderRadius: '8px',
                px: 2,
                fontWeight: 600
              }}
            >
              This Month
            </Button>
          }
        >
          <Box height="300px">
            <LineChart isDashboard />
          </Box>
        </ChartCard>

      
        <ChartCard title="Transaction Overview">
          <Box height="300px">
            <BarChart isDashboard />
          </Box>
        </ChartCard>
      </Box>


      <Box display="flex" gap={2} mt={4} flexWrap="wrap">
       
        <Box flex="1 1 300px" display="flex" flexDirection="column" gap={2}>
        
          <div style={{
            display: 'flex',
            gap: '16px',
            width: '100%'
          }}>
           
            <div style={{
              flex: '1',
              backgroundColor: '#ffffff',
              borderRadius: '12px',
              padding: '20px',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)',
              minWidth: '300px'
            }}>
              <Typography variant="h6" fontWeight="bold" mb={2}>
                Campaign Goal Summary
              </Typography>
              
           
              <Box mb={2}>
                <Box display="flex" alignItems="center" justifyContent="space-between" mb={1}>
                  <Box display="flex" alignItems="center" gap={1}>
                    <LinkedInIcon sx={{ color: '#0077B5' }} />
                    <Typography fontWeight="600">LinkedIn</Typography>
                  </Box>
                  <IconButton size="small">
                    <ExpandMoreIcon />
                  </IconButton>
                </Box>
                
                <Box display="flex" justifyContent="space-between" mb={0.5}>
                  <Typography variant="body2" color="#666">Ad Campaign</Typography>
                  <Typography variant="body2" fontWeight="600">6,788/8,000</Typography>
                </Box>
                <Box display="flex" justifyContent="space-between" mb={0.5}>
                  <Typography variant="body2" color="#666">Comments</Typography>
                  <Typography variant="body2" fontWeight="600">452/800</Typography>
                </Box>
                <Box display="flex" justifyContent="space-between" mb={0.5}>
                  <Typography variant="body2" color="#666">Likes</Typography>
                  <Typography variant="body2" fontWeight="600">8,325/10,000</Typography>
                </Box>
                <Box display="flex" justifyContent="space-between" mb={0.5}>
                  <Typography variant="body2" color="#666">Bookmarked</Typography>
                  <Typography variant="body2" fontWeight="600">5,622/5,000</Typography>
                </Box>
              </Box>
              
            
              <Box mb={2}>
                <Box display="flex" alignItems="center" justifyContent="space-between">
                  <Box display="flex" alignItems="center" gap={1}>
                    <FacebookIcon sx={{ color: '#1877F2' }} />
                    <Typography fontWeight="600">Facebook</Typography>
                  </Box>
                  <IconButton size="small">
                    <ExpandMoreIcon />
                  </IconButton>
                </Box>
              </Box>
              
            
              <Box mb={2}>
                <Box display="flex" alignItems="center" justifyContent="space-between">
                  <Box display="flex" alignItems="center" gap={1}>
                    <InstagramIcon sx={{ color: '#E4405F' }} />
                    <Typography fontWeight="600">Instagram</Typography>
                  </Box>
                  <IconButton size="small">
                    <ExpandMoreIcon />
                  </IconButton>
                </Box>
              </Box>
              
            
              <Box>
                <Box display="flex" alignItems="center" justifyContent="space-between">
                  <Box display="flex" alignItems="center" gap={1}>
                    <BusinessIcon sx={{ color: '#4285F4' }} />
                    <Typography fontWeight="600">Google Business</Typography>
                  </Box>
                  <IconButton size="small">
                    <ExpandMoreIcon />
                  </IconButton>
                </Box>
              </Box>
            </div>

           
            <div style={{
              flex: '1',
              backgroundColor: '#ffffff',
              borderRadius: '12px',
              padding: '20px',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)',
              minWidth: '300px'
            }}>
              <Typography variant="h6" fontWeight="bold" mb={2}>
                Social Network Stats
              </Typography>
              
              <Box display="flex" alignItems="center" gap={2} mb={2}>
                <FacebookIcon sx={{ color: '#1877F2' }} />
                <Box flex={1}>
                  <LinearProgress 
                    variant="determinate" 
                    value={55} 
                    sx={{ 
                      height: 6, 
                      borderRadius: 3,
                      backgroundColor: '#f0f0f0',
                      '& .MuiLinearProgress-bar': {
                        backgroundColor: '#1877F2'
                      }
                    }} 
                  />
                </Box>
              </Box>
              
              <Box display="flex" alignItems="center" gap={2} mb={2}>
                <InstagramIcon sx={{ color: '#E4405F' }} />
                <Box flex={1}>
                  <LinearProgress 
                    variant="determinate" 
                    value={60} 
                    sx={{ 
                      height: 6, 
                      borderRadius: 3,
                      backgroundColor: '#f0f0f0',
                      '& .MuiLinearProgress-bar': {
                        background: 'linear-gradient(45deg, #E4405F, #833AB4)'
                      }
                    }} 
                  />
                </Box>
              </Box>
              
              <Box display="flex" alignItems="center" gap={2} mb={2}>
                <LinkedInIcon sx={{ color: '#0077B5' }} />
                <Box flex={1}>
                  <LinearProgress 
                    variant="determinate" 
                    value={50} 
                    sx={{ 
                      height: 6, 
                      borderRadius: 3,
                      backgroundColor: '#f0f0f0',
                      '& .MuiLinearProgress-bar': {
                        backgroundColor: '#0077B5'
                      }
                    }} 
                  />
                </Box>
              </Box>
              
              <Box display="flex" alignItems="center" gap={2}>
                <BusinessIcon sx={{ color: '#4285F4' }} />
                <Box flex={1}>
                  <LinearProgress 
                    variant="determinate" 
                    value={45} 
                    sx={{ 
                      height: 6, 
                      borderRadius: 3,
                      backgroundColor: '#f0f0f0',
                      '& .MuiLinearProgress-bar': {
                        backgroundColor: '#4285F4'
                      }
                    }} 
                  />
                </Box>
              </Box>
            </div>
          </div>

      
          <Box
            p="20px"
            backgroundColor="#ffffff"
            borderRadius="12px"
            boxShadow="0 2px 8px rgba(0, 0, 0, 0.05)"
          >
            <Typography variant="h6" fontWeight="bold" mb={2}>
              Recent Campaign List
            </Typography>
            
            <Box display="flex" gap={1} mb={2}>
              <Chip label="Monthly" variant="outlined" size="small" />
              <Chip label="Weekly" variant="outlined" size="small" />
              <Chip label="Daily" variant="outlined" size="small" />
            </Box>
            
          
            <Box mb={2} p={2} border="1px solid #f0f0f0" borderRadius="8px">
              <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                <Typography variant="body2" color="#666" fontWeight="600">#AD-001245</Typography>
                <Box display="flex" alignItems="center" gap={1}>
                  <TrendingDownIcon sx={{ color: '#ff4444', fontSize: 16 }} />
                  <Typography variant="body2" color="#ff4444" fontSize="12">-2% User Insight</Typography>
                </Box>
              </Box>
              <Typography variant="body1" fontWeight="600" mb={1}>
                50% OFF Floor Lamp Get it Now!
              </Typography>
              <Typography variant="body2" color="#666" mb={1}>
                Published on January 25, 2024
              </Typography>
              {/* <Box height="3px" width="100px" backgroundColor="#f0f0f0" borderRadius="4px" /> */}
              {/* <img src="src/assets/image.png"></img> */}
            </Box>
            
            {/* Campaign Entry 2 */}
            <Box p={2} border="1px solid #f0f0f0" borderRadius="8px">
              <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                <Typography variant="body2" color="#666" fontWeight="600">#AD-001245</Typography>
                <Box display="flex" alignItems="center" gap={1}>
                  <TrendingDownIcon sx={{ color: '#ff4444', fontSize: 16 }} />
                  <Typography variant="body2" color="#ff4444" fontSize="12">-2% User Insight</Typography>
                </Box>
              </Box>
              <Typography variant="body1" fontWeight="600" mb={1}>
                50% OFF Floor Lamp Get it Now!
              </Typography>
              <Typography variant="body2" color="#666" mb={1}>
                Published on January 25, 2025
              </Typography>
              {/* <Box height="30px" width="100px" backgroundColor="#f0f0f0" borderRadius="4px" /> */}
            </Box>
          </Box>
        </Box>


        <Box flex="1 1 300px" display="flex" flexDirection="column" gap={2}>
          {/* Click Summary */}
          <Box
            p="20px"
            backgroundColor="#ffffff"
            borderRadius="12px"
            boxShadow="0 2px 8px rgba(0, 0, 0, 0.05)"
          >
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
              <Typography variant="h6" fontWeight="bold">
                Click Summary
              </Typography>
              <Button
                variant="outlined"
                size="small"
                startIcon={<DownloadOutlinedIcon />}
                sx={{
                  borderColor: '#FFA500',
                  color: '#FFA500',
                  textTransform: 'none',
                  borderRadius: '8px'
                }}
              >
                Download CSV
              </Button>
            </Box>
            
            <Box display="flex" gap={1} mb={2}>
              <Chip label="Monthly" variant="outlined" size="small" />
              <Chip label="Weekly" variant="outlined" size="small" />
              <Chip label="Daily" variant="outlined" size="small" />
            </Box>
            
            <Typography variant="h3" fontWeight="bold" color="#FFA500" mb={1}>
              867,123k
            </Typography>
            <Typography variant="body2" color="#28a745" mb={2}>
              +9% from last month
            </Typography>
            
            <Box height="150px">
              <LineChart isDashboard />
            </Box>
          </Box>

        
          <Box
            p="20px"
            backgroundColor="#ffffff"
            borderRadius="12px"
            boxShadow="0 2px 8px rgba(0, 0, 0, 0.05)"
          >
            <Typography variant="h6" fontWeight="bold" mb={2}>
              Ads Engagement
            </Typography>
            
            <Box height="150px" mb={2}>
              <BarChart isDashboard />
            </Box>
            
            <Box display="flex" justifyContent="space-between">
              <Box textAlign="center">
                <Typography variant="h6" fontWeight="bold" color="#666">45%</Typography>
                <Typography variant="body2" color="#666">Krizar</Typography>
              </Box>
              <Box textAlign="center">
                <Typography variant="h6" fontWeight="bold" color="#666">52%</Typography>
                <Typography variant="body2" color="#666">Shuffle</Typography>
              </Box>
            </Box>
          </Box>

            {/* this is your balance summary */}
          <Box
            p="20px"
            backgroundColor="#ffffff"
            borderRadius="12px"
            boxShadow="0 2px 8px rgba(0, 0, 0, 0.05)"
          >
            <Typography variant="h6" fontWeight="bold" mb={2}>
              Your Balance
            </Typography>
            
            <Typography variant="h3" fontWeight="bold" color="#000" mb={1}>
              $244.55
            </Typography>
            <Typography variant="body2" color="#28a745" mb={2}>
              +2.7% than last week
            </Typography>
            
            <Box height="80px">
              <BalanceChart />
            </Box>
          </Box>
        </Box>
      </Box>

    </Box>
  );
};

export default Dashboard;

