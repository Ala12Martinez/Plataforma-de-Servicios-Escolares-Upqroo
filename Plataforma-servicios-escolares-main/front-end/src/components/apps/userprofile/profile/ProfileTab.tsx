// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import React, { useEffect } from "react";
import { Tabs, Tab, Box } from "@mui/material";
import {
  IconHeart,
  IconTrendingDown,
  IconUserCircle,
  IconClipboard,
  IconClipboardOff,
} from "@tabler/icons-react";

const ProfileTab = ({ onTabChange, initialTab = "1" }) => {
  const [value, setValue] = React.useState(initialTab);

  useEffect(() => {
    setValue(initialTab);
  }, [initialTab]);

  const handleChange = (_event, newValue) => {
    setValue(newValue);
    if (onTabChange) {
      onTabChange(newValue);
    }
  };

  const ProfileTabs = [
    { label: "Todos", icon: <IconUserCircle size="20" />, value: "1" },
    { label: "Completos", icon: <IconHeart size="20" />, value: "2" },
    { label: "Pendientes", icon: <IconTrendingDown size="20" />, value: "3" },
    {
      label: "Prórrogas vigentes",
      icon: <IconClipboard size="20" />,
      value: "4",
    },
    {
      label: "Prórrogas vencidas",
      icon: <IconClipboardOff size="20" />,
      value: "5",
    },
  ];

  return (
    <Box sx={{ mt: 1, backgroundColor: theme => theme.palette.grey[100] }}>
      <Box
        justifyContent="start"
        display="flex"
        sx={{ overflow: "auto", width: { xs: "333px", sm: "auto" } }}
      >
        <Tabs
          value={value}
          onChange={handleChange}
          variant="scrollable"
          scrollButtons="auto"
        >
          {ProfileTabs.map(tab => (
            <Tab
              key={tab.label}
              label={tab.label}
              icon={tab.icon}
              value={tab.value}
              iconPosition="start"
              sx={{ minHeight: "50px" }}
            />
          ))}
        </Tabs>
      </Box>
    </Box>
  );
};

export default ProfileTab;
