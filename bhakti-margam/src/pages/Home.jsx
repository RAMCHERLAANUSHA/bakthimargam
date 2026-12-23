import { useState } from "react";
import { Link } from "react-router-dom";
import stotras from "../data/stotras";

function Home() {
  const [language, setLanguage] = useState("telugu");

  console.log("Selected Language:", language);

  return (
    <div className="home-container">
      <h1>
        {language === "telugu" ? "భక్తి మార్గం" : "Bhakti Margam"}
      </h1>

      <div className="language-tabs">
        <button
          className={language === "telugu" ? "tab active" : "tab"}
          onClick={() => setLanguage("telugu")}
        >
          తెలుగు
        </button>

        <button
          className={language === "english" ? "tab active" : "tab"}
          onClick={() => setLanguage("english")}
        >
          English
        </button>
      </div>

      <p className="subtitle">
        {language === "telugu"
          ? "మీకు కావలసిన స్తోత్రాన్ని ఎంచుకోండి"
          : "Select your devotional prayer"}
      </p>

      <div className="stotra-list">
        {stotras.map((stotra) => (
          <Link
            to={`/${stotra.id}?type=${language}`}
            className="stotra-button"
            key={stotra.id}
          >
            {language === "telugu"
              ? stotra.teluguTitle
              : stotra.englishTitle}
          </Link>
        ))}
      </div>

      <p className="developer-name">
        Developed by Ramcherla Anusha
      </p>
    </div>
  );
}

export default Home;