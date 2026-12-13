import { BrowserRouter, Navigate, Route, Routes } from "react-router";
import "./App.scss";
import { Navbar } from "./common/components/navbar/navbar";
import { Home } from "./features/home/components/home";
import { Learning } from "./features/learning/components/learning";
import { Suggestion } from "./common/components/suggestion/suggestion";
import { NotFound } from "./features/not-found/components/not-found";

function App() {
  return (
    <>
      <Navbar />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="home" />} />
          <Route path="home" element={<Home />}>
            <Route index element={<Navigate to="learning" />} />
            <Route path="learning" element={<Learning />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
      <Suggestion />
    </>
  );
}

export default App;
