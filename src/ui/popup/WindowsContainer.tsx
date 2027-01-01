import { useContext, useEffect, useState } from "react";
import DragAndDropContext from "../components/DragAndDropContext";
import TabList from "../components/TabList";
import { WindowsContext } from "../contexts/WindowsContext";
import WindowTabs from "./WindowTabs";

type WindowsContainerProps = {
  autoRevealActive: boolean;
  ready: boolean;
};

const WindowsContainer = ({ autoRevealActive, ready }: WindowsContainerProps) => {
  const { windows } = useContext(WindowsContext);
  const [selectedWindowIndex, setSelectedWindowIndex] = useState(0);

  useEffect(() => {
    if (selectedWindowIndex >= windows.length) {
      setSelectedWindowIndex(0);
    }
  }, [windows.length, selectedWindowIndex]);

  return (
    <DragAndDropContext>
      <WindowTabs
        selectedIndex={selectedWindowIndex}
        onSelectIndex={setSelectedWindowIndex}
      />
      {ready && (windows.length > 0 || !autoRevealActive) && (
        <TabList
          selectedWindowIndex={selectedWindowIndex}
          autoRevealActive={autoRevealActive}
        />
      )}
    </DragAndDropContext>
  );
};

export default WindowsContainer;
