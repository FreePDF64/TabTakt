import CssBaseline from "@mui/material/CssBaseline";
import { useEffect } from "react";
import { DEFAULT_POPUP_FONT_SIZE } from "../model/FontSize";
import { FontSizeProvider } from "./contexts/FontSizeContext";
import { ModeProvider } from "./contexts/ModeContext";
import { ThemeColorProvider } from "./contexts/ThemeColorContext";
import { WindowsProvider } from "./contexts/WindowsContext";
import Home from "./popup/Home";
import MuiThemeProvider from "./popup/MuiThemeProvider";

const PopupApp = ({ sidePanel = false }) => {
  useEffect(() => {
    if (sidePanel) return;

    const closePopupOnOtherWindowFocused = () => {
      chrome.windows.onFocusChanged.addListener((windowId) => {
        const isNoWindowFocused = windowId === chrome.windows.WINDOW_ID_NONE;
        if (isNoWindowFocused) return;

        window.close();
      });
    };
    closePopupOnOtherWindowFocused();
  }, [sidePanel]);

  return (
    <ModeProvider>
      <ThemeColorProvider>
        <FontSizeProvider defaultSize={DEFAULT_POPUP_FONT_SIZE}>
          <MuiThemeProvider>
            <WindowsProvider>
              <CssBaseline />
              <Home sidePanel={sidePanel} />
            </WindowsProvider>
          </MuiThemeProvider>
        </FontSizeProvider>
      </ThemeColorProvider>
    </ModeProvider>
  );
};

export default PopupApp;
