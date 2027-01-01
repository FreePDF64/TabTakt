import ClearIcon from "@mui/icons-material/Clear";
import SearchIcon from "@mui/icons-material/Search";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import TextField from "@mui/material/TextField";
import { useRef, useState } from "react";
import t from "../../i18n/Translations";
import type { SearchCounts } from "../../model/SearchCounts";
import SearchHitCounts from "../components/SearchHitCounts";
import SearchResult from "./SearchResult";

const BookmarksPage = () => {
  const [query, setQuery] = useState("");
  const [searchCounts, setSearchCounts] = useState<SearchCounts | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const clear = () => {
    setQuery("");
    inputRef.current?.focus();
  };

  return (
    <Box sx={{ minWidth: 0 }}>
      <Box sx={{ p: 1 }}>
        <TextField
          size="small"
          fullWidth
          autoFocus
          inputRef={inputRef}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={t.searchBookmarks}
          slotProps={{
            htmlInput: {
              "aria-label": t.searchBookmarks,
              autoComplete: "off",
            },
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
              endAdornment: query && (
                <InputAdornment
                  position="end"
                  sx={{ color: "inherit", ml: 0.5, flexShrink: 0 }}
                >
                  <SearchHitCounts
                    searchText={query}
                    counts={searchCounts}
                    bookmarksOnly
                  />
                  <IconButton
                    size="small"
                    aria-label={t.headerClearSearch}
                    onClick={clear}
                  >
                    <ClearIcon />
                  </IconButton>
                </InputAdornment>
              ),
            },
          }}
        />
      </Box>
      <SearchResult
        searchText={query}
        resetSearch={clear}
        bookmarksOnly
        onCounts={setSearchCounts}
      />
    </Box>
  );
};

export default BookmarksPage;
