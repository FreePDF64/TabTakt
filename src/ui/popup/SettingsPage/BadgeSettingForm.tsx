import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { useEffect, useState } from "react";
import t from "../../../i18n/Translations";
import {
  type BadgeSetting,
  defaultBadgeSetting,
  isBadgeColor,
} from "../../../model/BadgeSetting";
import {
  getBadgeSetting,
  updateBadgeSetting,
} from "../../../platform/repository/BadgeRepository";
import PaperWithHeader from "../../components/PaperWithHeader";

const BadgeSettingForm = () => {
  const [setting, setSetting] = useState<BadgeSetting>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    let mounted = true;
    getBadgeSetting().then(
      (value) => {
        if (mounted) setSetting(value);
      },
      () => {
        if (mounted) setError(true);
      },
    );
    return () => {
      mounted = false;
    };
  }, []);

  const setColor = (field: keyof BadgeSetting, value: string) => {
    setSetting((current) => ({ ...current, [field]: value.toUpperCase() }));
    setSaved(false);
    setError(false);
  };

  const save = async (value: BadgeSetting) => {
    setSaving(true);
    setError(false);
    setSaved(false);
    try {
      await updateBadgeSetting(value);
      setSetting(value);
      setSaved(true);
    } catch {
      setError(true);
    } finally {
      setSaving(false);
    }
  };

  const renderColor = (field: keyof BadgeSetting, label: string) => (
    <Stack direction="row" spacing={1} alignItems="center">
      <Box
        component="input"
        type="color"
        aria-label={label}
        title={label}
        value={
          isBadgeColor(setting[field])
            ? setting[field]
            : defaultBadgeSetting[field]
        }
        disabled={saving}
        onChange={(event) => setColor(field, event.target.value)}
        sx={{
          cursor: "pointer",
          width: 40,
          height: 34,
          p: "2px",
          border: 1,
          borderColor: "divider",
          borderRadius: 1,
          bgcolor: "background.paper",
          flexShrink: 0,
        }}
      />
      <TextField
        fullWidth
        label={label}
        size="small"
        value={setting[field]}
        disabled={saving}
        error={!isBadgeColor(setting[field])}
        onChange={(event) => setColor(field, event.target.value)}
        slotProps={{ htmlInput: { maxLength: 7, spellCheck: false } }}
      />
    </Stack>
  );

  return (
    <PaperWithHeader header={t.badgeHeader}>
      {setting && (
        <Stack spacing={2} sx={{ p: 2 }}>
          {renderColor("backgroundColor", t.badgeBackgroundColor)}
          {renderColor("textColor", t.badgeTextColor)}
          <Stack direction="row" alignItems="center" spacing={1}>
            <Typography variant="body2">{t.badgePreview}</Typography>
            <Box
              sx={{
                bgcolor: isBadgeColor(setting.backgroundColor)
                  ? setting.backgroundColor
                  : defaultBadgeSetting.backgroundColor,
                color: isBadgeColor(setting.textColor)
                  ? setting.textColor
                  : defaultBadgeSetting.textColor,
                px: 0.6,
                borderRadius: "3px",
                fontSize: 11,
                fontWeight: 700,
                lineHeight: "15px",
                minWidth: 18,
                textAlign: "center",
              }}
            >
              42
            </Box>
          </Stack>
          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
            <Button
              size="small"
              variant="contained"
              disabled={
                saving ||
                !isBadgeColor(setting.backgroundColor) ||
                !isBadgeColor(setting.textColor)
              }
              onClick={() => void save(setting)}
            >
              {t.badgeApply}
            </Button>
            <Button
              size="small"
              disabled={saving}
              onClick={() => void save(defaultBadgeSetting)}
            >
              {t.badgeResetColors}
            </Button>
          </Stack>
          {saved && (
            <Typography role="status" variant="caption" color="success.main">
              {t.badgeSaved}
            </Typography>
          )}
        </Stack>
      )}
      {error && (
        <Typography role="alert" color="error" variant="body2" sx={{ p: 2 }}>
          {t.badgeError}
        </Typography>
      )}
    </PaperWithHeader>
  );
};
export default BadgeSettingForm;
