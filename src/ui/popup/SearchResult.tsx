import BookmarkIcon from "@mui/icons-material/Bookmark";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import Divider from "@mui/material/Divider";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import ListSubheader from "@mui/material/ListSubheader";
import Typography from "@mui/material/Typography";
import {
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import t from "../../i18n/Translations";
import type {
  RecentlyClosedMatchCount,
  SearchCounts,
} from "../../model/SearchCounts";
import { findTabsByTitleOrUrl } from "../../model/Window";
import {
  type BookmarkEntry,
  findBookmarks,
} from "../../platform/repository/BookmarksRepository";
import {
  HISTORY_PAGE_SIZE,
  type HistoryEntry,
} from "../../platform/repository/HistoryRepository";
import { openBookmarkMaximized } from "../../platform/repository/MaximizedNavigationRepository";
import type { RecentlyClosedEntry } from "../../platform/repository/RecentlyClosedRepository";
import { focusTab } from "../../platform/repository/TabsRepository";
import SearchGroupButton from "../components/SearchGroupButton";
import TabItem from "../components/TabItem";
import { WindowsContext } from "../contexts/WindowsContext";
import { useBookmarks } from "../hooks/useBookmarks";
import useBrowserHistory from "../hooks/useBrowserHistory";
import {
  HistoryAccessPanel,
  HistoryRows,
  openHistoryEntry,
} from "./HistoryPage";
import RecentlyClosedPage from "./RecentlyClosedPage";

const pageSize = 100;
type SearchResultProps = {
  searchText: string;
  resetSearch: () => void;
  onActivate?: () => void;
  bookmarksOnly?: boolean;
  enableGrouping?: boolean;
  onCounts?: (counts: SearchCounts | null) => void;
};

const SearchResult = ({
  searchText,
  resetSearch,
  onActivate,
  bookmarksOnly = false,
  enableGrouping = false,
  onCounts,
}: SearchResultProps) => {
  const { windows } = useContext(WindowsContext);
  const query = searchText.trim();
  const tabs = useMemo(
    () => (!bookmarksOnly && query ? findTabsByTitleOrUrl(windows, query) : []),
    [windows, query, bookmarksOnly],
  );
  const { bookmarks, loadError } = useBookmarks(
    bookmarksOnly || Boolean(query),
  );
  const matches = useMemo(
    () =>
      bookmarksOnly && !query
        ? (bookmarks ?? [])
        : findBookmarks(bookmarks ?? [], query),
    [bookmarks, query, bookmarksOnly],
  );
  const [limit, setLimit] = useState(pageSize);
  const [historyLimit, setHistoryLimit] = useState(HISTORY_PAGE_SIZE);
  const history = useBrowserHistory(!bookmarksOnly && Boolean(query), query);
  const historyVisible = history.entries.slice(0, historyLimit);
  const historyRef = useRef<HTMLDivElement>(null);
  const [historyOpenError, setHistoryOpenError] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [openError, setOpenError] = useState(false);
  const opening = useRef(false);
  const selectedTabRef = useRef<HTMLLIElement>(null);
  const selectedBookmarkRef = useRef<HTMLDivElement>(null);
  const revealSelection = useRef(false);
  const visible = matches.slice(0, limit);
  const count = tabs.length + visible.length + historyVisible.length;
  const index = Math.min(selectedIndex, Math.max(0, count - 1));
  const [recentCountState, setRecentCountState] =
    useState<RecentlyClosedMatchCount | null>(null);
  const [recentGroupingMatches, setRecentGroupingMatches] = useState<{
    query: string;
    entries: RecentlyClosedEntry[] | null;
  } | null>(null);
  const groupingEnabled = enableGrouping && !bookmarksOnly && Boolean(query);
  const recentEntries =
    recentGroupingMatches?.query === query
      ? recentGroupingMatches.entries
      : null;
  const comparableQuery = query.toLocaleLowerCase();
  const recentPageCount = (recentEntries ?? []).reduce(
    (total, entry) =>
      total +
      entry.tabs.filter((tab) =>
        `${tab.title} ${tab.url}`.toLocaleLowerCase().includes(comparableQuery),
      ).length,
    0,
  );
  const externalCount = matches.length + recentPageCount;
  const groupingCount =
    tabs.filter((tab) => !tab.pinned).length + externalCount;
  const recentCount =
    recentCountState?.query === query ? recentCountState.count : undefined;
  const bookmarkCount = loadError
    ? null
    : bookmarks === null
      ? undefined
      : matches.length;
  const tabCount = tabs.length;

  // Reuse the already computed matches; a truncated bookmark display must not
  // reduce the actual result count. Report on changes, not on every render.
  useLayoutEffect(() => {
    onCounts?.(
      query
        ? {
            query,
            tabs: tabCount,
            bookmarks: bookmarkCount,
            recently: bookmarksOnly ? undefined : recentCount,
            history: bookmarksOnly ? undefined : history.count,
            historyCapped: history.capped,
          }
        : null,
    );
  }, [
    onCounts,
    query,
    bookmarksOnly,
    tabCount,
    bookmarkCount,
    recentCount,
    history.count,
    history.capped,
  ]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: reset selection when the search term changes.
  useEffect(() => {
    setLimit(pageSize);
    setHistoryLimit(HISTORY_PAGE_SIZE);
    setHistoryOpenError(false);
    setSelectedIndex(0);
    setOpenError(false);
  }, [query]);

  const activateBookmark = async (entry: BookmarkEntry) => {
    if (opening.current) return;
    opening.current = true;
    setOpenError(false);
    try {
      await openBookmarkMaximized(entry);
      onActivate?.();
    } catch {
      setOpenError(true);
    } finally {
      opening.current = false;
    }
  };

  const activateHistory = async (entry: HistoryEntry) => {
    if (opening.current) return;
    opening.current = true;
    setHistoryOpenError(false);
    try {
      await openHistoryEntry(entry);
      onActivate?.();
    } catch {
      setHistoryOpenError(true);
    } finally {
      opening.current = false;
    }
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.isComposing ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        (event.target instanceof HTMLElement &&
          event.target.closest("button, [role=button], a")) ||
        count === 0
      )
        return;
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        revealSelection.current = true;
        setSelectedIndex(
          (old) =>
            (Math.min(old, count - 1) +
              (event.key === "ArrowDown" ? 1 : count - 1)) %
            count,
        );
      } else if (event.key === "Enter") {
        event.preventDefault();
        if (tabs[index]) {
          void focusTab(tabs[index]);
          onActivate?.();
        } else if (visible[index - tabs.length])
          void activateBookmark(visible[index - tabs.length]);
        else if (historyVisible[index - tabs.length - visible.length])
          void activateHistory(
            historyVisible[index - tabs.length - visible.length],
          );
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  });

  // biome-ignore lint/correctness/useExhaustiveDependencies: reveal the newly selected result after it renders.
  useEffect(() => {
    if (revealSelection.current) {
      revealSelection.current = false;
      (
        selectedTabRef.current ??
        selectedBookmarkRef.current ??
        historyRef.current
      )?.scrollIntoView({
        block: "nearest",
      });
    }
  }, [index]);

  return (
    <>
      {groupingEnabled && (
        <SearchGroupButton
          query={query}
          source={{
            kind: "all",
            tabIds: tabs.map((tab) => tab.id),
            urls: matches.map((entry) => entry.url),
            entries: recentEntries ?? [],
          }}
          count={groupingCount}
          confirmCount={externalCount}
          disabled={
            (!loadError && bookmarks === null) || recentEntries === null
          }
          onGrouped={resetSearch}
        />
      )}
      {tabs.length > 0 && (
        <List
          sx={{ width: "100%", bgcolor: "background.paper" }}
          disablePadding
        >
          {tabs.map((tab, i) => (
            <TabItem
              key={tab.id}
              ref={i === index ? selectedTabRef : null}
              tab={{ ...tab, active: false }}
              selected={i === index}
              showDragIndicatorIcon={false}
              showBelongingContainer
            />
          ))}
        </List>
      )}
      {(bookmarksOnly || query) && (
        <>
          <Divider />
          <ListSubheader component="div">
            {t.bookmarksHeader}
            {bookmarks && !loadError ? ` (${matches.length})` : ""}
          </ListSubheader>
          {loadError && (
            <Alert severity="error" sx={{ m: 1 }}>
              {t.bookmarksLoadError}
            </Alert>
          )}
          {openError && (
            <Alert severity="error" sx={{ m: 1 }}>
              {t.bookmarksOpenError}
            </Alert>
          )}
          {bookmarks === null && (
            <Box sx={{ p: 2, textAlign: "center" }}>
              <CircularProgress size={24} />
            </Box>
          )}
          {bookmarks && !loadError && matches.length === 0 && (
            <Typography
              color="text.secondary"
              sx={{ p: 1, textAlign: "center" }}
            >
              {t.noResultsFound}
            </Typography>
          )}
          <List disablePadding sx={{ bgcolor: "background.paper" }}>
            {visible.map((entry, i) => (
              <ListItemButton
                key={entry.id}
                ref={tabs.length + i === index ? selectedBookmarkRef : null}
                selected={tabs.length + i === index}
                divider
                sx={{ scrollMarginTop: "48px" }}
                onClick={() => void activateBookmark(entry)}
                title={[entry.title, entry.url, entry.folder]
                  .filter(Boolean)
                  .join("\n")}
              >
                <ListItemIcon sx={{ minWidth: 36 }}>
                  <BookmarkIcon fontSize="small" />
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
                      {entry.title}
                    </Typography>
                  }
                  secondary={
                    <>
                      <Typography
                        component="span"
                        variant="body2"
                        color="text.secondary"
                        display="block"
                        noWrap
                      >
                        {entry.url}
                      </Typography>
                      {entry.folder && (
                        <Typography
                          component="span"
                          variant="body2"
                          color="text.secondary"
                          display="block"
                          noWrap
                        >
                          {entry.folder}
                        </Typography>
                      )}
                    </>
                  }
                />
              </ListItemButton>
            ))}
          </List>
          {matches.length > limit && (
            <Button fullWidth onClick={() => setLimit((old) => old + pageSize)}>
              {t.bookmarksShowMore}
            </Button>
          )}
        </>
      )}
      {!bookmarksOnly && (
        <>
          <Divider />
          <ListSubheader
            component="div"
            sx={(theme) => ({
              color: theme.palette.text.primary,
              fontWeight: 500,
              bgcolor:
                theme.palette.mode === "light"
                  ? theme.palette.grey[100]
                  : theme.palette.grey[900],
            })}
          >
            {t.recentlyClosedHeader}
          </ListSubheader>
          <RecentlyClosedPage
            searchText={searchText}
            onMatchCount={onCounts ? setRecentCountState : undefined}
            onGroupingMatches={
              groupingEnabled ? setRecentGroupingMatches : undefined
            }
          />
          {query && (
            <>
              <Divider />
              <ListSubheader component="div">
                {t.historyHeader}
                {history.count != null
                  ? ` (${history.count}${history.capped ? "+" : ""})`
                  : ""}
              </ListSubheader>
              <HistoryAccessPanel history={history} />
              {historyOpenError && (
                <Alert severity="error" sx={{ m: 1 }}>
                  {t.historyOpenError}
                </Alert>
              )}
              <HistoryRows
                entries={historyVisible}
                selectedIndex={index - tabs.length - visible.length}
                selectedRef={historyRef}
                onOpen={(entry) => void activateHistory(entry)}
              />
              {history.entries.length > historyLimit && (
                <Button
                  fullWidth
                  onClick={() =>
                    setHistoryLimit((old) => old + HISTORY_PAGE_SIZE)
                  }
                >
                  {t.historyShowMore}
                </Button>
              )}
            </>
          )}
        </>
      )}
    </>
  );
};

export default SearchResult;
