import { BrowserRouter, Route, Routes } from "react-router";
import "./App.scss";
import { Navbar } from "./common/components/navbar/navbar";
import { Home } from "./features/home/components/home";
import { Learning } from "./features/learning/components/learning";
import { Suggestion } from "./common/components/suggestion/suggestion";

function App() {
  return (
    <>
      <Navbar />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/home/learning" element={<Learning />} />
        </Routes>
      </BrowserRouter>
      <Suggestion />
    </>
  );
}

export default App;
