import { Button, Flex, Form } from "antd";
import Text from "antd/es/typography/Text";
import TextArea from "antd/es/input/TextArea";
import Input from "antd/es/input/Input";

const Suggestion = () => {
  return (
    <>
      <div className="container --suggestion">
        <Flex vertical gap="medium">
          <Text>
            From your profession or living, all is OK. Please write to me so
            that we can together add them here or simply contact me. Thank you
            so much!
          </Text>
          <Form style={{ display: "flex", flexDirection: "column" }}>
            <Form.Item>
              <Input placeholder="Subject" />
            </Form.Item>
            <Form.Item>
              <TextArea placeholder="Description" rows={15} />
            </Form.Item>
            <Button type="primary">Submit</Button>
          </Form>
        </Flex>
      </div>
    </>
  );
};

export { Suggestion };
