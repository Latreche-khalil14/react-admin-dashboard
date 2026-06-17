import * as React from "react";
import { Box, Paper, Stack, Typography, useTheme } from "@mui/material";
import { ResponsivePie } from "@nivo/pie";

/**
 * Card Component
 * 
 * يعرض بطاقة تحتوي على:
 * - أيقونة (icon)
 * - عنوان (title)
 * - وصف فرعي (subTitle)
 * - نسبة زيادة (increase)
 * - رسم بياني دائري صغير (mini pie chart)
 */
const Card = ({ icon, title, subTitle, increase, data, scheme }) => {
  const theme = useTheme(); // الحصول على الثيم الحالي (light/dark)

  return (
    <Paper
      sx={{
        flexGrow: 1,
        minWidth: "333px",
        p: 1.5,
        display: "flex",
        justifyContent: "space-between",
      }}
    >
      {/* القسم الأيسر: الأيقونة + النصوص */}
      <Stack gap={1}>
        {icon}
        <Typography variant="body2" sx={{ fontSize: "13px" }}>
          {title}
        </Typography>
        <Typography variant="body2" sx={{ fontSize: "13px" }}>
          {subTitle}
        </Typography>
      </Stack>

      {/* القسم الأيمن: الرسم البياني + نسبة الزيادة */}
      <Stack alignItems={"center"}>
        <Box height={"70px"} width={"87px"}>
          <ResponsivePie
            data={data}
            margin={{ top: 10, right: 0, bottom: 10, left: 0 }}
            innerRadius={0.7} // لجعل الدائرة تبدو مثل donut
            theme={{
              textColor: theme.palette.text.primary,
              fontSize: 11,
              axis: {
                domain: { line: { stroke: theme.palette.divider, strokeWidth: 1 } },
                legend: {
                  text: { fontSize: 12, fill: theme.palette.text.primary },
                },
                ticks: {
                  line: { stroke: theme.palette.divider, strokeWidth: 1 },
                  text: { fontSize: 11, fill: theme.palette.text.secondary },
                },
              },
              grid: {
                line: { stroke: theme.palette.divider, strokeWidth: 1 },
              },
              tooltip: {
                container: {
                  background: theme.palette.background.default,
                  color: theme.palette.text.primary,
                  fontSize: 12,
                },
              },
            }}
            colors={{ scheme: scheme }} // ألوان الرسم البياني
            enableArcLabels={false} // إخفاء النصوص داخل الأقواس
            enableArcLinkLabels={false} // إخفاء الخطوط خارج الأقواس
            padAngle={0.7}
            cornerRadius={3}
            activeOuterRadiusOffset={8}
            borderWidth={1}
            borderColor={{
              from: "color",
              modifiers: [["darker", 0.2]],
            }}
          />
        </Box>
        <Typography variant="body2">{increase}</Typography>
      </Stack>
    </Paper>
  );
};

export default Card;
