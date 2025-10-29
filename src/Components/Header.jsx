import React, { useState } from "react";
import { Layout, Menu, Grid, Drawer } from "antd";
import { IconButton, Typography, Box } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import { NavLink } from "react-router-dom";

const { Header } = Layout;
const { useBreakpoint } = Grid;

const HeaderBar = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const screens = useBreakpoint();

  const menuItems = [
    {
      key: "1",
      label: (
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "navlink-active" : "navlink"
          }
        >
          Home
        </NavLink>
      ),
    },
    {
      key: "2",
      label: (
        <NavLink
          to="/about"
          className={({ isActive }) =>
            isActive ? "navlink-active" : "navlink"
          }
        >
          About
        </NavLink>
      ),
    },
    {
      key: "3",
      label: (
        <NavLink
          to="/facilities"
          className={({ isActive }) =>
            isActive ? "navlink-active" : "navlink"
          }
        >
          Facilities
        </NavLink>
      ),
    },
    {
      key: "4",
      label: (
        <NavLink
          to="/contact"
          className={({ isActive }) =>
            isActive ? "navlink-active" : "navlink"
          }
        >
          Contact
        </NavLink>
      ),
    },
  ];

  const menuStyle = {
    background: "transparent",
    borderBottom: "none",
    fontSize: "16px",
    display: "flex",
    gap: "20px",
    alignItems: "center",
  };

  return (
    <>
      <Header
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: "#003366",
          padding: screens.xs ? "0 16px" : "0 40px",
          position: "sticky",
          top: 0,
          zIndex: 1000,
        }}
      >
        {/* Logo  */}
        <Typography
          variant="h6"
          sx={{ color: "#fff", fontWeight: 600, letterSpacing: 0.5 }}
        >
          Indian Railways IRTIM
        </Typography>

        {/* Desktop Menu */}
        {screens.md ? (
          <Box sx={menuStyle}>
            {menuItems.map((item) => (
              <Box key={item.key}>{item.label}</Box>
            ))}
          </Box>
        ) : (
          <IconButton onClick={() => setDrawerOpen(true)}>
            <MenuIcon sx={{ color: "white" }} />
          </IconButton>
        )}
      </Header>

      {/* Drawer for Mobile Menu */}
      <Drawer
        placement="right"
        onClose={() => setDrawerOpen(false)}
        open={drawerOpen}
        bodyStyle={{ padding: 0 }}
        headerStyle={{ display: "none" }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "16px 24px",
            borderBottom: "1px solid #f0f0f0",
          }}
        >
          <Typography variant="h6">Menu</Typography>
          <IconButton onClick={() => setDrawerOpen(false)}>
            <CloseIcon />
          </IconButton>
        </Box>

        <Box sx={{ display: "flex", flexDirection: "column", padding: "16px" }}>
          {menuItems.map((item) => (
            <Box
              key={item.key}
              sx={{
                padding: "12px 0",
                borderBottom: "1px solid #eee",
              }}
              onClick={() => setDrawerOpen(false)}
            >
              {item.label}
            </Box>
          ))}
        </Box>
      </Drawer>
    </>
  );
};

export default HeaderBar;
