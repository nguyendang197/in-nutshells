import Title from "antd/es/typography/Title";
import Text from "antd/es/typography/Text";

const Learning = () => {
  return (
    <>
      <div className="container --learning">
        <Title level={4}>Variety</Title>
        <Text>
          <ol>
            <li>Never rely on a single source for learning something.</li>
            <li>An individual always lacks something.</li>
            <li>Someone else may have what they don't have.</li>
            <li>Learn by wandering and gathering, not by stable farming.</li>
            <li>Use Google to search for what you don't know about a topic.</li>
            <li>Bookmark all useful articles and group them in a folder.</li>
          </ol>
        </Text>
        <Title level={4}>Copy</Title>
        <Text>
          <ul>
            <li>It's OK to copy other people if you don't know something.</li>
            <li>Give credits where it's due if necessary.</li>
          </ul>
        </Text>
      </div>
    </>
  );
};

export { Learning };
