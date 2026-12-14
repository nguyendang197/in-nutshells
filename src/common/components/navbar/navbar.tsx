import {
  Button,
  Carousel,
  Col,
  Drawer,
  Flex,
  Modal,
  Row,
  Tag,
  Tooltip,
} from "antd";
import {
  ArrowRightOutlined,
  BulbOutlined,
  CoffeeOutlined,
  GithubFilled,
  HeartFilled,
  LinkedinFilled,
} from "@ant-design/icons";
import { useState, type CSSProperties } from "react";
import Text from "antd/es/typography/Text";
import { Mission } from "../mission/mission";

const carouselStyle: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  lineHeight: "160px",
  height: "500px",
  background: "#0958d9",
};

const carouselTextStyle: CSSProperties = {
  fontFamily: "Baltime",
  fontSize: "2em",
  color: "#fff",
};

const Navbar = () => {
  // Mission's properties
  const [isMissionOpen, setIsMissionOpen] = useState<boolean>(false);
  const showMission = () => {
    setIsMissionOpen(true);
  };
  const hideMission = () => {
    setIsMissionOpen(false);
  };

  // About's properties
  const [isAboutOpen, setIsAboutOpen] = useState<boolean>(false);
  const showAbout = () => {
    setIsAboutOpen(true);
  };
  const hideAbout = () => {
    setIsAboutOpen(false);
  };

  return (
    <>
      <Row>
        <Col span={8}></Col>
        <Col span={8}>
          <div className="title-container">
            <div className="title">~ In Nutshells ~</div>
            <div className="subtitle">
              <Tag style={{ backgroundColor: "#fff", color: "#001529" }}>
                Helping people know where to look since 2026
              </Tag>
            </div>
          </div>
        </Col>
        <Col
          span={8}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "end",
            gap: "10px",
          }}
        >
          <Button
            type="primary"
            icon={<BulbOutlined />}
            danger
            onClick={showMission}
          >
            Why this app?
          </Button>
          <Button type="primary" icon={<HeartFilled />} onClick={showAbout}>
            About me
          </Button>
        </Col>
      </Row>

      {/* Mission modal */}
      <Modal
        title={"Why this app?"}
        closable={{ "aria-label": "Close button" }}
        centered
        width="40vw"
        mask={{ closable: false }}
        open={isMissionOpen}
        onCancel={hideMission}
        footer={[
          <Button
            type="primary"
            style={{ width: "100%" }}
            onClick={hideMission}
          >
            Close
          </Button>,
        ]}
      >
        <Mission />
      </Modal>

      <Drawer
        title="About me"
        size={960}
        closable={{ placement: "end" }}
        open={isAboutOpen}
        onClose={hideAbout}
      >
        <Flex vertical style={{ gap: "10px" }}>
          <Flex
            style={{ alignItems: "center", justifyContent: "space-between" }}
          >
            <Tooltip
              placement="top"
              title="Don't you think it's strange? I do."
            >
              <Button>
                Web Developer • Foreign Exchange Trader • Independent Researcher
              </Button>
            </Tooltip>
            <Flex style={{ gap: "10px" }}>
              <Tooltip placement="top" title="Have some coffee with me!">
                <Button icon={<CoffeeOutlined />} href="" target="_blank">
                  My profile
                </Button>
              </Tooltip>
              <Tooltip placement="top" title="I know it. You know it, too.">
                <Button
                  icon={<GithubFilled />}
                  href="https://github.com/nguyendang197"
                  target="_blank"
                  style={{ backgroundColor: "#0d1117", color: "#fff" }}
                >
                  GitHub
                </Button>
              </Tooltip>
              <Tooltip placement="top" title="How I got back to socialising.">
                <Button
                  icon={<LinkedinFilled />}
                  href="https://www.linkedin.com/in/nguyendang197/"
                  target="_blank"
                  style={{ backgroundColor: "#0077b5", color: "#fff" }}
                >
                  LinkedIn
                </Button>
              </Tooltip>
            </Flex>
          </Flex>

          <Carousel arrows infinite={false}>
            <div>
              <div style={carouselStyle}>
                <Text style={carouselTextStyle}>
                  Thank you for using the application.
                </Text>
                <Text style={carouselTextStyle}>
                  I hope it helps you in various aspects of your own living.
                  <span style={{ margin: "0 30px" }}></span>
                  <ArrowRightOutlined />
                </Text>
              </div>
            </div>
            <div>
              <div style={carouselStyle}>
                <Text style={carouselTextStyle}>
                  Would you like to continue this chain of human connection?
                </Text>
                <Text style={carouselTextStyle}>
                  Do you need my assistance in something of yours?
                </Text>
              </div>
            </div>
            <div>
              <div style={carouselStyle}>
                <Text style={carouselTextStyle}>
                  Let us connect, but not in any traditional kind of way.
                </Text>
                <Text style={carouselTextStyle}>
                  How about we help with each other's obstacles to mutually be
                  at peace?
                </Text>
              </div>
            </div>
          </Carousel>
        </Flex>
      </Drawer>
    </>
  );
};

export { Navbar };
