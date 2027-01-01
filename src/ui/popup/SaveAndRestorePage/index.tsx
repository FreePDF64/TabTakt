import UploadFileIcon from "@mui/icons-material/UploadFile";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import { useState } from "react";
import t from "../../../i18n/Translations";
import BackupExportButton from "../../components/BackupExportButton";
import { StoredTabGroupsProvider } from "../../contexts/StoredTabGroupsContext";
import { StoredWindowsProvider } from "../../contexts/StoredWindowsContext";
import StoredTabGroups from "./StoredTabGroups";
import StoredWindows from "./StoredWindows";

type Page = "window" | "tabGroup";

const SaveAndRestorePage = () => {
  const [currentPage, setCurrentPage] = useState<Page>("window");
  const pages = [
    {
      value: "window",
      label: t.window,
    },
    {
      value: "tabGroup",
      label: t.tabGroup,
    },
  ];

  const onChangePage = (_: React.MouseEvent<HTMLElement>, page: Page) => {
    if (page === null) return;
    setCurrentPage(page);
  };

  return (
    <Stack sx={{ height: "100%" }} spacing={1}>
      <ToggleButtonGroup
        fullWidth
        exclusive
        value={currentPage}
        color="primary"
        onChange={onChangePage}
      >
        {pages.map((page) => (
          <ToggleButton
            key={page.value}
            value={page.value}
            sx={{ minHeight: 28, py: 0.125, textTransform: "none" }}
          >
            {page.label}
          </ToggleButton>
        ))}
      </ToggleButtonGroup>
      <Stack
        direction="row"
        spacing={1}
        alignItems="flex-start"
        sx={{ "& .MuiButton-root": { minHeight: 26, py: 0.125 } }}
      >
        <BackupExportButton />
        <Button
          variant="outlined"
          startIcon={<UploadFileIcon />}
          sx={{ flex: 1, minWidth: 0, textTransform: "none" }}
          onClick={() =>
            void chrome.tabs.create({
              url: chrome.runtime.getURL("options.html?backup=1"),
            })
          }
        >
          {t.backupImport}
        </Button>
      </Stack>
      {currentPage === "window" && (
        <StoredWindowsProvider>
          <StoredWindows />
        </StoredWindowsProvider>
      )}
      {currentPage === "tabGroup" && (
        <StoredTabGroupsProvider>
          <StoredTabGroups />
        </StoredTabGroupsProvider>
      )}
    </Stack>
  );
};

export default SaveAndRestorePage;
