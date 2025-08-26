import { useState } from 'react';
import './App.css';
import ScoreCard from './components/scorecard/ScoreCard'
import ScoreCardOperation from './components/operations/ScoreButton';
function App(props) {
  const {initialValue} = props
   let [score,setScore] = useState(initialValue)
  
    function incrementCounter(value){
      // score = score+value
      // setScore(score)
      setScore((currValue) =>{
        return currValue+value
      })
    }
   return (
    <div>

    <h1 style={{
  fontSize: "55px",
  background: "linear-gradient(90deg, #ff6a00, #ee0979)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent"
}}>
  Counter:
</h1>
<ScoreCard score={score}/>
      <ScoreCardOperation incrementScore={incrementCounter}/>
     
    </div>

  )
}

export default App;


