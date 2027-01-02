import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import AutoAwesomeMotionIcon from "@mui/icons-material/AutoAwesomeMotion";
import BookmarkIcon from "@mui/icons-material/Bookmark";
import ClearIcon from "@mui/icons-material/Clear";
import HistoryIcon from "@mui/icons-material/History";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import PublicIcon from "@mui/icons-material/Public";
import SearchIcon from "@mui/icons-material/Search";
import SettingsIcon from "@mui/icons-material/Settings";
import SyncIcon from "@mui/icons-material/Sync";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import InputBase from "@mui/material/InputBase";
import { styled } from "@mui/material/styles";
import Toolbar from "@mui/material/Toolbar";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import { useContext, useState } from "react";
import t from "../../i18n/Translations";
import type { SearchCounts } from "../../model/SearchCounts";
import { PopupHeaderActionMenu } from "../components/ActionMenu";
import SearchHitCounts from "../components/SearchHitCounts";
import { ThemeColorContext } from "../contexts/ThemeColorContext";
import { toolbarColorStyle } from "../resources/themeColorPalette";
import type { PopupPage } from "./Home";

type HeaderProps = {
  sidePanel: boolean;
  currentPage: PopupPage;
  searchText: string;
  setCurrentPage: (page: PopupPage) => void;
  setSearchText: (value: string) => void;
  searchCounts: SearchCounts | null;
};

const Search = styled("div")(({ theme }) => ({
  position: "relative",
  borderRadius: theme.shape.borderRadius,
  backgroundColor: "color-mix(in srgb, currentColor 15%, transparent)",
  "&:hover": {
    backgroundColor: "color-mix(in srgb, currentColor 25%, transparent)",
  },
  marginRight: theme.spacing(0.5),
  marginLeft: 0,
  flex: "1 1 124px",
  minWidth: 0,
  containerType: "inline-size",
}));

const SearchIconWrapper = styled("div")(({ theme }) => ({
  padding: theme.spacing(0, 1),
  height: "100%",
  position: "absolute",
  pointerEvents: "none",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  [`@container (max-width: ${theme.typography.fontSize >= 17 ? 350 : 295}px)`]:
    {
      height: theme.typography.pxToRem(28),
    },
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: "inherit",
  "& .MuiInputBase-input::placeholder": { color: "currentColor", opacity: 0.8 },
  "& .MuiInputBase-input": {
    padding: theme.spacing(0.5, 1, 0.5, 0),
    paddingLeft: `calc(1em + ${theme.spacing(3)})`,
    transition: theme.transitions.create("width"),
    width: "100%",
    minWidth: 0,
  },
  // Keep the search text usable on narrow panels, including large font sizes.
  [`@container (max-width: ${theme.typography.fontSize >= 17 ? 350 : 295}px)`]:
    {
      flexWrap: "wrap",
      "& .MuiInputBase-input": {
        flex: "1 1 100%",
        boxSizing: "border-box",
      },
      "& .MuiInputAdornment-root": {
        marginLeft: "auto",
        paddingRight: 2,
        height: "auto",
        maxHeight: "none",
        maxWidth: "100%",
        boxSizing: "border-box",
      },
      "& [data-tabtakt-search-counts]": {
        flexWrap: "wrap",
        flexShrink: 1,
        minWidth: 0,
      },
      "& .MuiInputAdornment-root .MuiIconButton-root": { flexShrink: 0 },
    },
}));

const Header = (props: HeaderProps) => {
  const {
    sidePanel,
    currentPage,
    searchText,
    setCurrentPage,
    setSearchText,
    searchCounts,
  } = props;
  const { toolbarColor } = useContext(ThemeColorContext);

  const onInputSearchField = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchText(event.target.value);
  };
  const onClearSearchText = () => {
    setSearchText("");
  };

  const BasicIcons = () => {
    const [menuAnchorElement, setMenuAnchorElement] =
      useState<HTMLElement | null>(null);
    const onClickActionMenu = (event: React.MouseEvent<HTMLElement>) => {
      setMenuAnchorElement(event.currentTarget);
    };
    const onCloseMenu = () => setMenuAnchorElement(null);

    return (
      <>
        <Tooltip
          title={t.headerMenu}
          enterDelay={1000}
          enterNextDelay={1000}
          disableInteractive
        >
          <IconButton
            color="inherit"
            onClick={onClickActionMenu}
            aria-label={t.headerMenu}
          >
            <MoreVertIcon />
          </IconButton>
        </Tooltip>
        <PopupHeaderActionMenu
          isOpenMenu={Boolean(menuAnchorElement)}
          anchorElement={menuAnchorElement}
          onCloseMenu={onCloseMenu}
          sidePanel={sidePanel}
        />
      </>
    );
  };

  if (
    [
      "recentlyClosed",
      "history",
      "bookmarks",
      "saveAndRestore",
      "tidyTabs",
      "settings",
    ].includes(currentPage)
  ) {
    return (
      <AppBar
        position="static"
        color="primary"
        sx={(theme) =>
          toolbarColorStyle(
            toolbarColor,
            theme.palette.mode,
            theme.palette.primary.main,
            theme.palette.background.paper,
            currentPage === "recentlyClosed" ||
              currentPage === "history" ||
              currentPage === "bookmarks",
          )
        }
      >
        <Toolbar
          variant="dense"
          sx={{
            "&&": { minHeight: 34, py: 0.125 },
            "& > .MuiIconButton-root": { p: 0.75, minWidth: 32, minHeight: 32 },
          }}
        >
          <IconButton
            sx={{ mr: 1 }}
            color="inherit"
            onClick={() => setCurrentPage("root")}
            aria-label={t.headerBack}
          >
            <ArrowBackIcon />
          </IconButton>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            {currentPage === "recentlyClosed" && t.recentlyClosedHeader}
            {currentPage === "history" && t.historyHeader}
            {currentPage === "bookmarks" && t.bookmarksHeader}
            {currentPage === "saveAndRestore" &&
              t.optionsNavigationSaveAndRestore}
            {currentPage === "tidyTabs" && t.optionsNavigationTidyTabs}
            {currentPage === "settings" && t.optionsNavigationSettings}
          </Typography>
          <BasicIcons />
        </Toolbar>
      </AppBar>
    );
  }

  return (
    <AppBar
      position="static"
      color="primary"
      sx={(theme) =>
        toolbarColorStyle(
          toolbarColor,
          theme.palette.mode,
          theme.palette.primary.main,
          theme.palette.background.paper,
        )
      }
    >
      <Toolbar
        variant="dense"
        sx={{
          // The regular Toolbar can raise its minimum height in landscape
          // popups. Dense removes that viewport-dependent rule.
          "&&": { minHeight: 32, py: 0 },
          flexWrap: "wrap",
          rowGap: 0.25,
          "& > :first-of-type": { flexGrow: 1 },
          "@media (max-width: 325px)": {
            "& > :first-of-type": { flexBasis: "100%" },
            justifyContent: "flex-end",
          },
        }}
      >
        <Search>
          <SearchIconWrapper>
            <SearchIcon />
          </SearchIconWrapper>
          <StyledInputBase
            placeholder={t.searchTabsAndBookmarks}
            inputProps={{ "aria-label": t.searchTabsAndBookmarks }}
            value={searchText}
            onChange={onInputSearchField}
            autoFocus
            fullWidth
            endAdornment={
              searchText && (
                <InputAdornment
                  sx={{ color: "inherit", ml: 0.5, flexShrink: 0 }}
                  position="end"
                >
                  <SearchHitCounts
                    searchText={searchText}
                    counts={searchCounts}
                  />
                  <IconButton
                    color="inherit"
                    sx={{ p: 0.5 }}
                    onClick={onClearSearchText}
                    aria-label={t.headerClearSearch}
                  >
                    <ClearIcon />
                  </IconButton>
                </InputAdornment>
              )
            }
          />
        </Search>
        <Box
          sx={{
            display: "flex",
            flexShrink: 0,
            "& .MuiIconButton-root": {
              p: 0.5,
              width: 25,
              minWidth: 25,
              minHeight: 32,
            },
            "& .MuiSvgIcon-root": { fontSize: "1.0625rem" },
          }}
        >
          {searchText.length === 0 && (
            <>
              <Tooltip
                title={t.optionsNavigationTidyTabs}
                enterDelay={1000}
                enterNextDelay={1000}
                disableInteractive
              >
                <IconButton
                  onClick={() => setCurrentPage("tidyTabs")}
                  color="inherit"
                  aria-label={t.optionsNavigationTidyTabs}
                >
                  <AutoAwesomeMotionIcon />
                </IconButton>
              </Tooltip>
              <Tooltip
                title={t.recentlyClosedHeader}
                enterDelay={1000}
                enterNextDelay={1000}
                disableInteractive
              >
                <IconButton
                  color="inherit"
                  aria-label={t.recentlyClosedHeader}
                  onClick={() => setCurrentPage("recentlyClosed")}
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
                  onClick={() => setCurrentPage("history")}
                >
                  <PublicIcon />
                </IconButton>
              </Tooltip>
              <Tooltip
                title={t.bookmarksHeader}
                enterDelay={1000}
                enterNextDelay={1000}
                disableInteractive
              >
                <IconButton
                  color="inherit"
                  aria-label={t.bookmarksHeader}
                  onClick={() => setCurrentPage("bookmarks")}
                >
                  <BookmarkIcon />
                </IconButton>
              </Tooltip>
              <Tooltip
                title={t.optionsNavigationSaveAndRestore}
                enterDelay={1000}
                enterNextDelay={1000}
                disableInteractive
              >
                <IconButton
                  onClick={() => setCurrentPage("saveAndRestore")}
                  color="inherit"
                  aria-label={t.optionsNavigationSaveAndRestore}
                >
                  <SyncIcon />
                </IconButton>
              </Tooltip>
              <Tooltip
                title={t.optionsNavigationSettings}
                enterDelay={1000}
                enterNextDelay={1000}
                disableInteractive
              >
                <IconButton
                  color="inherit"
                  onClick={() => setCurrentPage("settings")}
                  aria-label={t.optionsNavigationSettings}
                >
                  <SettingsIcon />
                </IconButton>
              </Tooltip>
            </>
          )}
          <BasicIcons />
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
