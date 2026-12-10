
import { useParams, Link } from "react-router-dom";
import stotras from "../data/stotras";

function StotraPage() {
  const { id } = useParams();

  const stotra = stotras.find((item) => item.id === id);

  if (!stotra) {
    return <h2>Page Not Found</h2>;
  }

  return (
    <div className="stotra-page">
      <Link to="/" className="back-button">
        ← Back to Home
      </Link>

      <h1>{stotra.title}</h1>

      <div className="audio-player">
        {/* <p>Audio path: {stotra.audio || "Audio path not found"}</p> */}

        <audio controls preload="metadata">
          <source src={stotra.audio} type="audio/mpeg" />
          Your browser does not support audio.
        </audio>
      </div>

      <div className="stotra-content">
        {stotra.content}
      </div>
    </div>
  );
}

export default StotraPage;
