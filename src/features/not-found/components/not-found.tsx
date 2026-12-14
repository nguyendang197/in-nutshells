import { Button, Result } from "antd";
import { useNavigate } from "react-router";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <>
      <Result
        status="404"
        title="404"
        subTitle="This page does not exist. My sincere apology."
        extra={
          <Button type="primary" onClick={() => navigate("/")}>
            Home
          </Button>
        }
      />
    </>
  );
};

export { NotFound };
