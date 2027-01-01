import UploadFileIcon from "@mui/icons-material/UploadFile";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Checkbox from "@mui/material/Checkbox";
import Divider from "@mui/material/Divider";
import FormControlLabel from "@mui/material/FormControlLabel";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useRef, useState } from "react";
import t from "../../i18n/Translations";
import {
  type Backup,
  type BackupMode,
  importBackup,
  MAX_BACKUP_BYTES,
  parseBackup,
} from "../../platform/repository/BackupRepository";
import BackupExportButton from "../components/BackupExportButton";

const BackupPage = () => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [backup, setBackup] = useState<Backup | null>(null);
  const [filename, setFilename] = useState("");
  const [mode, setMode] = useState<BackupMode>("merge");
  const [confirmed, setConfirmed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState("");

  const chooseFile = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    setBusy(true);
    setBackup(null);
    setFilename("");
    setConfirmed(false);
    setMode("merge");
    setError("");
    setResult("");
    try {
      if (file.size > MAX_BACKUP_BYTES) {
        setError(t.backupTooLarge);
        return;
      }
      setBackup(parseBackup(await file.text()));
      setFilename(file.name);
    } catch {
      setError(t.backupInvalid);
    } finally {
      setBusy(false);
    }
  };

  const apply = async () => {
    if (!backup || busy || (mode === "replace" && !confirmed)) return;
    setBusy(true);
    setError("");
    setResult("");
    try {
      const counts = await importBackup(backup, mode);
      setResult(
        `${mode === "merge" ? t.backupAdded : t.backupImported} ${t.backupCounts(counts.windows, counts.groups)}`,
      );
      setBackup(null);
      setFilename("");
      setConfirmed(false);
      setMode("merge");
    } catch {
      setError(t.backupImportError);
    } finally {
      setBusy(false);
    }
  };

  return (
    <Box
      component="main"
      sx={{ overflow: "auto", flex: 1, p: { xs: 2, sm: 3 } }}
    >
      <Stack spacing={2} sx={{ maxWidth: 680, mx: "auto" }}>
        <Typography variant="h5" component="h2">
          {t.backupTitle}
        </Typography>
        <Typography color="text.secondary">{t.backupDescription}</Typography>
        <BackupExportButton disabled={busy} />
        <Divider />
        <Typography variant="h6" component="h3">
          {t.backupImport}
        </Typography>
        <input
          ref={inputRef}
          type="file"
          accept=".json,application/json"
          hidden
          onChange={(event) => void chooseFile(event)}
        />
        <Button
          variant="outlined"
          startIcon={<UploadFileIcon />}
          onClick={() => inputRef.current?.click()}
          disabled={busy}
          sx={{ textTransform: "none", alignSelf: "flex-start" }}
        >
          {t.backupChoose}
        </Button>
        {backup && (
          <Stack spacing={1}>
            <Box sx={{ overflowWrap: "anywhere" }}>
              <Typography fontWeight={600}>{filename}</Typography>
              <Typography color="text.secondary">
                {t.backupCounts(backup.windows.length, backup.groups.length)}
              </Typography>
              <Typography color="text.secondary">
                {new Date(backup.exportedAt).toLocaleString()}
              </Typography>
            </Box>
            <RadioGroup
              value={mode}
              onChange={(_, value) => {
                setMode(value === "replace" ? "replace" : "merge");
                setConfirmed(false);
              }}
            >
              <FormControlLabel
                value="merge"
                control={<Radio disabled={busy} />}
                label={t.backupMerge}
              />
              <FormControlLabel
                value="replace"
                control={<Radio disabled={busy} />}
                label={t.backupReplace}
              />
            </RadioGroup>
            {mode === "replace" && (
              <>
                <Alert severity="warning">{t.backupReplaceWarning}</Alert>
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={confirmed}
                      disabled={busy}
                      onChange={(event) => setConfirmed(event.target.checked)}
                    />
                  }
                  label={t.backupConfirm}
                />
              </>
            )}
            <Button
              variant="contained"
              onClick={() => void apply()}
              disabled={busy || (mode === "replace" && !confirmed)}
              sx={{ textTransform: "none", alignSelf: "flex-start" }}
            >
              {t.backupApply}
            </Button>
          </Stack>
        )}
        {error && <Alert severity="error">{error}</Alert>}
        {result && <Alert severity="success">{result}</Alert>}
      </Stack>
    </Box>
  );
};
export default BackupPage;
