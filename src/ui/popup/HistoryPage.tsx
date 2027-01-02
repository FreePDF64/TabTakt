import ClearIcon from "@mui/icons-material/Clear";
import PublicIcon from "@mui/icons-material/Public";
import SearchIcon from "@mui/icons-material/Search";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import ListSubheader from "@mui/material/ListSubheader";
import MenuItem from "@mui/material/MenuItem";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { Fragment, type Ref, useEffect, useRef, useState } from "react";
import t from "../../i18n/Translations";
import {
  HISTORY_PAGE_SIZE,
  type HistoryEntry,
  type HistoryRange,
  historyDay,
} from "../../platform/repository/HistoryRepository";
import { openBookmarkMaximized } from "../../platform/repository/MaximizedNavigationRepository";
import useBrowserHistory, {
  type BrowserHistoryState,
} from "../hooks/useBrowserHistory";

export const HistoryAccessPanel = ({
  history,
  standalone = false,
}: {
  history: BrowserHistoryState;
  standalone?: boolean;
}) => (
  <Box>
    {history.access === "denied" && (
      <Alert severity="info" sx={{ m: 1 }}>
        {t.historyPermissionExplanation}
        <Button
          sx={{ display: "block", mt: 1 }}
          variant="contained"
          size="small"
          disabled={history.busy}
          onClick={() => void history.changePermission(true)}
        >
          {t.historyAllow}
        </Button>
      </Alert>
    )}
    {history.access === "unavailable" && (
      <Alert severity="info" sx={{ m: 1 }}>
        {t.historyUnavailable}
      </Alert>
    )}
    {history.error && (
      <Alert severity="error" sx={{ m: 1 }}>
        {t.historyLoadError}
      </Alert>
    )}
    {history.loading && (
      <Box sx={{ p: 2, textAlign: "center" }}>
        <CircularProgress size={24} />
      </Box>
    )}
    {standalone && history.access === "allowed" && (
      <Button
        size="small"
        sx={{ mx: 1, textTransform: "none" }}
        disabled={history.busy}
        onClick={() => void history.changePermission(false)}
      >
        {t.historyRevoke}
      </Button>
    )}
    {history.capped && (
      <Alert severity="info" sx={{ m: 1 }}>
        {t.historyCapped}
      </Alert>
    )}
    {history.access === "allowed" &&
      !history.loading &&
      !history.error &&
      history.entries.length === 0 && (
        <Typography sx={{ p: 1, textAlign: "center" }} color="text.secondary">
          {t.noResultsFound}
        </Typography>
      )}
  </Box>
);

const locale = () => {
  try {
    return Intl.getCanonicalLocales(t.locale.replace(/_/g, "-"))[0];
  } catch {
    return undefined;
  }
};

export const HistoryRows = ({
  entries,
  selectedIndex = -1,
  selectedRef,
  onOpen,
}: {
  entries: HistoryEntry[];
  selectedIndex?: number;
  selectedRef?: Ref<HTMLDivElement>;
  onOpen: (entry: HistoryEntry) => void;
}) => {
  if (!entries.length) return null;
  const dateFormat = new Intl.DateTimeFormat(locale(), { dateStyle: "long" });
  const timeFormat = new Intl.DateTimeFormat(locale(), {
    hour: "2-digit",
    minute: "2-digit",
  });
  return (
    <List disablePadding sx={{ bgcolor: "background.paper" }}>
      {entries.map((entry, i) => {
        const day = historyDay(entry.lastVisitTime);
        return (
          <Fragment key={entry.id}>
            {(i === 0 || day !== historyDay(entries[i - 1].lastVisitTime)) && (
              <ListSubheader
                disableSticky
                component="div"
                sx={{ bgcolor: "action.hover", lineHeight: "32px" }}
              >
                {dateFormat.format(day)}
              </ListSubheader>
            )}
            <ListItemButton
              ref={selectedIndex === i ? selectedRef : null}
              selected={selectedIndex === i}
              divider
              title={`${entry.title}\n${entry.url}\n${dateFormat.format(day)} ${timeFormat.format(entry.lastVisitTime)}`}
              onClick={() => onOpen(entry)}
              sx={{ py: 0.25, scrollMarginTop: "40px" }}
            >
              <ListItemIcon sx={{ minWidth: 32 }}>
                <PublicIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText
                sx={{ minWidth: 0 }}
                primary={
                  <Typography noWrap variant="subtitle2">
                    {entry.title}
                  </Typography>
                }
                secondary={
                  <Typography
                    noWrap
                    component="span"
                    variant="body2"
                    color="text.secondary"
                    display="block"
                  >
                    {entry.url}
                  </Typography>
                }
              />
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ ml: 1, flexShrink: 0 }}
              >
                {timeFormat.format(entry.lastVisitTime)}
              </Typography>
            </ListItemButton>
          </Fragment>
        );
      })}
    </List>
  );
};

// Navigation uses the existing service worker so a closing popup cannot
// interrupt activation or maximization. No bookmark records are modified.
export const openHistoryEntry = (entry: HistoryEntry) =>
  openBookmarkMaximized({
    id: entry.id,
    title: entry.title,
    url: entry.url,
    folder: "",
  });

const HistoryPage = ({ onActivate }: { onActivate?: () => void }) => {
  const [query, setQuery] = useState("");
  const [range, setRange] = useState<HistoryRange>("all");
  const [limit, setLimit] = useState(HISTORY_PAGE_SIZE);
  const [selected, setSelected] = useState(-1);
  const [openError, setOpenError] = useState(false);
  const selectedRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const opening = useRef(false);
  const history = useBrowserHistory(true, query, range);
  const visible = history.entries.slice(0, limit);
  const index = Math.min(selected, visible.length - 1);
  const reset = () => {
    setLimit(HISTORY_PAGE_SIZE);
    setSelected(-1);
    setOpenError(false);
  };
  const open = async (entry: HistoryEntry) => {
    if (opening.current) return;
    opening.current = true;
    setOpenError(false);
    try {
      await openHistoryEntry(entry);
      onActivate?.();
    } catch {
      setOpenError(true);
    } finally {
      opening.current = false;
    }
  };
  useEffect(() => {
    if (index >= 0) selectedRef.current?.scrollIntoView({ block: "nearest" });
  }, [index]);
  return (
    <Box sx={{ minWidth: 0 }}>
      <Box
        sx={{
          px: 1,
          pt: 1,
          display: "flex",
          flexWrap: "wrap",
          gap: 1,
          alignItems: "center",
        }}
      >
        <TextField
          size="small"
          autoFocus
          inputRef={inputRef}
          sx={{ flex: "1 1 155px", minWidth: 0 }}
          value={query}
          placeholder={t.historySearch}
          onChange={(event) => {
            setQuery(event.target.value);
            reset();
          }}
          onKeyDown={(event) => {
            if (
              event.nativeEvent.isComposing ||
              !visible.length ||
              event.altKey ||
              event.ctrlKey ||
              event.metaKey
            )
              return;
            if (event.key === "ArrowDown" || event.key === "ArrowUp") {
              event.preventDefault();
              setSelected((old) =>
                old < 0
                  ? event.key === "ArrowDown"
                    ? 0
                    : visible.length - 1
                  : (Math.min(old, visible.length - 1) +
                      (event.key === "ArrowDown" ? 1 : visible.length - 1)) %
                    visible.length,
              );
            } else if (event.key === "Enter") {
              event.preventDefault();
              void open(visible[Math.max(0, index)]);
            }
          }}
          slotProps={{
            htmlInput: { "aria-label": t.historySearch, autoComplete: "off" },
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon fontSize="small" />
                </InputAdornment>
              ),
              endAdornment: query && (
                <InputAdornment position="end">
                  <IconButton
                    size="small"
                    aria-label={t.headerClearSearch}
                    onClick={() => {
                      setQuery("");
                      reset();
                      inputRef.current?.focus();
                    }}
                  >
                    <ClearIcon fontSize="small" />
                  </IconButton>
                </InputAdornment>
              ),
            },
          }}
        />
        <TextField
          select
          size="small"
          label={t.historyRange}
          value={range}
          sx={{ flex: "0 1 auto", minWidth: 100, maxWidth: "100%" }}
          onChange={(event) => {
            setRange(event.target.value as HistoryRange);
            reset();
          }}
        >
          <MenuItem value="all">{t.historyAll}</MenuItem>
          <MenuItem value="today">{t.historyToday}</MenuItem>
          <MenuItem value="yesterday">{t.historyYesterday}</MenuItem>
          <MenuItem value="week">{t.historyWeek}</MenuItem>
          <MenuItem value="month">{t.historyMonth}</MenuItem>
        </TextField>
      </Box>
      <Box sx={{ px: 1, pt: 0.5 }}>
        {history.count != null && (
          <Typography variant="caption" component="div" role="status">
            {t.historyHeader}: {history.count}
            {history.capped ? "+" : ""}
          </Typography>
        )}
      </Box>
      <HistoryAccessPanel history={history} standalone />
      {openError && (
        <Alert severity="error" sx={{ m: 1 }}>
          {t.historyOpenError}
        </Alert>
      )}
      <HistoryRows
        entries={visible}
        selectedIndex={index}
        selectedRef={selectedRef}
        onOpen={(entry) => void open(entry)}
      />
      {history.entries.length > limit && (
        <Button
          fullWidth
          onClick={() => setLimit((old) => old + HISTORY_PAGE_SIZE)}
        >
          {t.historyShowMore}
        </Button>
      )}
    </Box>
  );
};

export default HistoryPage;
