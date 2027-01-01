import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import t from "../../../i18n/Translations";
import FontSizeControl from "../../components/FontSizeControl";
import PaperWithHeader from "../../components/PaperWithHeader";
import BadgeSettingForm from "./BadgeSettingForm";
import ModeSettingForm from "./ModeSettingForm";
import PopupSizeSettingForm from "./PopupSizeSettingForm";
import ThemeColorSettingForm from "./ThemeColorSettingForm";
import ToolbarSettingForm from "./ToolbarSettingForm";

const SettingsPage = () => {
  return (
    <Stack spacing={1}>
      <ModeSettingForm />
      <ThemeColorSettingForm />
      <BadgeSettingForm />
      <PaperWithHeader header={t.fontSize}>
        <Box sx={{ p: 2 }}>
          <FontSizeControl />
        </Box>
      </PaperWithHeader>
      <PopupSizeSettingForm />
      <ToolbarSettingForm />
    </Stack>
  );
};

export default SettingsPage;
