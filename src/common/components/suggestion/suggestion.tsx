import { Button, Flex, Form } from "antd";
import Text from "antd/es/typography/Text";
import TextArea from "antd/es/input/TextArea";

const Suggestion = () => {
  return (
    <>
      <div className="container --suggestion">
        <Flex vertical gap="medium" align="center">
          <Text>
            <div>
              Having your own "in a nutshell" conclusions from your profession?
            </div>
            <div>Please write to me so that we can together add them here:</div>
          </Text>
          <Form
            style={{ display: "flex", flexDirection: "column", width: 500 }}
          >
            <Form.Item>
              <TextArea rows={5} />
            </Form.Item>
            <Button type="primary">Submit</Button>
          </Form>
        </Flex>
      </div>
    </>
  );
};

export { Suggestion };
