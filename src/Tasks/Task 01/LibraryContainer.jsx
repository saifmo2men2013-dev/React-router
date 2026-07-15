const LibraryContainer = ({ title, children }) => {
  return (
    <div className="LibraryContainer">
      <h2>{title}</h2>
      <div className="children">
        {children}
      </div>
    </div>
  );
};

export default LibraryContainer;