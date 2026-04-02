import { useState } from "react";
import "./App.css";
import quotes from "./assets/quotes.json";
import { FaQuoteLeft, FaQuoteRight, FaTwitter } from "react-icons/fa";

function getRandomQuote() {
  return quotes[Math.floor(Math.random() * quotes.length)];
}

function getRandomColor() {
  const red = Math.floor(Math.random() * 128);
  const blue = Math.floor(Math.random() * 128);
  const green = Math.floor(Math.random() * 128);
  return `rgb(${red},${green},${blue})`;
}

function App() {
  const [quote, setQuote] = useState(getRandomQuote());
  const [randomColor, setRandomColor] = useState(getRandomColor());

  function changeQuote() {
    setRandomColor(getRandomColor());
    setQuote(getRandomQuote());
  }

  const transition = "all 1s";

  const tweetUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    `"${quote.quote}" — ${quote.author}`
  )}`;

  return (
    <div className="background" style={{ backgroundColor: randomColor, transition }}>
      <div id="quote-box">
        <div className="quote-content">
          <h2 id="text">
            <FaQuoteLeft size={26} style={{ marginRight: "10px", color: randomColor, transition }} />
            {quote.quote}
            <FaQuoteRight size={26} style={{ marginLeft: "10px", color: randomColor, transition }} />
          </h2>
          <h4 id="author">— {quote.author}</h4>
        </div>
        <div className="buttons">
          <a
            id="tweet-quote"
            href={tweetUrl}
            target="_blank"
            rel="noreferrer"
            style={{ backgroundColor: randomColor, transition }}
          >
            <FaTwitter /> Tweet
          </a>
          <button
            id="new-quote"
            onClick={changeQuote}
            style={{ backgroundColor: randomColor, transition }}
          >
            New Quote
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
