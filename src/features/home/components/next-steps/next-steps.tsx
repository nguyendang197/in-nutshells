import { Card, Flex, Tag } from "antd";
import Text from "antd/es/typography/Text";

const NextSteps = () => {
  return (
    <>
      <Card title="You now have the truth from the bottom level">
        <Flex vertical style={{ gap: "10px" }}>
          <div>
            <Tag color="blue">
              You have the root and the seed, which are small and tiny. Now, you
              can plant a tree where the soil is healthy. Go everywhere you
              want. Find the soil. Plant it.
            </Tag>
          </div>
          <Text>
            You can now apply this way of thinking into any aspect of your life.
          </Text>
          <Text>I wish you all the best on your path.</Text>
        </Flex>
      </Card>
    </>
  );
};

export { NextSteps };
