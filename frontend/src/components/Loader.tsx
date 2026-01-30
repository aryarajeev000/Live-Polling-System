import "../styles/loader.css";

const Loader = ({ text }: { text: string }) => {
  return (
    <div className="loader-container">
      <div className="spinner" />
      <p>{text}</p>
    </div>
  );
};

export default Loader;
