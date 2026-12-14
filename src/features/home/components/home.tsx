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
    label: "Learning",
    value: "/home",
  },
  {
    label: "Forming a Real Relationship",
    value: "/home/forming-relationship",
  },
  {
    label: "Teamwork",
    value: "/home/teamwork",
  },
  // {
  //   label: "Emotional Vulnerability",
  //   value: "/home/emotional-vulnerability",
  // },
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
