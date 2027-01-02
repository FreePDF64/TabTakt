import BookmarkIcon from "@mui/icons-material/Bookmark";
import HistoryIcon from "@mui/icons-material/History";
import PublicIcon from "@mui/icons-material/Public";
import WebAssetIcon from "@mui/icons-material/WebAsset";
import Box from "@mui/material/Box";
import Tooltip from "@mui/material/Tooltip";
import {
  countsForQuery,
  displaySearchCount,
  type SearchCounts,
} from "../../model/SearchCounts";

type SearchHitCountsProps = {
  searchText: string;
  counts: SearchCounts | null;
  bookmarksOnly?: boolean;
  recentlyOnly?: boolean;
};

const categories = [
  ["tabs", "search_matches_open_tabs", WebAssetIcon],
  ["recently", "search_matches_recently_closed", HistoryIcon],
  ["history", "search_matches_history", PublicIcon],
  ["bookmarks", "search_matches_bookmarks", BookmarkIcon],
] as const;

// Presentation only. The results list reports its existing match counts.
const SearchHitCounts = ({
  searchText,
  counts,
  bookmarksOnly = false,
  recentlyOnly = false,
}: SearchHitCountsProps) => {
  if (!searchText.trim()) return null;

  const result = countsForQuery(searchText, counts);
  const visibleCategories = recentlyOnly
    ? categories.filter(([key]) => key === "recently")
    : bookmarksOnly
      ? categories.filter(([key]) => key === "bookmarks")
      : categories;

  return (
    <Box
      role="status"
      data-tabtakt-search-counts
      aria-live="polite"
      aria-atomic
      sx={(theme) => ({
        display: "inline-flex",
        alignItems: "center",
        flexShrink: 0,
        gap: "4px",
        whiteSpace: "nowrap",
        color: "inherit",
        fontSize: theme.typography.pxToRem(13),
        fontWeight: 500,
        fontVariantNumeric: "tabular-nums",
        lineHeight: 1.2,
      })}
    >
      {visibleCategories.map(([key, message, Icon]) => {
        const display =
          displaySearchCount(result?.[key]) +
          (key === "history" && result?.historyCapped ? "+" : "");
        const label = chrome.i18n.getMessage(message, [display]);
        return (
          <Tooltip
            key={key}
            title={label}
            enterDelay={1000}
            enterNextDelay={1000}
            disableInteractive
          >
            <span
              role="img"
              aria-label={label}
              data-tabtakt-search-count={key}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "2px",
              }}
            >
              <Icon fontSize="inherit" aria-hidden />
              <span aria-hidden>{display}</span>
            </span>
          </Tooltip>
        );
      })}
    </Box>
  );
};

export default SearchHitCounts;
