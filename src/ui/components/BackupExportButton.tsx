import DownloadIcon from "@mui/icons-material/Download";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import { useState } from "react";
import t from "../../i18n/Translations";
import { exportBackup } from "../../platform/repository/BackupRepository";

const BackupExportButton = ({ disabled = false }: { disabled?: boolean }) => {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);

  const download = async () => {
    setBusy(true);
    setError(false);
    try {
      const json = await exportBackup();
      const blob = new Blob([json], { type: "application/json;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      const now = new Date();
      const date = [
        now.getFullYear(),
        String(now.getMonth() + 1).padStart(2, "0"),
        String(now.getDate()).padStart(2, "0"),
      ].join("-");
      link.href = url;
      link.download = `TabTakt-Backup-${date}.json`;
      document.body.appendChild(link);
      try {
        link.click();
      } finally {
        link.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 60_000);
      }
    } catch {
      setError(true);
    } finally {
      setBusy(false);
    }
  };

  return (
    <Stack spacing={0.5} sx={{ flex: 1, minWidth: 0 }}>
      <Button
        fullWidth
        variant="outlined"
        startIcon={<DownloadIcon />}
        disabled={disabled || busy}
        onClick={() => void download()}
        sx={{ textTransform: "none" }}
      >
        {t.backupExport}
      </Button>
      {error && <Alert severity="error">{t.backupExportError}</Alert>}
    </Stack>
  );
};
export default BackupExportButton;
