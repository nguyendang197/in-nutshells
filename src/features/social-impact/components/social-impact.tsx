import { SmileOutlined } from "@ant-design/icons";
import Title from "antd/es/typography/Title";
import Text from "antd/es/typography/Text";

const SocialImpact = () => {
  return (
    <>
      <div className="container --social-impact">
        <Title level={4}>What do people remember best?</Title>
        <Text>
          <ol>
            <li>
              Relatability. Why does certain someone's story touch you deeply?
              Why can you still remember a good emotional story from a favorite
              movie or book?
            </li>
            <li>
              Personal reaction. Can you still remember the best thing someone
              or your family did to you? Why do you still remember some stranger
              that hurt you?
            </li>
            <li>
              Familiarity. Do you remember anyone changing how they treat you
              because they get accustomed to your presence?
            </li>
          </ol>
        </Text>
        <Title level={4}>
          Now you know how to socially make an impact <SmileOutlined />
        </Title>
      </div>
    </>
  );
};

export { SocialImpact };
