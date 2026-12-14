import {
  Collapse,
  Space,
  Steps,
  type CollapseProps,
  type StepsProps,
} from "antd";
import { useState } from "react";

const Principles = () => {
  const [currentPanel, setCurrentPanel] = useState<number>(0);

  const onPanelChange = (value: number) => {
    setCurrentPanel(value);
  };

  const principles: StepsProps = {
    type: "panel",
    current: currentPanel,
    onChange: onPanelChange,
    items: [
      {
        title: "Step 1",
        content: "Experiencing and asking questions to form the entire picture",
      },
      {
        title: "Step 2",
        content: "Finding truths in the answers",
      },
      {
        title: "Step 3",
        content:
          "Going back to the beginning if the answers simply don't make me FEEL at peace",
      },
      {
        title: "Step 4",
        content:
          "The cycle repeats until I FEEL at peace and have nothing else to ask",
      },
      {
        title: "Step 5",
        content: "Connecting the truths logically while keeping them short",
      },
    ],
  };

  const items: CollapseProps["items"] = [
    {
      key: "1",
      label: "Curious about how I made them shorter than a book?",
      children: <Steps {...principles} />,
    },
  ];

  return (
    <>
      <Space vertical size={16}>
        <Collapse
          expandIcon={() => <div></div>}
          items={items}
          defaultActiveKey={["1"]}
        />
      </Space>
    </>
  );
};

export { Principles };
