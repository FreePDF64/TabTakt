import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import { forwardRef, useState } from "react";
import { createManualStoredTab } from "../../../model/ManualStoredTab";
import t from "../../../i18n/Translations";
import TabFavicon from "../../components/TabFavicon";

type AddTabFormProps = {
  onComplete: (data: {
    url: string;
    title: string;
    favIconUrl: string | null;
  }) => void;
  onCancel: () => void;
};

const AddTabForm = forwardRef<HTMLDivElement, AddTabFormProps>((props, ref) => {
  const { onComplete, onCancel } = props;

  const [url, setUrl] = useState("");
  const [title, setTitle] = useState<string | null>(null);
  const tab = createManualStoredTab(url, title);

  const onClickAddButton = () => {
    if (tab) onComplete(tab);
  };

  return (
    <Stack
      ref={ref}
      sx={{ p: 0.5 }}
      spacing={0.5}
      direction="row"
      alignItems="center"
    >
      <Stack sx={{ flexGrow: 1 }} spacing={0.5}>
        <TextField
          variant="outlined"
          size="small"
          value={title ?? tab?.title ?? ""}
          placeholder={t.newTabTitleFormPlaceholderToStored}
          slotProps={{
            input: {
              startAdornment: (
                <TabFavicon
                  url={null}
                  size={16}
                  style={{ marginRight: "12px" }}
                />
              ),
            },
          }}
          onChange={(event) => setTitle(event.target.value)}
        />
        <TextField
          placeholder={t.url}
          variant="outlined"
          size="small"
          autoFocus
          value={url}
          onChange={(event) => setUrl(event.target.value)}
        />
      </Stack>

      <Stack spacing={0.5}>
        <Button
          sx={{ textTransform: "none" }}
          variant="outlined"
          size="small"
          onClick={onCancel}
        >
          {t.cancel}
        </Button>
        <Button
          sx={{ textTransform: "none" }}
          variant="contained"
          size="small"
          onClick={onClickAddButton}
          disabled={!tab}
        >
          {t.add}
        </Button>
      </Stack>
    </Stack>
  );
});

export default AddTabForm;
