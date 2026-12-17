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
        content: "Asking questions to get details to get key words",
      },
      {
        title: "Step 2",
        content:
          "Arranging the key words until they are logically connected",
      },
      {
        title: "Step 3",
        content:
          "Going back to the beginning if there is still something to ask",
      },
      {
        title: "Step 4",
        content: "The cycle repeats until having nothing else to ask",
      },
      {
        title: "Step 5",
        content: "The keys words interconnected are the full picture",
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
