import { Button, Col, Row } from "antd";

const Navbar = () => {
  return (
    <>
      <Row>
        <Col span={8}></Col>
        <Col span={8}>
          <img src="" />
        </Col>
        <Col span={8} style={{display: "flex", alignItems: "center", justifyContent: "end"}}>
          <Button type="primary">About Me</Button>
        </Col>
      </Row>
    </>
  );
};

export { Navbar };
