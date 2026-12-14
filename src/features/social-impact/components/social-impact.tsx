import { SmileOutlined } from "@ant-design/icons";

const SocialImpact = () => {
  return (
    <>
      <div className="container --social-impact">
        <h2>What do people remember best?</h2>
        <ol>
          <li>
            A good story. Why does certain someone's story touch you deeply? Can
            you still remember a good emotional story from a movie or a book?
          </li>
          <li>
            A good experience. Can you still remember your best vacation with
            your family or your best birthday party many years ago?
          </li>
          <li>
            Familiarity. Do you have any memory of someone changing how they
            treat you because they get used to you doing the same thing
            repeatedly to them?
          </li>
          <li>
            Something that works, but it is small, relatable and can be shared.
          </li>
        </ol>
        <h2>
          Now you know how to socially make an impact <SmileOutlined />
        </h2>
      </div>
    </>
  );
};

export { SocialImpact };
