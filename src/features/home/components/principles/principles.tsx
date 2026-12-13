import { Card, Flex, Space, Tag } from "antd";

const Principles = () => {
  const principles: string[] = [
    "Completing the full picture firstly",
    "Following the truth from the bottom level upwards",
    "Connecting the dots logically",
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
