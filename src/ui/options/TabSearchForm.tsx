import BookmarkIcon from "@mui/icons-material/Bookmark";
import ClearIcon from "@mui/icons-material/Clear";
import HistoryIcon from "@mui/icons-material/History";
import PublicIcon from "@mui/icons-material/Public";
import SearchIcon from "@mui/icons-material/Search";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Container from "@mui/material/Container";
import Dialog from "@mui/material/Dialog";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import Stack from "@mui/material/Stack";
import { useTheme } from "@mui/material/styles";
import TextField from "@mui/material/TextField";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import { useCallback, useEffect, useRef, useState } from "react";
import t from "../../i18n/Translations";
import type { SearchCounts } from "../../model/SearchCounts";
import SearchHitCounts from "../components/SearchHitCounts";
import { WindowsProvider } from "../contexts/WindowsContext";
import HistoryPage from "../popup/HistoryPage";
import RecentlyClosedPage from "../popup/RecentlyClosedPage";
import SearchResult from "../popup/SearchResult";

const DialogFooter = () => {
  const theme = useTheme();

  return (
    <Stack
      component="footer"
      sx={{ py: 1, px: 1.5 }}
      direction="row"
      spacing={2}
    >
      <Typography
        variant="caption"
        color="textSecondary"
        sx={{ display: "flex", alignItems: "center", gap: 1 }}
      >
        <Box
          component="kbd"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: theme.palette.action.selected,
            borderRadius: 4,
            width: "20px",
            height: "18px",
          }}
        >
          <svg width="15" height="15" aria-label="Enter key" role="img">
            <g
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.2"
            >
              <path d="M12 3.53088v3c0 1-1 2-2 2H4M7 11.53088l-3-3 3-3" />
            </g>
          </svg>
        </Box>
        <span>{t.toSelect}</span>
      </Typography>
      <Typography
        variant="caption"
        color="textSecondary"
        sx={{ display: "flex", alignItems: "center", gap: 1 }}
      >
        <Box
          component="kbd"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: theme.palette.action.selected,
            borderRadius: 4,
            width: "20px",
            height: "18px",
          }}
        >
          <svg width="15" height="15" aria-label="Arrow down" role="img">
            <g
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.2"
            >
              <path d="M7.5 3.5v8M10.5 8.5l-3 3-3-3" />
            </g>
          </svg>
        </Box>
        <Box
          component="kbd"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: theme.palette.action.selected,
            borderRadius: 4,
            width: "20px",
            height: "18px",
          }}
        >
          <svg width="15" height="15" aria-label="Arrow up" role="img">
            <g
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.2"
            >
              <path d="M7.5 11.5v-8M10.5 6.5l-3-3-3 3" />
            </g>
          </svg>
        </Box>
        <span>{t.toNavigate}</span>
      </Typography>
      <Typography
        variant="caption"
        color="textSecondary"
        sx={{ display: "flex", alignItems: "center", gap: 1 }}
      >
        <Box
          component="kbd"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: theme.palette.action.selected,
            borderRadius: 4,
            width: "20px",
            height: "18px",
          }}
        >
          <svg width="15" height="15" aria-label="Escape key" role="img">
            <g
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.2"
            >
              <path d="M13.6167 8.936c-.1065.3583-.6883.962-1.4875.962-.7993 0-1.653-.9165-1.653-2.1258v-.5678c0-1.2548.7896-2.1016 1.653-2.1016.8634 0 1.3601.4778 1.4875 1.0724M9 6c-.1352-.4735-.7506-.9219-1.46-.8972-.7092.0246-1.344.57-1.344 1.2166s.4198.8812 1.3445.9805C8.465 7.3992 8.968 7.9337 9 8.5c.032.5663-.454 1.398-1.4595 1.398C6.6593 9.898 6 9 5.963 8.4851m-1.4748.5368c-.2635.5941-.8099.876-1.5443.876s-1.7073-.6248-1.7073-2.204v-.4603c0-1.0416.721-2.131 1.7073-2.131.9864 0 1.6425 1.031 1.5443 2.2492h-2.956" />
            </g>
          </svg>
        </Box>
        <span>{t.toClose}</span>
      </Typography>
    </Stack>
  );
};

type SearchDialogProps = {
  open: boolean;
  onClose: () => void;
  bookmarksOnly?: boolean;
  recentlyOnly?: boolean;
  historyOnly?: boolean;
};
const SearchDialog = (props: SearchDialogProps) => {
  const {
    open,
    onClose,
    bookmarksOnly = false,
    recentlyOnly = false,
    historyOnly = false,
  } = props;
  const searchLabel = bookmarksOnly
    ? t.searchBookmarks
    : t.searchTabsAndBookmarks;
  const textFieldRef = useRef<HTMLInputElement | null>(null);
  const [searchText, setSearchText] = useState("");
  const [searchCounts, setSearchCounts] = useState<SearchCounts | null>(null);

  const closeDialog = useCallback(() => {
    setSearchText("");
    setSearchCounts(null);
    onClose();
  }, [onClose]);

  const onChangeSearchText = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchText(event.target.value);
  };

  const onClearSearchText = () => {
    setSearchText("");
    textFieldRef.current?.focus();
  };

  return (
    <Dialog
      sx={{
        maxHeight: 600,
        "& .MuiDialog-container": {
          alignItems: "flex-start",
        },
      }}
      fullWidth
      open={open}
      onClose={closeDialog}
      aria-label={
        historyOnly
          ? t.historyHeader
          : recentlyOnly
            ? t.recentlyClosedHeader
            : searchLabel
      }
    >
      {!recentlyOnly && !historyOnly && (
        <Container sx={{ pt: 2, px: 2 }} disableGutters>
          <TextField
            inputRef={textFieldRef}
            placeholder={searchLabel}
            value={searchText}
            onChange={onChangeSearchText}
            fullWidth
            autoFocus
            slotProps={{
              htmlInput: {
                autoComplete: "off",
                "aria-label": searchLabel,
              },
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon />
                  </InputAdornment>
                ),
                endAdornment: searchText && (
                  <InputAdornment
                    position="end"
                    sx={{ color: "inherit", ml: 0.5, flexShrink: 0 }}
                  >
                    <SearchHitCounts
                      searchText={searchText}
                      counts={searchCounts}
                      bookmarksOnly={bookmarksOnly}
                    />
                    <IconButton
                      onClick={onClearSearchText}
                      aria-label={t.headerClearSearch}
                    >
                      <ClearIcon />
                    </IconButton>
                  </InputAdornment>
                ),
              },
            }}
          />
        </Container>
      )}
      <Box
        sx={{
          overflowY: "auto",
          px: recentlyOnly || historyOnly ? 1 : 2,
          pt: recentlyOnly || historyOnly ? 1 : 0,
          pb: 2,
        }}
      >
        {open &&
          (historyOnly ? (
            <HistoryPage onActivate={closeDialog} />
          ) : recentlyOnly ? (
            <RecentlyClosedPage standalone onActivate={closeDialog} />
          ) : (
            <SearchResult
              searchText={searchText}
              resetSearch={closeDialog}
              onActivate={closeDialog}
              bookmarksOnly={bookmarksOnly}
              enableGrouping={!bookmarksOnly && !recentlyOnly}
              onCounts={setSearchCounts}
            />
          ))}
      </Box>
      <Divider />
      <DialogFooter />
    </Dialog>
  );
};

const TabSearchForm = () => {
  const theme = useTheme();
  const [searchMode, setSearchMode] = useState<
    "all" | "bookmarks" | "recently" | "history" | null
  >(null);
  const openSearchDialog = searchMode !== null;

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "/" && !openSearchDialog) {
        event.preventDefault();
        setSearchMode("all");
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [openSearchDialog]);

  return (
    <>
      <Button
        variant="outlined"
        size="small"
        startIcon={<SearchIcon />}
        endIcon={
          <Chip
            style={{
              borderRadius: 8,
              fontWeight: "bold",
              marginLeft: theme.spacing(4),
              color: "inherit",
              borderColor: "color-mix(in srgb, currentColor 35%, transparent)",
            }}
            label="/"
            component="kbd"
            variant="outlined"
            size="small"
          />
        }
        sx={{
          textTransform: "none",
          color: "inherit",
          borderColor: "color-mix(in srgb, currentColor 35%, transparent)",
          backgroundColor: "color-mix(in srgb, currentColor 15%, transparent)",
          "&:hover": {
            backgroundColor:
              "color-mix(in srgb, currentColor 25%, transparent)",
          },
          transition: "border-color 0.2s",
        }}
        onClick={() => setSearchMode("all")}
      >
        {t.searchTabsAndBookmarks}
      </Button>
      <Tooltip
        title={t.recentlyClosedHeader}
        enterDelay={1000}
        enterNextDelay={1000}
        disableInteractive
      >
        <IconButton
          color="inherit"
          aria-label={t.recentlyClosedHeader}
          onClick={() => setSearchMode("recently")}
        >
          <HistoryIcon />
        </IconButton>
      </Tooltip>
      <Tooltip
        title={t.historyHeader}
        enterDelay={1000}
        enterNextDelay={1000}
        disableInteractive
      >
        <IconButton
          color="inherit"
          aria-label={t.historyHeader}
          onClick={() => setSearchMode("history")}
        >
          <PublicIcon />
        </IconButton>
      </Tooltip>
      <Tooltip title={t.bookmarksHeader} enterDelay={1000} disableInteractive>
        <IconButton
          color="inherit"
          aria-label={t.bookmarksHeader}
          onClick={() => setSearchMode("bookmarks")}
        >
          <BookmarkIcon />
        </IconButton>
      </Tooltip>
      <WindowsProvider>
        <SearchDialog
          open={openSearchDialog}
          bookmarksOnly={searchMode === "bookmarks"}
          recentlyOnly={searchMode === "recently"}
          historyOnly={searchMode === "history"}
          onClose={() => setSearchMode(null)}
        />
      </WindowsProvider>
    </>
  );
};

export default TabSearchForm;
