import React from "react";
import { ResponsivePie } from "@nivo/pie";
import { Box, useTheme, useMediaQuery } from "@mui/material";
import Pie from "./pie";
import Header from "../../components/Header";

const PieChart = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const isTablet = useMediaQuery(theme.breakpoints.between("sm", "md"));
  return (
    <Box sx={{ px: isMobile ? 1 : isTablet ? 2 : 4 }}>
      <Header title="Pie Chart" subTitle="Simple Pie Chart" />
      <Pie />
    </Box>
  );
};

export default PieChart;
