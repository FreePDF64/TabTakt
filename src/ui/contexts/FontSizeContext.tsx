import { createContext, useCallback, useEffect, useRef, useState } from "react";
import { type FontSizeSetting, stepFontSize } from "../../model/FontSize";
import {
  getFontSizeSetting,
  listenToFontSizeSetting,
  updateFontSizeSetting,
} from "../../platform/repository/FontSizeRepository";

type FontSizeContextType = {
  setting: FontSizeSetting;
  fontSize: number;
  defaultSize: number;
  setFontSize: (size: FontSizeSetting) => void;
  saveError: boolean;
};

export const FontSizeContext = createContext<FontSizeContextType>({
  setting: null,
  fontSize: 12,
  defaultSize: 12,
  setFontSize: () => {},
  saveError: false,
});

export const FontSizeProvider = ({
  children,
  defaultSize,
}: {
  children: React.ReactNode;
  defaultSize: number;
}) => {
  const [setting, setSetting] = useState<FontSizeSetting>(null);
  const [ready, setReady] = useState(false);
  const [saveError, setSaveError] = useState(false);
  const current = useRef<FontSizeSetting>(null);
  const revision = useRef(0);
  const pendingWrites = useRef(0);

  const apply = useCallback((size: FontSizeSetting) => {
    current.current = size;
    setSetting(size);
  }, []);

  useEffect(() => {
    let active = true;
    const initialRevision = revision.current;
    const stop = listenToFontSizeSetting((size) => {
      revision.current += 1;
      if (pendingWrites.current === 0) apply(size);
    });
    getFontSizeSetting()
      .then((size) => {
        if (active && revision.current === initialRevision) apply(size);
      })
      .catch(() => {
        if (active) setSaveError(true);
      })
      .finally(() => {
        if (active) setReady(true);
      });
    return () => {
      active = false;
      stop();
    };
  }, [apply]);

  const setFontSize = useCallback(
    (size: FontSizeSetting) => {
      if (size === current.current && !saveError) return;
      revision.current += 1;
      apply(size);
      setSaveError(false);
      pendingWrites.current += 1;
      // Write immediately, so closing the popup does not discard a change.
      updateFontSizeSetting(size)
        .catch(() => setSaveError(true))
        .finally(() => {
          pendingWrites.current -= 1;
          if (pendingWrites.current !== 0) return;
          const savedRevision = revision.current;
          // Reconcile concurrent changes from other open views.
          getFontSizeSetting()
            .then((saved) => {
              if (revision.current === savedRevision) apply(saved);
            })
            .catch(() => setSaveError(true));
        });
    },
    [apply, saveError],
  );

  useEffect(() => {
    if (!ready) return;
    const wheel = (event: WheelEvent) => {
      if (!event.ctrlKey || event.altKey || event.metaKey || event.deltaY === 0)
        return;
      event.preventDefault();
      const effectiveSize = current.current ?? defaultSize;
      const next = stepFontSize(effectiveSize, -event.deltaY);
      if (next !== effectiveSize) setFontSize(next);
    };
    const keyDown = (event: KeyboardEvent) => {
      if (
        event.ctrlKey &&
        !event.altKey &&
        !event.metaKey &&
        !event.shiftKey &&
        (event.key === "0" || event.code === "Numpad0")
      ) {
        event.preventDefault();
        setFontSize(null);
      }
    };
    window.addEventListener("wheel", wheel, { passive: false, capture: true });
    window.addEventListener("keydown", keyDown, true);
    return () => {
      window.removeEventListener("wheel", wheel, true);
      window.removeEventListener("keydown", keyDown, true);
    };
  }, [defaultSize, ready, setFontSize]);

  // Load before mounting tab lists so the active row is revealed at its saved size.
  if (!ready) return null;

  return (
    <FontSizeContext.Provider
      value={{
        setting,
        fontSize: setting ?? defaultSize,
        defaultSize,
        setFontSize,
        saveError,
      }}
    >
      {children}
    </FontSizeContext.Provider>
  );
};
