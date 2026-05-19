import { useState } from "react";
import "./AI.css";

function AI(){

 const [board,setBoard] = useState(Array(9).fill(null));
 const [isXTurn,setIsXTurn] = useState(true);
 const [winner,setWinner] = useState(null); // null,"X","O","Draw"
 const [isAIThinking,setIsAIThinking]=useState(false);  // to avoid player move when AI is thinking




 function findWinningMove(board,player){
   const winningPattern=[
      [0,1,2],
      [3,4,5],
      [6,7,8],

      [0,3,6],
      [1,4,7],
      [2,5,8],

      [0,4,8],
      [2,4,6]
   ]
   for (let pattern of winningPattern){
      const [a,b,c]=pattern;

      if(!board[a] && board[b]===player && board[c]===player)
         return a;
      else if(!board[b] && board[a]===player && board[c]===player)
         return b;
      else if(!board[c] && board[a]===player && board[b]===player)
         return c;
   }
   return null;
 }


 function findCorner(board){
   const corners=[0,2,6,8];

   const emptyCorners=corners.filter(ind=>board[ind]===null);

   if(emptyCorners.length===0) return null;  // no corner is avilable

   return emptyCorners[Math.floor(Math.random()*emptyCorners.length)]
 }

 function findEdge(board){
   const edges=[1,3,5,7];
   
   const emptyEdges=edges.filter(ind=>board[ind]===null);

   if(emptyEdges.length ===0) return null;

   return emptyEdges[Math.floor(Math.random()*emptyEdges.length)];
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

   let indexForAI = null;

   // checking if AI winning 
   if(findWinningMove(newBoard,"O") !== null){

      indexForAI = findWinningMove(newBoard,"O");

   }

   // Checking if Player is winning to block it 
   else if(findWinningMove(newBoard,"X") !== null){

      indexForAI = findWinningMove(newBoard,"X");

   }

   // checking center 
   else if(newBoard[4]===null){
      indexForAI=4;
   }

   // checking corner 
    else if(findCorner(newBoard)!==null){
      indexForAI=findCorner(newBoard);
    }


    // checking edges
    else if(findEdge(newBoard)!==null){
      indexForAI=findEdge(newBoard);
    }

   // Random move
   else{

      const emptyCells = newBoard
         .map((cell,ind)=> cell===null ? ind : null)
         .filter(cell=>cell!==null);

      if(emptyCells.length > 0){

         indexForAI =
           emptyCells[Math.floor(Math.random()*emptyCells.length)];
      }
   }

   // place AI move
   if(indexForAI !== null){
      newBoard[indexForAI] = "O";
   }

   // update board
   setBoard([...newBoard]);

   // check result
   result = checkResult(newBoard);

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
    <h2>Tic Tac Toe AI Mode</h2>

    <h2>
      {winner &&
        (winner==="Draw"
          ? "Match is draw"
          : `Winner is ${winner}`)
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

    <button onClick={handleReset}>Reset Game</button>
  </>
 );

}

export default AI;