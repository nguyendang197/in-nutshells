import { Button, Carousel, Col, Drawer, Flex, Row } from "antd";
import {
  FileSearchOutlined,
  GithubFilled,
  HeartFilled,
  LinkedinFilled,
} from "@ant-design/icons";
import { useState, type CSSProperties } from "react";
import Text from "antd/es/typography/Text";

const carouselStyle: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  height: "320px",
  lineHeight: "160px",
  background: "#0958d9",
};

const carouselTextStyle: CSSProperties = {
  fontFamily: "Baltime",
  fontSize: "2em",
  color: "#fff",
};

const Navbar = () => {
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
          <Button type="primary" icon={<HeartFilled />} onClick={showAbout}>
            About me
          </Button>
        </Col>
      </Row>

      <Drawer
        title="About me"
        size={960}
        open={isAboutOpen}
        onClose={hideAbout}
      >
        <Flex vertical style={{ gap: "10px" }}>
          <Flex style={{ gap: "10px" }}>
            <Button icon={<FileSearchOutlined />} href="" target="_blank">
              My profile
            </Button>
            <Button
              icon={<GithubFilled />}
              href="https://github.com/nguyendang197"
              target="_blank"
            >
              GitHub
            </Button>
            <Button
              icon={<LinkedinFilled />}
              href="https://www.linkedin.com/in/nguyendang197/"
              target="_blank"
            >
              LinkedIn
            </Button>
          </Flex>

          <Carousel arrows infinite={false}>
            <div>
              <div style={carouselStyle}>
                <Text style={carouselTextStyle}>
                  Thank you for using the application.
                </Text>
                <Text style={carouselTextStyle}>
                  I hope it helps you in various aspects of yours.
                </Text>
              </div>
            </div>
            <div>
              <div style={carouselStyle}>
                <Text style={carouselTextStyle}>
                  I hope you know something about me from this application.
                </Text>
                <Text style={carouselTextStyle}>
                  Please feel free to check out my profile if you want to know
                  more.
                </Text>
              </div>
            </div>
            <div>
              <div style={carouselStyle}>
                <Text style={carouselTextStyle}>
                  Would you like to continue this chain of human connection?
                </Text>
                <Text style={carouselTextStyle}>
                  Let us connect if you would.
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
