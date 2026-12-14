import { Button, Col, Row } from "antd";

const Navbar = () => {
  return (
    <>
      <Row>
        <Col span={8}></Col>
        <Col span={8}>
          <div className="title-container">
            <div className="title">~ In Nutshells ~</div>
            <div className="subtitle">
              Helping people know where to look since 2026
            </div>
          </div>
        </Col>
        <Col
          span={8}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "end",
          }}
        >
          <Button type="primary">About me</Button>
        </Col>
      </Row>
    </>
  );
};

export { Navbar };
