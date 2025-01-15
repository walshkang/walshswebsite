const Media = () => {
  return (
    <div className="prose max-w-none">
      <h1 className="text-4xl font-medium text-text mb-8">what I'm reading / watching / listening to</h1>
      <p className="text-xl text-text/80">reads</p>
      <ul className="list-disc pl-5 text-large text-text/80">
        <li>
          <a className="no-underline text-text/80">swann's way</a>
        </li>
        <li>
          <a href="https://harpers.org/archive/2024/12/the-painted-protest-dean-kissick-contemporary-art/" className="no-underline text-text/80">harpers piece about art and identity</a>
        </li>
      </ul>
      <p className="text-xl text-text/80">listens</p>
      <ul className="list-disc pl-5 text-large text-text/80">
        <li>
          <a className="no-underline text-text/80">paulinho nogueira, brazilian guitarist</a>
        </li>
      </ul>
    </div>
  );
};

export default Media;