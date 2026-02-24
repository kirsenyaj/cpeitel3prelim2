import React, { useState } from 'react';
import { skillList } from './data';
import './App.css';

function App() {
  const [index, setIndex] = useState(0);

  const handleNext = () => {
    if (index < skillList.length - 1) {
      setIndex(index + 1);
    }
  };

  const handleBack = () => {
    if (index > 0) {
      setIndex(index - 1);
    }
  };

  const skill = skillList[index];

  return (
    <div className="container">
      <div className="card">
        <h1>10 Things that Require Zero Talent</h1>
        <p className="author">by Kirsen Yaj Villanueva</p>
        
        <div className="image-container">
          <img src={skill.url} alt={skill.alt} />
        </div>

        <h2 className="skill-title">{skill.thing}</h2>
        <p className="skill-detail">{skill.detail}</p>

        <div className="button-group">
          <button onClick={handleBack} disabled={index === 0}>
            BACK
          </button>
          <button onClick={handleNext} disabled={index === skillList.length - 1}>
            NEXT
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;