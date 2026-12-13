import { Button, Flex, Form } from "antd";
import Text from "antd/es/typography/Text";
import TextArea from "antd/es/input/TextArea";

const Suggestion = () => {
  return (
    <>
      <div className="container --suggestion">
        <Flex vertical gap="medium">
          <Text>Please write to me so that we can together add them here:</Text>
          <Form style={{ display: "flex", flexDirection: "column" }}>
            <Form.Item>
              <TextArea rows={15} />
            </Form.Item>
            <Button type="primary">Submit</Button>
          </Form>
        </Flex>
      </div>
    </>
  );
};

export { Suggestion };
