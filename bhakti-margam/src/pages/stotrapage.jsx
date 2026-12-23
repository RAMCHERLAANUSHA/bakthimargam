
import { useParams, Link, useSearchParams } from "react-router-dom";
import { useState, useEffect } from "react";
import stotras from "../data/stotras";

function StotraPage() {
  const { id } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialLanguage =
    searchParams.get("type") === "english" ? "english" : "telugu";

  const [language, setLanguage] = useState(initialLanguage);

  useEffect(() => {
    setLanguage(
      searchParams.get("type") === "english" ? "english" : "telugu"
    );
  }, [searchParams]);

  const stotra = stotras.find((item) => item.id === id);

  if (!stotra) {
    return <h2>Page Not Found</h2>;
  }

  const title =
    language === "telugu"
      ? stotra.teluguTitle
      : stotra.englishTitle;

  const content =
    language === "telugu"
      ? stotra.teluguContent
      : stotra.englishContent;

  const changeLanguage = (selectedLanguage) => {
    setLanguage(selectedLanguage);
    setSearchParams({ type: selectedLanguage });
  };

  return (
    <div className="stotra-page">

      <Link to="/" className="back-button">
        ← Back to Home
      </Link>

      <h1>భక్తి మార్గం</h1>

      <div className="language-tabs">
        <button
          className={language === "telugu" ? "tab active" : "tab"}
          onClick={() => changeLanguage("telugu")}
        >
          తెలుగు
        </button>

        <button
          className={language === "english" ? "tab active" : "tab"}
          onClick={() => changeLanguage("english")}
        >
          English
        </button>
      </div>

      <h2 className="stotra-title">{title}</h2>

      <div className="audio-player">
        <audio controls preload="metadata">
          <source src={stotra.audio} type="audio/mpeg" />
          Your browser does not support audio.
        </audio>
      </div>

      <div className="stotra-content">
        <pre>{content}</pre>
      </div>

    </div>
  );
}

export default StotraPage;
