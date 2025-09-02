import {
  AppBar,
  Box,
  IconButton,
  Toolbar,
  Tooltip,
  Typography,
  Dialog,
  DialogTitle,
} from "@mui/material";
import React, { useState } from "react";
import { orange } from "../constants/color";
import {
  Add,
  Group,
  Logout,
  Menu as MenuIcon,
  Search as SearchIcon,
  Notifications,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import Search from "../specific/Search";
import NewGroup from "../dialogs/NewGroup";
import Notification from "../specific/Notification";

const Navbar = () => {
  const navigate = useNavigate();

  // states
  const [isSearch, setIsSearch] = useState(false);
  const [isNewGroup, setIsNewGroup] = useState(false);
  const [isNotification, setIsNotification] = useState(false);

  // handlers
  const handleMobile = () => console.log("Mobile menu open");
  const handleOpenSearchDialog = () => setIsSearch((prev) => !prev);
  const handleOpenNewGroup = () => setIsNewGroup((prev) => !prev);
  const handleOpenNotification = () => setIsNotification((prev) => !prev);
  const handleNavigateGroups = () => navigate("/groups");
  const handleLogOut = () => console.log("Log Out");

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" sx={{ bgcolor: orange }}>
        <Toolbar>
          {/* Brand / Logo */}
          <Typography
            variant="h6"
            sx={{
              display: { xs: "none", sm: "block" },
              fontWeight: "bold",
            }}
          >
            Talksy
          </Typography>

          {/* Mobile menu button */}
          <Box sx={{ display: { xs: "block", sm: "none" } }}>
            <IconButton color="inherit" edge="start" onClick={handleMobile}>
              <MenuIcon />
            </IconButton>
          </Box>

          <Box sx={{ flexGrow: 1 }} />

          {/* Right-side icons */}
          <Box>
            <Tooltip title="Search">
              <IconButton
                color="inherit"
                size="large"
                onClick={handleOpenSearchDialog}
              >
                <SearchIcon />
              </IconButton>
            </Tooltip>
            <Tooltip title="New Group">
              <IconButton
                color="inherit"
                size="large"
                onClick={handleOpenNewGroup}
              >
                <Add />
              </IconButton>
            </Tooltip>
            <Tooltip title="Manage Groups">
              <IconButton
                color="inherit"
                size="large"
                onClick={handleNavigateGroups}
              >
                <Group />
              </IconButton>
            </Tooltip>
            <Tooltip title="Notifications">
              <IconButton
                color="inherit"
                size="large"
                onClick={handleOpenNotification}
              >
                <Notifications />
              </IconButton>
            </Tooltip>
            <Tooltip title="Log Out">
              <IconButton color="inherit" size="large" onClick={handleLogOut}>
                <Logout />
              </IconButton>
            </Tooltip>
          </Box>
        </Toolbar>
      </AppBar>

      {isSearch && <Search />}
      {isNewGroup && <NewGroup />}
      {isNotification && <Notification />}
    </Box>
  );
};

export default Navbar;
