import { Card, Flex, Tag } from "antd";
import Text from "antd/es/typography/Text";

const NextSteps = () => {
  return (
    <>
      <Card title="You now have the truth from the bottom level">
        <Flex vertical style={{ gap: "10px" }}>
          <Text>
            You have the root and the seed, which are small and tiny. Now, you
            can plant a tree where the soil is healthy. Go everywhere you want.
            Find the soil. Plant it.
          </Text>
          <Text>
            My apology for the romanticising. In fact, ask questions that come
            up from reading my "in nutshells" to your own self. Keep going from
            there upwards. Repeat the cycle until you FEEL at peace.
          </Text>
          <div>
            <Tag color={"blue"}>
              "Do I feel at peace with this truth or do I need to ask more
              questions?"
            </Tag>
          </div>
          <Text>I wish you all the best on your path.</Text>
        </Flex>
      </Card>
    </>
  );
};

export { NextSteps };
