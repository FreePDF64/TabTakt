import { ThemeProvider } from "@emotion/react";
import Box from "@mui/material/Box";
import CssBaseline from "@mui/material/CssBaseline";
import { createTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";
import type React from "react";
import { useContext, useMemo } from "react";
import { DEFAULT_DASHBOARD_FONT_SIZE } from "../model/FontSize";
import { FontSizeContext, FontSizeProvider } from "./contexts/FontSizeContext";
import { ModeContext, ModeProvider } from "./contexts/ModeContext";
import {
  ThemeColorContext,
  ThemeColorProvider,
} from "./contexts/ThemeColorContext";
import { WindowsProvider } from "./contexts/WindowsContext";
import BackupPage from "./options/BackupPage";
import Header from "./options/Header";
import Overview from "./options/Overview";
import { fixedIconSizes } from "./resources/fontSizeTheme";
import { tabGroupColorPalette } from "./resources/tabGroupColorPalette";
import { themeColorPaletteBy } from "./resources/themeColorPalette";

const MuiThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const { fontSize, defaultSize } = useContext(FontSizeContext);
  const { mode } = useContext(ModeContext);
  const { themeColor } = useContext(ThemeColorContext);
  const prefersDarkMode = useMediaQuery("(prefers-color-scheme: dark)");
  const actualMode =
    mode === "system" ? (prefersDarkMode ? "dark" : "light") : mode;
  const themePalette = useMemo(
    () =>
      createTheme({
        palette: {
          mode: actualMode,
          primary: themeColorPaletteBy(themeColor, actualMode),
          ...tabGroupColorPalette(actualMode),
        },
        typography: { fontSize },
        components: {
          ...fixedIconSizes(defaultSize),
          MuiChip: {
            styleOverrides: {
              root: { minHeight: Math.max(24, (24 * fontSize) / defaultSize) },
            },
          },
        },
      }),
    [actualMode, themeColor, fontSize, defaultSize],
  );

  return <ThemeProvider theme={themePalette}>{children}</ThemeProvider>;
};

const OptionsApp = () => {
  const backupPage =
    new URLSearchParams(window.location.search).get("backup") === "1";
  return (
    <ModeProvider>
      <ThemeColorProvider>
        <FontSizeProvider defaultSize={DEFAULT_DASHBOARD_FONT_SIZE}>
          <MuiThemeProvider>
            <CssBaseline />
            <Box
              sx={{ display: "flex", flexDirection: "column", height: "100vh" }}
            >
              <Header backupPage={backupPage} />
              {backupPage ? (
                <BackupPage />
              ) : (
                <WindowsProvider>
                  <Overview />
                </WindowsProvider>
              )}
            </Box>
          </MuiThemeProvider>
        </FontSizeProvider>
      </ThemeColorProvider>
    </ModeProvider>
  );
};

export default OptionsApp;
