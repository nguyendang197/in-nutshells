import { Outlet, useLocation, useNavigate } from "react-router";
import { Principles } from "./principles/principles";
import { Flex, Segmented } from "antd";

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
  {
    label: "Emotional Peace",
    value: "/home/emotional-peace",
  },
  {
    label: "Fullstack Application",
    value: "/home/fullstack-application",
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
            <Segmented<string>
              size="large"
              options={options}
              defaultValue={location.pathname}
              onChange={(value: string) => navigateTo(value)}
            />
            <Outlet />
          </Flex>
        </div>
      </div>
    </>
  );
};

export { Home };
