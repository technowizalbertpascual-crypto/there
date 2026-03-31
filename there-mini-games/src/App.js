import React, { useState } from 'react';
import './App.css';

const puzzles = {
  easy: [
    { text: 'Bats are flapping ___ wings.', answer: 'their' },
    { text: '___ house is at the corner.', answer: 'Their' },
    { text: '___ not coming with us.', answer: "They're" },
    { text: 'The pumpkin is over ___ near the door.', answer: 'there' },
    { text: '___ broom is in the cupboard.', answer: 'Their' },
    { text: '___  glowing in the dark.', answer: "They're" },
    { text: 'Look ___ and you will find the lantern.', answer: 'there' },
    { text: '___ claws are sharp.', answer: 'Their' },
    { text: '___ excited to start the game.', answer: "They're" },
    { text: 'Can you show me ___ secret path?', answer: 'there' },
  ],
  medium: [
    { text: 'Look over ___ to find the treasure.', answer: 'there' },
    { text: '___ broomstick is shown in the mirror.', answer: 'Their' },
    { text: '___ howling all night long.', answer: "They're" },
    { text: 'Can you see the ghost over ___?', answer: 'there' },
    { text: '___ laughter makes the walls shake.', answer: 'Their' },
    { text: '___ preparing a spooky surprise.', answer: "They're" },
    { text: 'The bats flew into ___ cave.', answer: 'their' },
    { text: '___ waiting for you in the yard.', answer: 'There' },
    { text: '___ going to sing in the night.', answer: "They're" },
    { text: 'Put the broom next to ___ boots.', answer: 'their' },
  ],
  hard: [
    { text: '___ were three pumpkins on the step.', answer: 'There' },
    { text: '___ cabin in the woods was empty.', answer: 'Their' },
    { text: 'I think ___ planning something spooky.', answer: "They're" },
    { text: '___ voice echoes at midnight.', answer: 'Their' },
    { text: '___ is a spider in the attic.', answer: 'There' },
    { text: '___ dancing with the moonlight tonight.', answer: "They're" },
    { text: 'Can you place the witch over ___?', answer: 'there' },
    { text: '___ lanterns are hanging with care.', answer: 'Their' },
    { text: '___ is a new mystery around the corner.', answer: 'There' },
    { text: '___ sneaking through the mist.', answer: "They're" },
  ],
};

const choices = ['there', 'their', "they're", 'There', 'Their', "They're"];

function App() {
  const [stage, setStage] = useState('home');
  const [difficulty, setDifficulty] = useState('easy');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState('');

  const questions = puzzles[difficulty];
  const currentQuestion = questions[currentIndex];

  const startGame = (level) => {
    setDifficulty(level);
    setCurrentIndex(0);
    setScore(0);
    setFeedback('');
    setStage('instructions');
  };

  const beginPlay = () => {
    setStage('game');
    setFeedback('');
  };

  const answerQuestion = (choice) => {
    const correct = choice === currentQuestion.answer;

    if (correct) {
      setScore((prev) => prev + 1);
      setFeedback('✅ Right!');
    } else {
      setFeedback(`❌ Wrong — correct answer is "${currentQuestion.answer}".`);
    }

    const next = currentIndex + 1;
    setTimeout(() => {
      if (next >= questions.length) {
        setStage('final');
      } else {
        setCurrentIndex(next);
        setFeedback('');
      }
    }, 700);
  };

  const restart = () => {
    setStage('home');
    setDifficulty('easy');
    setCurrentIndex(0);
    setScore(0);
    setFeedback('');
  };

  return (
    <div className="game-shell">
      <h1>👻 There / Their / They're</h1>

      {stage === 'home' && (
        <>
          <div className="card top-games">
            <h2>Top mini games</h2>
            <p>Start with the top entry and practice your grammar in quick rounds.</p>
            <ul>
              <li>
                <button className="link-button" onClick={() => startGame('easy')}>
                  There / Their / They're
                </button>
              </li>
            </ul>
          </div>

          <div className="card">
            <h2>Select difficulty</h2>
            <div className="buttons">
              <button onClick={() => startGame('easy')}>Easy</button>
              <button onClick={() => startGame('medium')}>Medium</button>
              <button onClick={() => startGame('hard')}>Hard</button>
            </div>
            <p className="hint">Choose a level and click Play to begin.</p>
          </div>
        </>
      )}

      {stage === 'home' && (
        <div className="description">
          <h3>Description</h3>
          <p>This is a short grammar mini-game that practices the confusing English words: <strong>there</strong>, <strong>their</strong>, and <strong>they're</strong>.</p>
          <p>Sentence blanks change with difficulty: easy has 10 questions, medium has 10, hard has 10.</p>
        </div>
      )}

      {stage === 'instructions' && (
        <div className="card">
          <h2>How to play</h2>
          <ol>
            <li>Pick a difficulty and press "Play".</li>
            <li>Read each sentence and choose the correct form: there / their / they're.</li>
            <li>Feedback appears immediately. Keep going until the end.</li>
            <li>At the end you get a score and can restart.</li>
          </ol>
          <div className="buttons">
            <button onClick={beginPlay}>Play</button>
            <button onClick={restart}>Back</button>
          </div>
        </div>
      )}

      {stage === 'game' && (
        <div className="card">
          <h2>{difficulty.toUpperCase()} — Question {currentIndex + 1} / {questions.length}</h2>
          <p className="sentence">{currentQuestion.text}</p>
          <div className="choices">
            {choices.map((ch) => (
              <button key={ch} onClick={() => answerQuestion(ch)}>{ch}</button>
            ))}
          </div>
          <p className="feedback">{feedback}</p>
          <p className="score">Score: {score}</p>
          <div className="buttons">
            <button onClick={restart}>Back</button>
          </div>
        </div>
      )}

      {stage === 'final' && (
        <div className="card">
          <h2>Game over!</h2>
          <p>Your final score is {score} / {questions.length}</p>
          <p>{score === questions.length ? '🎉 Perfect!' : score >= questions.length * 0.7 ? '👍 Great job' : '👀 Keep practicing'}</p>
          <div className="buttons">
            <button onClick={() => startGame(difficulty)}>Play same level</button>
            <button onClick={restart}>Main menu</button>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;
