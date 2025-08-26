// import './ScoreCard.css'
// function ScoreCard(props){
//  const {score} = props;
// return (
// <div  className='container scorecontainer'>

//         <h2 className='score'>{score}</h2>
        
//       </div>
// );
// }
// export default ScoreCard


import './ScoreCard.css'

function ScoreCard(props) {
  const { score } = props;
  return (
    <div className='container scorecontainer'>
      <h2   className='score'>{score}</h2>
    </div>
  );
}

export default ScoreCard;
