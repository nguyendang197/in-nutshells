import { Outlet, useLocation, useNavigate } from "react-router";
import { Button, Card, Flex, Modal, Segmented } from "antd";
import { Principles } from "./principles/principles";
import { NextSteps } from "./next-steps/next-steps";
import { useState } from "react";
import { Suggestion } from "../../../common/components/suggestion/suggestion";
import { SendOutlined } from "@ant-design/icons";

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

  // Suggestion's properties
  const [isSuggestionOpen, setIsSuggestionlOpen] = useState<boolean>(false);
  const showSuggestion = () => {
    setIsSuggestionlOpen(true);
  };
  const hideSuggestion = () => {
    setIsSuggestionlOpen(false);
  };

  const navigateTo = (link: string) => {
    navigate(link);
  };

  return (
    <>
      <div className="container --home">
        <div className="content-container">
          <Flex gap="large" vertical>
            <div className="in-nutshells-container">
              <Card
                className="route-card"
                title={
                  <Segmented<string>
                    size="large"
                    options={options}
                    defaultValue={location.pathname}
                    onChange={(value: string) => navigateTo(value)}
                  />
                }
                // extra={
                //   <Button
                //     type="primary"
                //     icon={<SendOutlined />}
                //     onClick={showSuggestion}
                //   >
                //     Having your own "in a nutshell"?
                //   </Button>
                // }
              >
                <Outlet />
              </Card>
            </div>
            <Principles />
            <NextSteps />
          </Flex>
        </div>
      </div>

      {/* Suggestion modal */}
      <Modal
        title={'Having your own "in a nutshell"?'}
        closable={{ "aria-label": "Close button" }}
        centered
        width="40vw"
        mask={{ closable: false }}
        open={isSuggestionOpen}
        onCancel={hideSuggestion}
        footer={null}
      >
        <Suggestion />
      </Modal>
    </>
  );
};

export { Home };
