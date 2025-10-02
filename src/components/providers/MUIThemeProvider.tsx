"use client";

import { ThemeProvider, createTheme } from "@mui/material/styles";

export default function MUIThemeProvider({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ThemeProvider
      theme={createTheme({
        components: {
          MuiButton: {
            styleOverrides: {
              root: {
                textTransform: "none",
                borderRadius: 100,
              },
            },
          },
          MuiToggleButton: {
            styleOverrides: {
              root: { textTransform: "none" },
            },
          },
          MuiDialog: {
            styleOverrides: {
              paper: {
                borderRadius: 10,
              },
            },
          },
          MuiTableCell: {
            styleOverrides: {
              root: { fontSize: "1rem" },
            },
          },
        },
        palette: {
          primary: { main: "#319753" },
          warning: { main: "#f39e00", contrastText: "#ffffff" },
        },
      })}
    >
      {children}
    </ThemeProvider>
  );
}
