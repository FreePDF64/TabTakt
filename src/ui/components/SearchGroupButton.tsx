import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Tooltip from "@mui/material/Tooltip";
import { useEffect, useRef, useState } from "react";
import t from "../../i18n/Translations";
import { groupSearchMatchesInBackground } from "../../platform/repository/MaximizedNavigationRepository";
import type { SearchGroupingSource } from "../../platform/repository/SearchGroupingRepository";

type Props = {
  query: string;
  source: SearchGroupingSource;
  count: number;
  confirmCount?: number;
  disabled?: boolean;
  onGrouped?: () => void;
};

const SearchGroupButton = ({
  query,
  source,
  count,
  confirmCount = 0,
  disabled,
  onGrouped,
}: Props) => {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const running = useRef(false);
  const mounted = useRef(false);
  const latestQuery = useRef(query);
  latestQuery.current = query;
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);
  // biome-ignore lint/correctness/useExhaustiveDependencies: reset feedback for a new search.
  useEffect(() => {
    setError(false);
    setConfirm(false);
  }, [query]);

  if (!query.trim() || count === 0) return null;
  const label = t.groupTabsSearchResultTabs;
  const description = `${t.groupTabsSearchResultTabsDescription} ${t.historyGroupingNote}`;

  const group = async () => {
    if (running.current || disabled) return;
    setConfirm(false);
    running.current = true;
    setBusy(true);
    setError(false);
    try {
      await groupSearchMatchesInBackground(query, source);
      if (mounted.current && latestQuery.current === query) onGrouped?.();
    } catch {
      if (mounted.current && latestQuery.current === query) setError(true);
    } finally {
      running.current = false;
      if (mounted.current) setBusy(false);
    }
  };

  return (
    <Box sx={{ m: 1 }}>
      <Tooltip title={description}>
        <span style={{ display: "block" }}>
          <Button
            variant="contained"
            sx={{ width: "100%", textTransform: "none" }}
            disabled={busy || disabled}
            onClick={() => {
              if (confirmCount > 30) setConfirm(true);
              else void group();
            }}
          >
            {`${label}: ${query}`}
          </Button>
        </span>
      </Tooltip>
      {confirm && (
        <Alert severity="warning" sx={{ mt: 1 }}>
          {t.groupSearchConfirm(confirmCount)}
          <Box sx={{ display: "flex", gap: 1, mt: 1 }}>
            <Button
              size="small"
              variant="contained"
              disabled={busy || disabled}
              onClick={() => void group()}
            >
              {label}
            </Button>
            <Button size="small" onClick={() => setConfirm(false)}>
              {t.cancel}
            </Button>
          </Box>
        </Alert>
      )}
      {error && (
        <Alert severity="error" sx={{ mt: 1 }}>
          {t.groupSearchError}
        </Alert>
      )}
    </Box>
  );
};
export default SearchGroupButton;
