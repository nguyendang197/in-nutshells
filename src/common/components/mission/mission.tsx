import { Divider, Flex } from "antd";
import Text from "antd/es/typography/Text";

const Mission = () => {
  return (
    <>
      <Flex vertical gap="medium">
        <Text>
          Small things still matter. This is a small project but its impact is
          big.
        </Text>
        <Divider></Divider>
        <Text>
          This app is a demonstration of how I think during working and living
          so that other people can learn and apply to their own life.
        </Text>
        <Text>
          There is nothing grand and big in it. Small things can still have an
          impact if one makes it a strong foundation to start something.
        </Text>
        <Divider></Divider>
        <Text>
          This way of thinking all started during my journey of learning to
          trade Forex since 2025.
        </Text>
        <Text>During the endeavour, what surprised me were:</Text>
        <Text>
          <ul>
            <li>
              Fragmented knowledge spread across many online Internet sources.
            </li>
            <li>
              People spreading false knowledge that wasn't the reality of
              professional trading.
            </li>
            <li>
              People who didn't know the full picture of trading but still
              posted so many hard-to-understand things.
            </li>
          </ul>
        </Text>
        <Divider></Divider>
        <Text>
          By changing the way I understand things, I was able to summarise
          complicated trading concepts into logical graphs with key simpler
          ideas.
        </Text>
      </Flex>
    </>
  );
};

export { Mission };
