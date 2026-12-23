
import { Link } from "react-router-dom";
import stotras from "../data/stotras";

function Home() {
  return (
    <div className="home-container">
      <h1>భక్తి మార్గం</h1>


      <p className="subtitle">Select your devotional prayer</p>

      <div className="stotra-list">
        {stotras.map((stotra) => (
          <Link
            to={`/${stotra.id}`}
            className="stotra-button"
            key={stotra.id}
          >
            {stotra.title}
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
