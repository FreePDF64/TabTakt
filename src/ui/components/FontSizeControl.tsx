import Alert from "@mui/material/Alert";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { useContext } from "react";
import t from "../../i18n/Translations";
import { MAX_FONT_SIZE, MIN_FONT_SIZE } from "../../model/FontSize";
import { FontSizeContext } from "../contexts/FontSizeContext";

const sizes = Array.from(
  { length: MAX_FONT_SIZE - MIN_FONT_SIZE + 1 },
  (_, index) => MIN_FONT_SIZE + index,
);

const FontSizeControl = () => {
  const { setting, defaultSize, setFontSize, saveError } =
    useContext(FontSizeContext);

  return (
    <Stack spacing={1.5}>
      <TextField
        select
        fullWidth
        size="small"
        label={t.fontSize}
        value={setting === null ? "default" : String(setting)}
        slotProps={{ select: { native: true } }}
        onChange={(event) =>
          setFontSize(
            event.target.value === "default"
              ? null
              : Number(event.target.value),
          )
        }
      >
        <option value="default">
          {t.fontSizeDefault} ({defaultSize} px)
        </option>
        {sizes.map((size) => (
          <option key={size} value={String(size)}>
            {size} px
          </option>
        ))}
      </TextField>
      <Typography variant="caption" color="text.secondary">
        {t.fontSizeShortcuts}
      </Typography>
      {saveError && <Alert severity="error">{t.savedError}</Alert>}
    </Stack>
  );
};

export default FontSizeControl;
