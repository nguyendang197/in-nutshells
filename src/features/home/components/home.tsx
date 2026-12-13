import { Outlet } from "react-router";
import { Principles } from "./principles/principles";
import { Flex, Tabs } from "antd";
import { Learning } from "../../learning/components/learning";
import { EmotionalPeace } from "../../emotional-peace/components/emotional-peace";

const items = [
  {
    key: "1",
    label: "Learning",
    children: <Learning />,
  },
  {
    key: "2",
    label: "Emotional Peace",
    children: <EmotionalPeace />,
  },
];

const Home = () => {
  return (
    <>
      <div className="container --home">
        <div className="content-container">
          <Flex gap="large" vertical>
            <Principles />
            <Tabs defaultActiveKey="1" type="card" size="large" items={items} />
            {/* <Outlet /> */}
          </Flex>
        </div>
      </div>
    </>
  );
};

export { Home };
