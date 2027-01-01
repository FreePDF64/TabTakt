import ClearIcon from "@mui/icons-material/Clear";
import HistoryIcon from "@mui/icons-material/History";
import RestoreIcon from "@mui/icons-material/Restore";
import SearchIcon from "@mui/icons-material/Search";
import WebAssetIcon from "@mui/icons-material/WebAsset";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import {
  type KeyboardEvent,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import t from "../../i18n/Translations";
import type { RecentlyClosedMatchCount } from "../../model/SearchCounts";
import { restoreSessionMaximized } from "../../platform/repository/MaximizedNavigationRepository";
import {
  findRecentlyClosedEntries,
  getRecentlyClosedEntries,
  type RecentlyClosedEntry,
} from "../../platform/repository/RecentlyClosedRepository";
import SearchHitCounts from "../components/SearchHitCounts";

type RecentlyClosedPageProps = {
  searchText?: string;
  onMatchCount?: (count: RecentlyClosedMatchCount) => void;
  standalone?: boolean;
  onActivate?: () => void;
  onGroupingMatches?: (snapshot: {
    query: string;
    entries: RecentlyClosedEntry[] | null;
  }) => void;
};

const RecentlyClosedPage = ({
  searchText = "",
  onMatchCount,
  standalone = false,
  onActivate,
  onGroupingMatches,
}: RecentlyClosedPageProps) => {
  const [entries, setEntries] = useState<RecentlyClosedEntry[] | null>(null);
  const [error, setError] = useState("");
  const [restoring, setRestoring] = useState(false);
  const [localSearchText, setLocalSearchText] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selectedRef = useRef<HTMLDivElement>(null);
  const revealSelection = useRef(false);
  const refresh = useRef<() => Promise<void>>(async () => {});
  const mounted = useRef(false);
  const restoringRef = useRef(false);

  useEffect(() => {
    mounted.current = true;
    let active = true;
    let request = 0;
    const load = async () => {
      const current = ++request;
      try {
        const result = await getRecentlyClosedEntries();
        if (active && current === request) {
          setEntries(result);
          setError((old) => (old === t.recentlyClosedLoadError ? "" : old));
        }
      } catch {
        if (active && current === request) {
          setEntries([]);
          setError(t.recentlyClosedLoadError);
        }
      }
    };
    refresh.current = load;
    const event = chrome.sessions?.onChanged;
    const listener = () => {
      void load();
    };
    event?.addListener(listener);
    void load();
    return () => {
      active = false;
      mounted.current = false;
      event?.removeListener(listener);
    };
  }, []);

  const restore = async (id: string) => {
    if (restoringRef.current) return;
    restoringRef.current = true;
    setRestoring(true);
    setError("");
    try {
      await restoreSessionMaximized(id);
      if (mounted.current) {
        setEntries((old) => old?.filter((item) => item.sessionId !== id) ?? []);
        onActivate?.();
      }
    } catch {
      if (mounted.current) setError(t.recentlyClosedRestoreError);
    } finally {
      if (mounted.current) {
        await refresh.current();
        if (mounted.current) setRestoring(false);
      }
      restoringRef.current = false;
    }
  };

  // Both the global and dedicated search list only actual matches.
  const query = (standalone ? localSearchText : searchText).trim();
  const { ordered: displayed, count } = useMemo(
    () => findRecentlyClosedEntries(entries, query),
    [entries, query],
  );
  const index = Math.min(
    selectedIndex,
    Math.max(0, (displayed?.length ?? 0) - 1),
  );
  const matchCount = error === t.recentlyClosedLoadError ? null : count;

  useLayoutEffect(() => {
    onMatchCount?.({ query, count: matchCount });
  }, [onMatchCount, query, matchCount]);

  // The main search owns the single grouping button. Dedicated views
  // never receive this callback and keep their original restore-only UI.
  useLayoutEffect(() => {
    onGroupingMatches?.({ query, entries: displayed });
  }, [onGroupingMatches, query, displayed]);

  const changeSearch = (value: string) => {
    setLocalSearchText(value);
    setSelectedIndex(0);
    revealSelection.current = false;
  };
  const clearSearch = () => {
    changeSearch("");
    inputRef.current?.focus();
  };

  const onSearchKeyDown = (event: KeyboardEvent) => {
    if (
      event.nativeEvent.isComposing ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey ||
      restoring ||
      !displayed?.length
    )
      return;

    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      revealSelection.current = true;
      const length = displayed.length;
      setSelectedIndex(
        (old) =>
          (Math.min(old, length - 1) +
            (event.key === "ArrowDown" ? 1 : length - 1)) %
          length,
      );
    } else if (event.key === "Enter") {
      event.preventDefault();
      void restore(displayed[index].sessionId);
    }
  };

  // biome-ignore lint/correctness/useExhaustiveDependencies: scroll the selected item into view after the index changes.
  useEffect(() => {
    if (revealSelection.current) {
      revealSelection.current = false;
      selectedRef.current?.scrollIntoView({ block: "nearest" });
    }
  }, [index]);

  return (
    <Box sx={{ minWidth: 0 }}>
      {standalone && (
        <Box
          sx={{
            p: 1,
            position: "sticky",
            top: 0,
            zIndex: 1,
            bgcolor: "background.paper",
          }}
        >
          <TextField
            size="small"
            fullWidth
            autoFocus
            inputRef={inputRef}
            value={localSearchText}
            onChange={(event) => changeSearch(event.target.value)}
            placeholder={t.searchRecentlyClosed}
            slotProps={{
              htmlInput: {
                "aria-label": t.searchRecentlyClosed,
                autoComplete: "off",
                onKeyDown: onSearchKeyDown,
              },
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon />
                  </InputAdornment>
                ),
                endAdornment: localSearchText && (
                  <InputAdornment
                    position="end"
                    sx={{ color: "inherit", ml: 0.5, flexShrink: 0 }}
                  >
                    <SearchHitCounts
                      searchText={localSearchText}
                      counts={{
                        query,
                        tabs: 0,
                        recently: matchCount,
                        bookmarks: undefined,
                      }}
                      recentlyOnly
                    />
                    <IconButton
                      size="small"
                      aria-label={t.headerClearSearch}
                      onClick={clearSearch}
                    >
                      <ClearIcon />
                    </IconButton>
                  </InputAdornment>
                ),
              },
            }}
          />
        </Box>
      )}
      {error && (
        <Alert severity="error" sx={{ m: 1 }}>
          {error}
        </Alert>
      )}
      {entries === null && (
        <Box sx={{ p: 2, textAlign: "center" }}>
          <CircularProgress size={24} />
        </Box>
      )}
      {displayed?.length === 0 && !error && (
        <Typography color="text.secondary" sx={{ p: 2, textAlign: "center" }}>
          {query ? t.noResultsFound : t.recentlyClosedEmpty}
        </Typography>
      )}
      <List disablePadding sx={{ bgcolor: "background.paper" }}>
        {displayed?.map((entry, i) => {
          const firstTab = entry.tabs[0];
          const title =
            entry.kind === "window"
              ? t.recentlyClosedWindow(entry.tabs.length)
              : firstTab?.title || t.recentlyClosedUntitled;
          const detail =
            entry.kind === "window"
              ? entry.tabs
                  .map((tab) => tab.title)
                  .filter(Boolean)
                  .join(" · ")
              : firstTab?.url;
          const date = new Date(entry.closedAt).toLocaleString();
          return (
            <ListItemButton
              key={entry.sessionId}
              ref={standalone && i === index ? selectedRef : null}
              selected={standalone && i === index}
              sx={standalone ? { scrollMarginTop: "64px" } : undefined}
              divider
              disabled={restoring}
              onClick={() => void restore(entry.sessionId)}
              title={[title, detail, t.recentlyClosedRestore]
                .filter(Boolean)
                .join("\n")}
              aria-label={`${t.recentlyClosedRestore}: ${title}`}
            >
              <ListItemIcon sx={{ minWidth: 36 }}>
                {entry.kind === "window" ? (
                  <WebAssetIcon fontSize="small" />
                ) : (
                  <HistoryIcon fontSize="small" />
                )}
              </ListItemIcon>
              <ListItemText
                sx={{ minWidth: 0 }}
                primary={
                  <Typography
                    noWrap
                    variant="subtitle2"
                    component="p"
                    color="text.primary"
                  >
                    {title}
                  </Typography>
                }
                secondary={
                  <>
                    {detail && (
                      <Typography
                        component="span"
                        variant="body2"
                        color="text.secondary"
                        display="block"
                        noWrap
                      >
                        {detail}
                      </Typography>
                    )}
                    <Typography
                      component="span"
                      variant="body2"
                      color="text.secondary"
                      display="block"
                    >
                      {date}
                    </Typography>
                  </>
                }
              />
              <RestoreIcon
                fontSize="small"
                color="action"
                sx={{ ml: 1, flexShrink: 0 }}
              />
            </ListItemButton>
          );
        })}
      </List>
    </Box>
  );
};
export default RecentlyClosedPage;
