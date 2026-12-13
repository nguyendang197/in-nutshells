import { Outlet } from "react-router";
import { Principles } from "./principles/principles";

const Home = () => {
  return (
    <>
      <div className="container --home">
        <div className="content-container">
          Tab area
        </div>
        <Principles />
        <Outlet />
      </div>
    </>
  );
};

export { Home };
