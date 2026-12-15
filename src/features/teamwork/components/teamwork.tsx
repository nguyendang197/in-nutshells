import Title from "antd/es/typography/Title";
import Text from "antd/es/typography/Text";

const Teamwork = () => {
  return (
    <>
      <div className="container --teamwork">
        <Title level={4}>What makes a good team?</Title>
        <div>Where differences can coexist:</div>
        <Text>
          <ul>
            <li>
              Strength variety without the hindrance of cultural fitness is the
              key.
            </li>
          </ul>
        </Text>
        <div>Where emotional vulnerability thrives:</div>
        <Text>
          <ul>
            <li>
              Can an employee vent and cry in front of a team leader with ease?
            </li>
          </ul>
        </Text>
        <div>The weakest link in a human system is humans themselves:</div>
        <Text>
          <ul>
            <li>
              Different kinds of strength are flexibility in different setbacks.
            </li>
            <li>Someone with trapped emotions cannot live and work well.</li>
          </ul>
        </Text>
      </div>
    </>
  );
};

export { Teamwork };
