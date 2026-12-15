import Title from "antd/es/typography/Title";
import Text from "antd/es/typography/Text";

const RealRelationship = () => {
  return (
    <>
      <div className="container --forming-relationship">
        <Title level={4}>2 questions</Title>
        <Text>
          <ol>
            <li>
              Can you tell your uncomfortable personal struggles to or cry in
              front of them without being judged or criticised?
            </li>
            <li>Do they call you out when you engage in bad habits?</li>
          </ol>
        </Text>
        <Title level={4}>Answers</Title>
        <Text>
          <ul>
            <li>
              If the answers to both is no, then that is not a real
              relationship.
            </li>
            <li>
              All good things help you remove obstacles so that you can keep
              going with ease.
            </li>
          </ul>
        </Text>
      </div>
    </>
  );
};

export { RealRelationship };
