import { Button, Card, Flex, Modal, Space, Tag } from "antd";
import { Suggestion } from "../../../../common/components/suggestion/suggestion";
import { useState } from "react";
import { Mission } from "../../../../common/components/mission/mission";

const Principles = () => {
  const principles: string[] = [
    "Asking questions to form the entire picture",
    "Finding the truths in the answers",
    "If no truth is found, you go back to the beginning",
    "The cycle repeats until you FEEL at peace and have nothing else to ask",
    "Connecting the truths logically while keeping them short",
  ];

  // Mission's properties
  const [isMissionOpen, setIsMissionOpen] = useState<boolean>(false);
  const showMission = () => {
    setIsMissionOpen(true);
  };
  const hideMission = () => {
    setIsMissionOpen(false);
  };

  // Suggestion's properties
  const [isSuggestionOpen, setIsSuggestionlOpen] = useState<boolean>(false);
  const showSuggestion = () => {
    setIsSuggestionlOpen(true);
  };
  const hideSuggestion = () => {
    setIsSuggestionlOpen(false);
  };

  return (
    <>
      <Space vertical size={16}>
        <Card
          title="Principles"
          extra={
            <div
              className="actions"
              style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <Button type="primary" danger onClick={showMission}>
                Why this app?
              </Button>
              <Button type="primary" onClick={showSuggestion}>
                Having your own "in a nutshell"?
              </Button>
            </div>
          }
        >
          <Flex gap="medium">
            {principles.map((principle: string, index: number) => {
              return (
                <Tag key={index} color="blue">
                  {principle}
                </Tag>
              );
            })}
          </Flex>
        </Card>
      </Space>

      {/* Mission modal */}
      <Modal
        title={"Why this app?"}
        closable={{ "aria-label": "Close button" }}
        centered
        width="40vw"
        mask={{ closable: false }}
        open={isMissionOpen}
        onCancel={hideMission}
        footer={[
          <Button type="primary" onClick={hideMission}>
            Close
          </Button>,
        ]}
      >
        <Mission />
      </Modal>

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

export { Principles };
