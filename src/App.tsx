import { BrowserRouter, Navigate, Route, Routes } from "react-router";
import "./App.scss";
import Layout, { Content, Footer, Header } from "antd/es/layout/layout";
import { Navbar } from "./common/components/navbar/navbar";
import { Home } from "./features/home/components/home";
import { SocialImpact } from "./features/social-impact/components/social-impact";
import { Learning } from "./features/learning/components/learning";
import { BeingAtPeace } from "./features/being-at-peace/components/being-at-peace";
import { HumanConnection } from "./features/human-connection/components/human-connection";
import { RealRelationship } from "./features/real-relationship/components/real-relationship";
import { Teamwork } from "./features/teamwork/components/teamwork";
import { NotFound } from "./features/not-found/components/not-found";
import { Divider, Row } from "antd";
import favicon from "./assets/icons/favicon.svg";

function App() {
  return (
    <Layout>
      <Header
        style={{
          height: "auto",
          lineHeight: "normal",
          padding: "25px 0",
        }}
      >
        <Row>
          <div className="layout-content --head">
            <Navbar />
          </div>
        </Row>
      </Header>
      <Content style={{ padding: "25px 0" }}>
        <Row>
          <div className="layout-content --body">
            <BrowserRouter>
              <Routes>
                <Route path="/" element={<Navigate to="home" />} />
                <Route path="home" element={<Home />}>
                  <Route index element={<Navigate to="social-impact" />} />
                  <Route path="social-impact" element={<SocialImpact />} />
                  <Route path="learning" element={<Learning />} />
                  <Route
                    path="human-connection"
                    element={<HumanConnection />}
                  />
                  <Route path="being-at-peace" element={<BeingAtPeace />} />
                  <Route
                    path="real-relationship"
                    element={<RealRelationship />}
                  />
                  <Route path="teamwork" element={<Teamwork />} />
                </Route>
                <Route path="*" element={<NotFound />} />
              </Routes>
            </BrowserRouter>
          </div>
        </Row>
      </Content>
      <Divider></Divider>
      <Footer style={{ padding: "25px 0" }}>
        <Row>
          <div className="layout-content --footer">
            <img className="icon" src={favicon} />
            <div>© {new Date().getFullYear()} Dang Khoi Nguyen</div>
          </div>
        </Row>
      </Footer>
    </Layout>
  );
}

export default App;
