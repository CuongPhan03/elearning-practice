"use client";

import { usePathname, useRouter } from "next/navigation";
import {
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  useTheme,
} from "@mui/material";
import {
  IconBell,
  IconBook,
  IconBookmark,
  IconHelpCircle,
  IconPencil,
  IconUsers,
} from "@tabler/icons-react";

import { PATH } from "@/constants";
import { t } from "@/utils/i18n";

const NAV_ITEMS = [
  {
    icon: <IconBook size={22} />,
    text: t("courses"),
    path: PATH.COURSES,
  },
  {
    icon: <IconUsers size={22} />,
    text: t("batches"),
    path: PATH.BATCHES,
  },
  {
    icon: <IconBookmark size={22} />,
    text: t("myCourses"),
    path: PATH.MY_COURSE,
  },
  {
    icon: <IconBell size={22} />,
    text: t("notifications"),
    path: PATH.NOTIFICATIONS,
  },
  {
    icon: <IconPencil size={22} />,
    text: t("assignments"),
    path: PATH.ASSIGNMENTS,
  },
  {
    icon: <IconHelpCircle size={22} />,
    text: t("quizzes"),
    path: PATH.QUIZZES,
  },
];

type PropsType = {
  showText: boolean;
  onClickItem?: () => void;
};

export default function NavBar({ showText, onClickItem }: PropsType) {
  const router = useRouter();
  const pathname = usePathname();

  const theme = useTheme();
  const secondaryColor = theme.palette.grey[800];

  return (
    <Box sx={{ padding: 2 }}>
      <List>
        {NAV_ITEMS.map((item, index) => (
          <ListItem
            key={index}
            disablePadding
            sx={{
              borderRadius: 2,
              overflow: "hidden",
              color: pathname.includes(item.path) ? undefined : secondaryColor,
            }}
          >
            <ListItemButton
              selected={pathname.includes(item.path)}
              onClick={() => {
                router.push(item.path);
                onClickItem?.();
              }}
              sx={{ gap: 1.5 }}
            >
              <ListItemIcon sx={{ color: "inherit", minWidth: 22 }}>
                {item.icon}
              </ListItemIcon>
              {showText && <ListItemText primary={item.text} />}
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );
}
