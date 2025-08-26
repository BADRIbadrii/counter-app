
import './ScoreButton.css'
function ScoreCardOperation(props){
  const {incrementScore} = props
  return (
<div className='container'>
              <button className='incrementButton' onClick={()=>{incrementScore(1)}}>
               +1 </button>
              <button className='incrementButton' onClick={()=>{incrementScore(5)}}>+5</button>
               <button className='incrementButton' onClick={()=>{incrementScore(-1)}}>-1</button>
    </div>
  );
}

export default ScoreCardOperation