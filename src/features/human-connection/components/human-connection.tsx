import Title from "antd/es/typography/Title";
import Text from "antd/es/typography/Text";

const HumanConnection = () => {
  return (
    <>
      <div className="container --social-impact">
        <Title level={4}>What is real human connection?</Title>
        <Text>
          <ul>
            <li>
              Helping with each other's obstacles so both sides can be at peace
              with oneself.
            </li>
          </ul>
        </Text>
        <Title level={4}>
          Someone cries to you because you make them cry, therefore making you
          remember a past memory you think that is long gone
        </Title>
        <Text>
          <ul>
            <li>I'm sure you get the gist and what is after.</li>
            <li>
              Real human connection is a cycle of removing personal obstacles
              from both sides.
            </li>
            <li>
              John: "Anything tough for you recently?"
            </li>
            <li>
              Jill: "What are you struggling with?"
            </li>
          </ul>
        </Text>
      </div>
    </>
  );
};

export { HumanConnection };
