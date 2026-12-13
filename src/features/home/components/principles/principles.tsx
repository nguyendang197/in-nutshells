import { Card, Flex, Space, Tag } from "antd";

const Principles = () => {
  const principles: string[] = [
    "Asking questions to form the entire picture",
    "Finding the truths in the answers",
    "If no truth is found, you go back to the beginning",
    "The cycle repeats until you FEEL at peace and have nothing else to ask",
    "Connecting the truths logically while keeping them short",
  ];

  return (
    <>
      <Space vertical size={16}>
        <Card title="Principles">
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
    </>
  );
};

export { Principles };
