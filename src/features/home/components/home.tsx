import { Outlet, useLocation, useNavigate } from "react-router";
import { Card, Flex, Segmented } from "antd";
import { Principles } from "./principles/principles";
import { NextSteps } from "./next-steps/next-steps";

interface SegmentedOption {
  label: string;
  value: string;
}

const options: SegmentedOption[] = [
  {
    label: "Making a Social Impact",
    value: "/home",
  },
  {
    label: "Learning",
    value: "/home/learning",
  },
  {
    label: "Being at Peace",
    value: "/home/being-at-peace",
  },
  {
    label: "Human Connection",
    value: "/home/human-connection",
  },
  {
    label: "Real Relationship",
    value: "/home/real-relationship",
  },
  {
    label: "Teamwork",
    value: "/home/teamwork",
  },
];

const Home = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const navigateTo = (link: string) => {
    navigate(link);
  };

  return (
    <>
      <div className="container --home">
        <div className="content-container">
          <Flex gap="large" vertical>
            <Principles />
            <div className="in-nutshells-container">
              <Segmented<string>
                size="large"
                options={options}
                defaultValue={location.pathname}
                onChange={(value: string) => navigateTo(value)}
              />
              <Card>
                <Outlet />
              </Card>
            </div>
            <NextSteps />
          </Flex>
        </div>
      </div>
    </>
  );
};

export { Home };
