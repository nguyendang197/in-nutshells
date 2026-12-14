import { Button, Card, Flex, Modal, Space, Tag } from "antd";
import { Suggestion } from "../../../../common/components/suggestion/suggestion";
import { useState } from "react";

const Principles = () => {
  const principles: string[] = [
    "Asking questions to form the entire picture",
    "Finding the truths in the answers",
    "If no truth is found, you go back to the beginning",
    "The cycle repeats until you FEEL at peace and have nothing else to ask",
    "Connecting the truths logically while keeping them short",
  ];

  const [isEmailModalOpen, setIsEmailModalOpen] = useState<boolean>(false);

  const showEmailModal = () => {
    setIsEmailModalOpen(true);
  };

  const hideEmailModal = () => {
    setIsEmailModalOpen(false);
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
              <Button type="primary" danger>
                Why This App?
              </Button>
              <Button type="primary" onClick={showEmailModal}>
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

      <Modal
        title={'Having your own "in a nutshell"?'}
        closable={{ "aria-label": "Close button" }}
        mask={{ closable: false }}
        open={isEmailModalOpen}
        onCancel={hideEmailModal}
        footer={null}
      >
        <Suggestion />
      </Modal>
    </>
  );
};

export { Principles };
