import CheckIcon from "@mui/icons-material/Check";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import ButtonBase from "@mui/material/ButtonBase";
import Divider from "@mui/material/Divider";
import FormControlLabel from "@mui/material/FormControlLabel";
import Stack from "@mui/material/Stack";
import Switch from "@mui/material/Switch";
import { useTheme } from "@mui/material/styles";
import TextField from "@mui/material/TextField";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import { useContext, useEffect, useState } from "react";
import t from "../../../i18n/Translations";
import {
  defaultThemeColor,
  isCustomColor,
  normalizeCustomColor,
  type ThemeColor,
  themeColors,
} from "../../../model/Theme";
import {
  updateThemeColor,
  updateToolbarColor,
} from "../../../platform/repository/ThemeRepository";
import PaperWithHeader from "../../components/PaperWithHeader";
import { ThemeColorContext } from "../../contexts/ThemeColorContext";
import {
  foregroundOnColor,
  themeColorPaletteBy,
  toolbarColorValue,
} from "../../resources/themeColorPalette";

type ColorPickerProps = {
  value: ThemeColor;
  label: string;
  toolbar?: boolean;
  onSelect: (color: ThemeColor) => void;
};

const ColorPicker = ({
  value,
  label,
  toolbar = false,
  onSelect,
}: ColorPickerProps) => {
  const theme = useTheme();
  const mode = theme.palette.mode;
  const swatch = (color: ThemeColor) =>
    toolbar
      ? toolbarColorValue(color, mode)
      : themeColorPaletteBy(color, mode).main;
  const selectedHex = isCustomColor(value) ? value : swatch(value);
  const [hex, setHex] = useState(selectedHex);
  useEffect(() => setHex(selectedHex), [selectedHex]);
  const custom = normalizeCustomColor(hex);
  const applyCustom = () => {
    if (custom) onSelect(custom);
  };

  return (
    <Stack spacing={1}>
      <Box
        role="group"
        aria-label={label}
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(26px, 1fr))",
          gap: 0.25,
        }}
      >
        {themeColors.map((color) => {
          const background = swatch(color);
          const selected = value === color;
          const name = t.themeColorName(color);
          return (
            <Tooltip
              key={color}
              title={`${name} (${background})`}
              enterDelay={350}
            >
              <ButtonBase
                type="button"
                aria-label={`${label}: ${name}`}
                aria-pressed={selected}
                onClick={() => onSelect(color)}
                sx={{
                  width: 26,
                  height: 26,
                  justifySelf: "center",
                  borderRadius: "50%",
                  border: "2px solid",
                  borderColor: selected ? "text.primary" : "transparent",
                  "&.Mui-focusVisible": {
                    outline: "2px solid",
                    outlineColor: "primary.main",
                    outlineOffset: 1,
                  },
                }}
              >
                <Box
                  sx={{
                    width: 19,
                    height: 19,
                    borderRadius: "50%",
                    backgroundColor: background,
                    border: "1px solid",
                    borderColor: "divider",
                    display: "grid",
                    placeItems: "center",
                    color: foregroundOnColor(background),
                  }}
                >
                  {selected && (
                    <CheckIcon sx={{ fontSize: "14px !important" }} />
                  )}
                </Box>
              </ButtonBase>
            </Tooltip>
          );
        })}
      </Box>
      <Stack
        direction="row"
        spacing={1}
        alignItems="center"
        useFlexGap
        flexWrap="wrap"
      >
        <Tooltip title={t.themeColorCustom}>
          <Box
            component="input"
            type="color"
            aria-label={`${label}: ${t.themeColorCustom}`}
            value={custom ?? selectedHex}
            onChange={(event) => setHex(event.target.value)}
            sx={{
              width: 38,
              height: 34,
              p: 0.25,
              border: "1px solid",
              borderColor: "divider",
              borderRadius: 1,
              bgcolor: "background.paper",
              cursor: "pointer",
              flexShrink: 0,
            }}
          />
        </Tooltip>
        <TextField
          size="small"
          label="HEX"
          value={hex}
          error={!custom}
          onChange={(event) => setHex(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              applyCustom();
            }
          }}
          slotProps={{
            htmlInput: {
              maxLength: 7,
              "aria-label": `${label}: HEX`,
              spellCheck: false,
            },
          }}
          sx={{ flex: "1 1 98px", minWidth: 90 }}
        />
        <Button
          size="small"
          variant="outlined"
          disabled={!custom || custom === value}
          onClick={applyCustom}
        >
          {t.themeColorApply}
        </Button>
      </Stack>
      {!custom && (
        <Typography variant="caption" color="error">
          {t.themeColorInvalidHex}
        </Typography>
      )}
    </Stack>
  );
};

const ThemeColorSetting = () => {
  const { themeColor, toolbarColor } = useContext(ThemeColorContext);
  const [saveError, setSaveError] = useState(false);
  const save = (work: Promise<void>) => {
    setSaveError(false);
    work.catch(() => setSaveError(true));
  };

  return (
    <PaperWithHeader header={t.themeColorSettingHeader}>
      <Stack spacing={1.5} sx={{ p: 1.5 }}>
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          gap={1}
          flexWrap="wrap"
        >
          <Typography variant="subtitle2">{t.themeColorAccent}</Typography>
          <Button
            size="small"
            sx={{ py: 0 }}
            disabled={themeColor === defaultThemeColor}
            onClick={() => save(updateThemeColor(defaultThemeColor))}
          >
            {t.themeColorReset}
          </Button>
        </Stack>
        <ColorPicker
          value={themeColor}
          label={t.themeColorAccent}
          onSelect={(color) => save(updateThemeColor(color))}
        />
        <Divider />
        <FormControlLabel
          sx={{ m: 0 }}
          control={
            <Switch
              size="small"
              checked={toolbarColor !== null}
              onChange={(_, checked) =>
                save(updateToolbarColor(checked ? themeColor : null))
              }
            />
          }
          label={t.themeColorToolbar}
        />
        {toolbarColor !== null ? (
          <ColorPicker
            value={toolbarColor}
            label={t.themeColorToolbar}
            toolbar
            onSelect={(color) => save(updateToolbarColor(color))}
          />
        ) : (
          <Typography variant="caption" color="text.secondary">
            {t.themeColorToolbarInherited}
          </Typography>
        )}
        {saveError && <Alert severity="error">{t.savedError}</Alert>}
      </Stack>
    </PaperWithHeader>
  );
};

export default ThemeColorSetting;
