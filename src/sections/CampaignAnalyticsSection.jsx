import { Box } from "@mui/material";
import CampaignGoalCard from "../../components/CampaignGoalCard";
import SocialStatsCard from "../components/SocialStatsCard";
import ClickSummaryChart from "../Components/ClickSummaryChart"
import RecentCampaignList from "../Components/RecentCampaignList";
import AdsEngagementChart from "../Components/AdsEngagementChart"
import YourBalanceChart from "../Components/YourBalanceChart"

const CampaignAnalyticsSection = () => {
  return (
    <Box display="grid" gridTemplateColumns="repeat(12, 1fr)" gap="20px" mt="20px">
      <Box gridColumn="span 3">
        <CampaignGoalCard />
      </Box>
      <Box gridColumn="span 3">
        <SocialStatsCard />
      </Box>
      <Box gridColumn="span 6">
        <ClickSummaryChart />
      </Box>

      <Box gridColumn="span 6">
        <RecentCampaignList />
      </Box>
      <Box gridColumn="span 3">
        <AdsEngagementChart />
      </Box>
      <Box gridColumn="span 3">
        <YourBalanceChart />
      </Box>
    </Box>
  );
};

export default CampaignAnalyticsSection;