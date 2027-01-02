import Box from "@mui/material/Box";
import { useEffect, useState } from "react";
import { defaultPopupSize, type PopupSize } from "../../model/PopupSize";
import type { SearchCounts } from "../../model/SearchCounts";
import { getPopupSizeSetting } from "../../platform/repository/SettingsRepository";
import BookmarksPage from "./BookmarksPage";
import Header from "./Header";
import HistoryPage from "./HistoryPage";
import RecentlyClosedPage from "./RecentlyClosedPage";
import SaveAndRestorePage from "./SaveAndRestorePage";
import SearchResult from "./SearchResult";
import SettingsPage from "./SettingsPage";
import TidyTabsPage from "./TidyTabsPage";
import WindowsContainer from "./WindowsContainer";

export type PopupPage =
  | "root"
  | "recentlyClosed"
  | "history"
  | "bookmarks"
  | "saveAndRestore"
  | "tidyTabs"
  | "settings";
type HomeProps = {
  sidePanel: boolean;
};

const Home = (props: HomeProps) => {
  const { sidePanel } = props;
  const [searchText, setSearchText] = useState("");
  const [searchCounts, setSearchCounts] = useState<SearchCounts | null>(null);
  const [currentPage, setCurrentPage] = useState<PopupPage>("root");
  const [popupSizeState, setPopupSizeState] =
    useState<PopupSize>(defaultPopupSize);

  const [popupSizeReady, setPopupSizeReady] = useState(false);
  const popupRoot =
    !sidePanel && searchText.length === 0 && currentPage === "root";

  const clearSearchText = () => {
    setSearchText("");
  };

  useEffect(() => {
    const initState = async () => {
      try {
        setPopupSizeState(await getPopupSizeSetting());
      } catch {
        // Keep the default size if saved settings are temporarily unavailable.
      } finally {
        setPopupSizeReady(true);
      }
    };
    initState();
  }, []);

  return (
    <Box
      style={{
        maxHeight: sidePanel ? undefined : popupSizeState.height,
        width: sidePanel ? "100%" : popupSizeState.width,
        overflowY: popupRoot ? "hidden" : "auto",
        display: popupRoot ? "flex" : undefined,
        flexDirection: popupRoot ? "column" : undefined,
      }}
    >
      <Header
        sidePanel={sidePanel}
        currentPage={currentPage}
        searchText={searchText}
        setCurrentPage={setCurrentPage}
        setSearchText={setSearchText}
        searchCounts={searchCounts}
      />
      {searchText.length > 0 && (
        <SearchResult
          searchText={searchText}
          resetSearch={clearSearchText}
          onCounts={setSearchCounts}
          enableGrouping={currentPage === "root"}
          onActivate={sidePanel ? undefined : () => window.close()}
        />
      )}
      {searchText.length === 0 && currentPage === "root" && (
        <WindowsContainer
          autoRevealActive={!sidePanel}
          ready={sidePanel || popupSizeReady}
        />
      )}
      {searchText.length === 0 && currentPage === "bookmarks" && (
        <BookmarksPage />
      )}
      {searchText.length === 0 && currentPage === "history" && (
        <HistoryPage
          onActivate={sidePanel ? undefined : () => window.close()}
        />
      )}
      {searchText.length === 0 && currentPage === "recentlyClosed" && (
        <RecentlyClosedPage standalone />
      )}
      {searchText.length === 0 && currentPage === "saveAndRestore" && (
        <Box sx={{ p: 1 }}>
          <SaveAndRestorePage />
        </Box>
      )}
      {searchText.length === 0 && currentPage === "tidyTabs" && (
        <Box sx={{ p: 1 }}>
          <TidyTabsPage />
        </Box>
      )}
      {searchText.length === 0 && currentPage === "settings" && (
        <Box sx={{ p: 1 }}>
          <SettingsPage />
        </Box>
      )}
    </Box>
  );
};

export default Home;
