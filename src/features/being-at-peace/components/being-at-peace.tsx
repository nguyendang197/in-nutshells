import Title from "antd/es/typography/Title";
import Text from "antd/es/typography/Text";

const BeingAtPeace = () => {
  return (
    <>
      <div className="container --emotional-peace">
        <Title level={4}>
          How can you be at peace? You remove obstacles in your life.
        </Title>
        <Text>
          <ul>
            <li>
              Toxic friendships or relationships that never let you vent or cry.
            </li>
            <li>A bad job.</li>
            <li>A terrible neighbourhood.</li>
            <li>
              Taking on too much responsibility that can be shared with someone
              you trust.
            </li>
          </ul>
        </Text>
        <Title level={4}>
          If you don't remove obstacles, you trap emotions
        </Title>
        <Text>
          <ul>
            <li>You can never run away from your darkness, friend.</li>
            <li>
              Your trapped emotions always find their way out through coping
              habits.
            </li>
          </ul>
        </Text>
      </div>
    </>
  );
};

export { BeingAtPeace };
