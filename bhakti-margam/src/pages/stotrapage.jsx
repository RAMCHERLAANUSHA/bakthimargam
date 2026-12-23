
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

  const isEnglish = language === "english";

  const title = isEnglish
    ? stotra.englishTitle
    : stotra.teluguTitle;

  const content = isEnglish
    ? stotra.englishContent
    : stotra.teluguContent;

  const changeLanguage = (selectedLanguage) => {
    setLanguage(selectedLanguage);
    setSearchParams({ type: selectedLanguage });
  };

  return (
    <div className="stotra-page">

      <Link to="/" className="back-button">
        {isEnglish ? "← Back to Home" : "← హోమ్‌కు తిరిగి వెళ్ళండి"}
      </Link>

      <h1>
        {isEnglish ? "Bhakti Margam" : "భక్తి మార్గం"}
      </h1>

      <div className="language-tabs">
        <button
          className={!isEnglish ? "tab active" : "tab"}
          onClick={() => changeLanguage("telugu")}
        >
          తెలుగు
        </button>

        <button
          className={isEnglish ? "tab active" : "tab"}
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
