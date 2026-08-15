import { useState } from "react";
import {
  Heart,
  Camera,
  Sparkles,
  ArrowRight,
  Check,
  Gift,
  Music,
  Volume2,
  VolumeX,
  Star,
} from "lucide-react";
import { Analytics } from "@vercel/analytics/react";
import "./App.css";

const friendName = "KUMKUM";
const yourName = "OM";

const memories = [
  {
    image: "/photos/memory1.jpg",
    title: "That one day ❤️",
    text: "One of those random days that somehow became a memory I'll never forget.",
  },
  {
    image: "/photos/memory2.jpg",
    title: "Absolute chaos 😂",
    text: "We had absolutely no idea what we were doing. And honestly, that's what made it fun.",
  },
  {
    image: "/photos/memory3.jpg",
    title: "The good times ✨",
    text: "Some memories don't need a special occasion. They just need the right person.",
  },
];

const quiz = [
  {
    question: "What is the reason we became best friends?",
    answers: [
      "Similar personalities 😭",
      "Same sense of humor 💀",
      "Honestly, neither of us knows 💀💀",
    ],
  },
  {
    question: "Who usually starts the random conversations?",
    answers: [
      "You 😂",
      "Me 😭",
      "Neither of us 💀",
    ],
  },
  {
    question: "Who would survive longer without talking to the other?",
    answers: [
      "Definitely you 😭",
      "Definitely me 😂",
      "Neither 😭",
    ],
  },
];

function App() {
  const [screen, setScreen] = useState(0);
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [contract, setContract] = useState(false);
  const [music, setMusic] = useState(false);

  const next = () => {
    setScreen((prev) => prev + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const answerQuiz = (index) => {
    if (index === quiz[quizIndex].correct) {
      setQuizScore((score) => score + 1);
    }

    if (quizIndex < quiz.length - 1) {
      setQuizIndex((i) => i + 1);
    } else {
      next();
    }
  };

  return (
    <main className="app">

      {/* MUSIC BUTTON */}
      <button
        className="music-button"
        onClick={() => setMusic(!music)}
        aria-label="Toggle music"
      >
        {music ? <Volume2 size={20} /> : <VolumeX size={20} />}
      </button>

      {/* SCREEN 0 */}
      {screen === 0 && (
        <section className="hero screen">
          <div className="floating floating1">❤️</div>
          <div className="floating floating2">✨</div>
          <div className="floating floating3">🫂</div>

          <div className="hero-content">
            <div className="small-label">
              A little something for you
            </div>

            <h1>
              Hey,
              <br />
              <span>{friendName}</span>
            </h1>

            <p>
              I made something for you.
              <br />
              So don't skip anything. 😌
            </p>

            <button className="primary-button" onClick={next}>
              Open your surprise
              <ArrowRight size={20} />
            </button>

            <div className="tiny-note">
              Made with ❤️ by {yourName}
            </div>
          </div>
        </section>
      )}

      {/* SCREEN 1 */}
      {screen === 1 && (
        <section className="screen story-screen">
          <div className="section-icon">
            <Heart size={32} fill="currentColor" />
          </div>

          <p className="eyebrow">OUR STORY</p>

          <h2>
            Some people become
            <br />
            <span>home.</span>
          </h2>

          <p className="large-text">
            Somewhere between the random conversations,
            stupid jokes, arguments, laughter and all those
            completely unnecessary moments...
          </p>

          <div className="quote-card">
            <Sparkles size={25} />
            <p>
              "Life is a lot more fun when you're
              around the right person."
            </p>
          </div>

          <button className="primary-button" onClick={next}>
            Continue
            <ArrowRight size={20} />
          </button>
        </section>
      )}

      {/* SCREEN 2 */}
      {screen === 2 && (
        <section className="screen memories-screen">
          <p className="eyebrow">THE MEMORY MUSEUM</p>

          <h2>
            A few moments
            <br />
            <span>worth keeping.</span>
          </h2>

          <p className="subtitle">
            I could've added hundreds...
            but then we'd need an entire museum.
          </p>

            <div className="featured-memory">
            <div className="featured-photo">
                <img
                  src="/photos/memory1.jpg"
                  alt="A special memory"
                />

                <div className="photo-number">01</div>
              </div>

              <div className="featured-info">
                <p className="memory-label">ONE SPECIAL MEMORY</p>

                <h3>
                  That one day ❤️
                </h3>

                <p>
                  One of those random days that somehow became
                  a memory I'll never forget.
                </p>
              </div>
            </div>

          <button className="primary-button" onClick={next}>
            There's more
            <ArrowRight size={20} />
          </button>
        </section>
      )}

      {/* SCREEN 3 */}
      {screen === 3 && (
        <section className="screen quiz-screen">
          <div className="section-icon">
            <Star size={32} fill="currentColor" />
          </div>

          <p className="eyebrow">
            IMPORTANT TEST
          </p>

          <h2>
            How well do you
            <br />
            <span>know us?</span>
          </h2>

          <div className="quiz-card">
            <div className="quiz-count">
              Question {quizIndex + 1} / {quiz.length}
            </div>

            <h3>{quiz[quizIndex].question}</h3>

            <div className="answers">
              {quiz[quizIndex].answers.map((answer, index) => (
                <button
                  key={answer}
                  onClick={() => answerQuiz(index)}
                  className="answer-button"
                >
                  {answer}
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* SCREEN 4 */}
      {screen === 4 && (
        <section className="screen contract-screen">
          <div className="section-icon">
            <Gift size={32} />
          </div>

          <p className="eyebrow">
            OFFICIAL DOCUMENT
          </p>

          <h2>
            The Best Friend
            <br />
            <span>Contract 🤝</span>
          </h2>

          <div className="contract-card">
            <p className="contract-intro">
              By continuing, you agree to the following:
            </p>

            <label>
              <span>✓</span>
              Put up with my nonsense.
            </label>

            <label>
              <span>✓</span>
              Laugh at my terrible jokes.
            </label>

            <label>
              <span>✓</span>
              Listen to my random stories.
            </label>

            <label>
              <span>✓</span>
              Support me when things get difficult.
            </label>

            <label>
              <span>✓</span>
              Never forget our friendship.
            </label>

            <button
              className={`contract-button ${
                contract ? "accepted" : ""
              }`}
              onClick={() => setContract(true)}
            >
              {contract ? (
                <>
                  <Check size={20} />
                  Contract Accepted ❤️
                </>
              ) : (
                "I Agree 🤝"
              )}
            </button>
          </div>

          {contract && (
            <button className="primary-button" onClick={next}>
              One last thing...
              <ArrowRight size={20} />
            </button>
          )}
        </section>
      )}

      {/* SCREEN 5 */}
      {screen === 5 && (
        <section className="screen letter-screen">
          <div className="envelope">
            <Heart size={50} fill="currentColor" />
          </div>

          <p className="eyebrow">
            A LETTER FOR YOU
          </p>

          <h2>
            Dear <span>{friendName}</span>,
          </h2>

          <div className="letter">
            <p>
              I don't say this enough, but I'm genuinely
              grateful that you're in my life.
            </p>

            <p>
              We've had our stupid moments, our arguments,
              our laughs, our random conversations and
              probably way too many inside jokes.
            </p>

            <p>
              But when I look back at everything, one thing
              is always clear:
            </p>

            <p className="highlight">
              I'm really lucky to call you my best friend.
            </p>

            <p>
              I hope no matter how much life changes,
              where we go, or how busy things become,
              we never completely lose this friendship.
            </p>

            <p>
              So here's to all the memories we've already
              made...
              <br />
              and all the ones we haven't made yet. ❤️
            </p>

            <p className="signature">
              Always your friend,
              <br />
              <strong>{yourName}</strong>
              <br />
              To my best friend, 
              <br />
              <strong>{friendName}</strong>
            </p>
          </div>

          <button className="primary-button" onClick={next}>
            Finish the surprise
            <Sparkles size={20} />
          </button>
        </section>
      )}

      {/* SCREEN 6 */}
      {screen === 6 && (
        <section className="screen ending-screen">
          <div className="confetti">
            🎉 ✨ ❤️ 🎈 🫂 ✨ 🎉
          </div>

          <div className="big-heart">
            ❤️
          </div>

          <p className="eyebrow">
            THAT'S IT
          </p>

          <h2>
            Friends.
            <br />
            <span>Always.</span>
          </h2>

          <h5>  
            Maybe best friends.
          </h5>

          <p className="ending-text">
            Thank you for being you.
          </p>

          <div className="final-note">
            Made especially for {friendName}
            <br />
            with way too much ❤️
          </div>

          <button
            className="restart-button"
            onClick={() => {
              setScreen(0);
              setQuizIndex(0);
              setQuizScore(0);
              setContract(false);
            }}
          >
            Experience it again ↻
          </button>
        </section>
      )}

      {/* PROGRESS */}
      {screen > 0 && screen < 6 && (
        <div className="progress">
          <div
            className="progress-bar"
            style={{
              width: `${(screen / 6) * 100}%`,
            }}
          />
        </div>
      )}

      <Analytics />
    </main>
  );
}

export default App;