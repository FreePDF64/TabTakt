import { createContext, useEffect, useState } from "react";
import {
  defaultThemeColor,
  type ThemeColor,
  type ToolbarColor,
} from "../../model/Theme";
import {
  addListenerOnChangeThemeColor,
  addListenerOnChangeToolbarColor,
  getThemeColor,
  getToolbarColor,
  removeListenerOnChangeThemeColor,
  removeListenerOnChangeToolbarColor,
} from "../../platform/repository/ThemeRepository";

type ThemeColorContextType = {
  themeColor: ThemeColor;
  toolbarColor: ToolbarColor;
};

export const ThemeColorContext = createContext<ThemeColorContextType>({
  themeColor: defaultThemeColor,
  toolbarColor: null,
});

export const ThemeColorProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [themeColor, setThemeColor] = useState<ThemeColor>(defaultThemeColor);
  const [toolbarColor, setToolbarColor] = useState<ToolbarColor>(null);

  useEffect(() => {
    let active = true;
    let themeChanged = false;
    let toolbarChanged = false;
    // Register before reading, so a change from another open view cannot be lost.
    const themeListener = addListenerOnChangeThemeColor((value) => {
      themeChanged = true;
      if (active) setThemeColor(value);
    });
    const toolbarListener = addListenerOnChangeToolbarColor((value) => {
      toolbarChanged = true;
      if (active) setToolbarColor(value);
    });
    getThemeColor()
      .then((value) => {
        if (active && !themeChanged) setThemeColor(value);
      })
      .catch(() => {});
    getToolbarColor()
      .then((value) => {
        if (active && !toolbarChanged) setToolbarColor(value);
      })
      .catch(() => {});
    return () => {
      active = false;
      removeListenerOnChangeThemeColor(themeListener);
      removeListenerOnChangeToolbarColor(toolbarListener);
    };
  }, []);

  return (
    <ThemeColorContext.Provider value={{ themeColor, toolbarColor }}>
      {children}
    </ThemeColorContext.Provider>
  );
};
