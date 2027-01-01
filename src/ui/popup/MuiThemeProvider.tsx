import { ThemeProvider } from "@emotion/react";
import { createTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useContext, useMemo } from "react";
import { FontSizeContext } from "../contexts/FontSizeContext";
import { ModeContext } from "../contexts/ModeContext";
import { ThemeColorContext } from "../contexts/ThemeColorContext";
import { fixedIconSizes } from "../resources/fontSizeTheme";
import { tabGroupColorPalette } from "../resources/tabGroupColorPalette";
import { themeColorPaletteBy } from "../resources/themeColorPalette";

type MuiThemeProviderProps = {
  children: React.ReactNode;
};

const MuiThemeProvider = (props: MuiThemeProviderProps) => {
  const { children } = props;
  const { fontSize, defaultSize } = useContext(FontSizeContext);
  const { mode } = useContext(ModeContext);
  const { themeColor } = useContext(ThemeColorContext);
  const prefersDarkMode = useMediaQuery("(prefers-color-scheme: dark)");
  const actualMode =
    mode === "system" ? (prefersDarkMode ? "dark" : "light") : mode;

  const themePalette = useMemo(() => {
    return createTheme({
      palette: {
        mode: actualMode,
        primary: themeColorPaletteBy(themeColor, actualMode),
        ...tabGroupColorPalette(actualMode),
      },
      breakpoints: {
        values: {
          xs: 0,
          sm: 10000,
          md: 10000,
          lg: 10000,
          xl: 10000,
        },
      },
      typography: {
        fontSize,
      },
      components: {
        ...fixedIconSizes(defaultSize),
        MuiTab: {
          styleOverrides: {
            root: {
              minHeight: 36,
            },
          },
        },
        MuiTabs: {
          styleOverrides: {
            root: {
              minHeight: 36,
            },
          },
        },
        MuiToolbar: {
          styleOverrides: {
            root: {
              minHeight: 48,
              padding: 8,
            },
          },
        },
        MuiChip: {
          styleOverrides: {
            root: {
              height: 16,
              minHeight: Math.max(16, (16 * fontSize) / defaultSize),
            },
          },
        },
      },
    });
  }, [actualMode, themeColor, fontSize, defaultSize]);

  return <ThemeProvider theme={themePalette}>{children}</ThemeProvider>;
};

export default MuiThemeProvider;
