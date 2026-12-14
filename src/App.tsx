import { BrowserRouter, Navigate, Route, Routes } from "react-router";
import "./App.scss";
import { Navbar } from "./common/components/navbar/navbar";
import { Home } from "./features/home/components/home";
import { Learning } from "./features/learning/components/learning";
import { EmotionalPeace } from "./features/emotional-peace/components/emotional-peace";
import { FullstackApplication } from "./features/fullstack-application/components/fullstack-application";
import { NotFound } from "./features/not-found/components/not-found";
import Layout, { Content, Footer, Header } from "antd/es/layout/layout";
import { FormingRelationship } from "./features/forming-relationship/components/forming-relationship";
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
              <Route index element={<Navigate to="learning" />} />
              <Route path="learning" element={<Learning />} />
              <Route
                path="forming-relationship"
                element={<FormingRelationship />}
              />
              <Route path="teamwork" element={<Teamwork />} />
              <Route path="emotional-peace" element={<EmotionalPeace />} />
              <Route
                path="fullstack-application"
                element={<FullstackApplication />}
              />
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
