import { BrowserRouter, Navigate, Route, Routes } from "react-router";
import "./App.scss";
import { Navbar } from "./common/components/navbar/navbar";
import { Home } from "./features/home/components/home";
import { SocialImpact } from "./features/social-impact/components/social-impact";
import { Learning } from "./features/learning/components/learning";
import { NotFound } from "./features/not-found/components/not-found";
import Layout, { Content, Footer, Header } from "antd/es/layout/layout";
import { BeingAtPeace } from "./features/being-at-peace/components/being-at-peace";
import { HumanConnection } from "./features/human-connection/components/human-connection";
import { RealRelationship } from "./features/real-relationship/components/real-relationship";
import { Teamwork } from "./features/teamwork/components/teamwork";

function App() {
  return (
    <Layout>
      <Header
        style={{ height: "auto", lineHeight: "normal", padding: "20px 50px" }}
      >
        <Navbar />
      </Header>
      <Content style={{ padding: "30px 50px" }}>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Navigate to="home" />} />
            <Route path="home" element={<Home />}>
              <Route index element={<Navigate to="social-impact" />} />
              <Route path="social-impact" element={<SocialImpact />} />
              <Route path="learning" element={<Learning />} />
              <Route path="human-connection" element={<HumanConnection />} />
              <Route path="being-at-peace" element={<BeingAtPeace />} />
              <Route path="real-relationship" element={<RealRelationship />} />
              <Route path="teamwork" element={<Teamwork />} />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </Content>
      <Footer>© {new Date().getFullYear()} Dang Khoi Nguyen</Footer>
    </Layout>
  );
}

export default App;
