import {
  Box,
  IconButton,
  Paper,
  Stack,
  Typography,
  useTheme,
} from "@mui/material";
import { DownloadOutlined } from "@mui/icons-material";
import Line from "../10-lineChart/Line";
import { Transactions } from "./data";

const Row2 = () => {
  const theme = useTheme();

  return (
    <Stack direction="row" flexWrap="wrap" gap={1.5} mt={1.5}>
      {/* Revenue Section */}
      <Paper sx={{ flexGrow: 1, minWidth: 400, maxWidth: 900 }}>
        {/* Header */}
        <Stack
          alignItems="center"
          direction="row"
          justifyContent="space-between"
          flexWrap="wrap"
          px={3}
          pt={2}
        >
          <Box>
            <Typography
              color={theme.palette.secondary.main}
              variant="h6"
              fontWeight="bold"
              mb={0.8}
            >
              Revenue Generated
            </Typography>
            <Typography variant="body2">$59,342.32</Typography>
          </Box>

          <IconButton>
            <DownloadOutlined />
          </IconButton>
        </Stack>

        {/* Chart */}
        <Line isDahboard={true} />
      </Paper>

      {/* Transactions Section */}
      <Box
        sx={{
          flexGrow: 1,
          minWidth: 280,
          maxHeight: 355,
          overflow: "auto",
          borderRadius: "4px",
        }}
      >
        {/* Title */}
        <Paper>
          <Typography
            color={theme.palette.secondary.main}
            fontWeight="bold"
            p={1.2}
            variant="h6"
          >
            Recent Transactions
          </Typography>
        </Paper>

        {/* Transaction Items */}
        {Transactions.map((item, index) => (
          <Paper
            key={item.txId || index}
            sx={{
              mt: 0.6,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              px: 1.2,
              py: 0.8,
            }}
          >
            {/* Transaction Details */}
            <Box>
              <Typography variant="body1">{item.txId}</Typography>
              <Typography variant="body2">{item.user}</Typography>
            </Box>

            {/* Date */}
            <Typography variant="body2">{item.date}</Typography>

            {/* Cost */}
            <Typography
              borderRadius={1.2}
              px={1.5}
              py={0.5}
              bgcolor={theme.palette.error.main}
              color={theme.palette.getContrastText(theme.palette.error.main)}
              variant="body2"
              fontWeight="bold"
            >
              ${item.cost}
            </Typography>
          </Paper>
        ))}
      </Box>
    </Stack>
  );
};

export default Row2;
