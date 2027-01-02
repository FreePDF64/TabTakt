import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ImportExportIcon from "@mui/icons-material/ImportExport";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import SettingsIcon from "@mui/icons-material/Settings";
import AppBar from "@mui/material/AppBar";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Toolbar from "@mui/material/Toolbar";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import { useContext, useState } from "react";
import t from "../../i18n/Translations";
import { DashboardHeaderActionMenu } from "../components/ActionMenu";
import FontSizeControl from "../components/FontSizeControl";
import { ThemeColorContext } from "../contexts/ThemeColorContext";
import ThemeColorSettingForm from "../popup/SettingsPage/ThemeColorSettingForm";
import { toolbarColorStyle } from "../resources/themeColorPalette";
import TabSearchForm from "./TabSearchForm";

const Header = ({ backupPage = false }: { backupPage?: boolean }) => {
  const [open, setOpen] = useState(false);
  const [menuAnchor, setMenuAnchor] = useState<HTMLElement | null>(null);
  const { toolbarColor } = useContext(ThemeColorContext);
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
        sx={{
          "& > .MuiIconButton-root": {
            p: 0.5,
            width: 32,
            minWidth: 32,
            minHeight: 36,
          },
        }}
      >
        <Typography variant="h6" component="h1" sx={{ flexGrow: 1 }}>
          TabTakt
        </Typography>

        {backupPage ? (
          <Button
            href="options.html"
            color="inherit"
            startIcon={<ArrowBackIcon />}
            sx={{ textTransform: "none" }}
          >
            {t.openDashboard}
          </Button>
        ) : (
          <>
            <TabSearchForm />
            <Tooltip title={t.backupTitle} enterDelay={1000} disableInteractive>
              <IconButton
                color="inherit"
                aria-label={t.backupTitle}
                href="options.html?backup=1"
              >
                <ImportExportIcon />
              </IconButton>
            </Tooltip>
          </>
        )}
        <Tooltip title={t.optionsNavigationSettings}>
          <IconButton
            color="inherit"
            aria-label={t.optionsNavigationSettings}
            onClick={() => setOpen(true)}
          >
            <SettingsIcon />
          </IconButton>
        </Tooltip>
        <Tooltip title={t.headerMenu} enterDelay={1000} disableInteractive>
          <IconButton
            color="inherit"
            aria-label={t.headerMenu}
            onClick={(event) => setMenuAnchor(event.currentTarget)}
          >
            <MoreVertIcon />
          </IconButton>
        </Tooltip>
        <DashboardHeaderActionMenu
          isOpenMenu={Boolean(menuAnchor)}
          anchorElement={menuAnchor}
          onCloseMenu={() => setMenuAnchor(null)}
        />
        <Dialog
          open={open}
          onClose={() => setOpen(false)}
          fullWidth
          maxWidth="xs"
        >
          <DialogTitle>{t.optionsNavigationSettings}</DialogTitle>
          <DialogContent sx={{ pt: "8px !important" }}>
            <Stack spacing={2}>
              <ThemeColorSettingForm />
              <FontSizeControl />
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpen(false)}>{t.toClose}</Button>
          </DialogActions>
        </Dialog>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
