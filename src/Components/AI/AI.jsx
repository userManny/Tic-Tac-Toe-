import { useState } from "react";
import "./AI.css";

function AI(){

 const [board,setBoard] = useState(Array(9).fill(null));
 const [isXTurn,setIsXTurn] = useState(true);
 const [winner,setWinner] = useState(null); // null,"X","O","Draw"
 const [isAIThinking,setIsAIThinking]=useState(false);  // to avoid player move when AI is thinking


function minmax(board,depth,isAITurn){
   // Base cases
  const result =checkResult(board);
  if(result==="O") return 10-depth;
  if(result==="X") return depth-10;
  if(result==="Draw") return 0;

  if(isAITurn){

   let bestScore = -Infinity;

   const emptyCells = board
      .map((cell,ind)=> cell===null ? ind : null)
      .filter(cell=>cell!==null);

   for(let cell of emptyCells){

      const newBoard = [...board];

        newBoard[cell] = "O";

     const score = minmax(newBoard,depth+1,false);

      bestScore = Math.max(bestScore,score);
   }

   return bestScore;
}

else{

   let bestScore = Infinity;

   const emptyCells = board
      .map((cell,ind)=> cell===null ? ind : null)
      .filter(cell=>cell!==null);

   for(let cell of emptyCells){

      const newBoard = [...board];

      newBoard[cell] = "X";

      const score = minmax(newBoard,depth+1,true);

      bestScore = Math.min(bestScore,score);
   }

   return bestScore;
}
  return 0;
}

function findBestMove(board){

   let bestScore = -Infinity;
   let bestMove = null;

   const emptyCells = board
      .map((cell,ind)=> cell===null ? ind : null)
      .filter(cell=>cell!==null);

   for(let cell of emptyCells){

   const newBoard = [...board];

   newBoard[cell] = "O";

   const score = minmax(newBoard,0,false);

   if(score > bestScore){

      bestScore = score;
      bestMove = cell;
   }
}
    console.log(bestMove,bestScore);
   return bestMove;
}





 function handleClick(ind){

  if(board[ind] || winner || isAIThinking) return;

  // User move
  const newBoard = [...board];
  newBoard[ind] = "X";

  // show user's move immediately
  setBoard(newBoard);

  // check if user wins/draws
  let result = checkResult(newBoard);

  if(result){
    setWinner(result);
    return;
  }

  // AI move after delay
  setIsAIThinking(true); // now AI starts thinking for move
  setTimeout(()=>{
     let indexForAI=findBestMove(newBoard);
    const updatedBoard = [...newBoard];

    if(indexForAI !== null){
   updatedBoard[indexForAI] = "O";
       }
    

   // update board
   setBoard(updatedBoard);

   // check result
   result = checkResult(updatedBoard);

   if(result){
      setWinner(result);
   }

    setIsAIThinking(false); // Ai has played its move so it is not thinking now 
},500);
  

 }

 function checkResult(board){

   const winningPattern = [

      [0,1,2],
      [3,4,5],
      [6,7,8],

      [0,3,6],
      [1,4,7],
      [2,5,8],

      [0,4,8],
      [2,4,6]
   ];

   for(let pattern of winningPattern){

      let [a,b,c] = pattern;

      if(
        board[a] &&
        board[a]===board[b] &&
        board[a]===board[c]
      ){
        return board[a];
      }
   }

   if(board.every(cell=>cell!==null)){
      return "Draw";
   }

   return null;
 }

 function handleReset(){
  setBoard(Array(9).fill(null));
  setIsXTurn(true);
  setIsAIThinking(false);
  setWinner(null);
 }


 return(
    <>
    
  <div className="game-container">

    <h1 className="game-title">
      AI Mode
    </h1>

    <h2 className="status">

      {
        winner
        ? winner === "Draw"
          ? "Match Draw"
          : `Winner : ${winner}`

        : isAIThinking
        ? "AI is Thinking..."

        : "Your Turn"
      }

    </h2>

    <div className="board">

      {board.map((cell,ind)=>(

        <div
          className="cell"
          key={ind}
          onClick={()=>handleClick(ind)}
        >
          {cell}
        </div>

      ))}

    </div>

    <button
      className="reset-btn"
      onClick={handleReset}
    >
      Reset Game
    </button>

  </div>
  </>
);

}

export default AI;