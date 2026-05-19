import { useState } from "react";
import "./TwoPlayer.css";

function TwoPlayer(){

    const[board,setBoard] = useState(Array(9).fill(null));
    const[isXTurn,setIsXTurn] = useState(true);
    
    function handleClick(index){
        
         if(board[index] || winner) return;

        const newBoard =[...board];
          newBoard[index]= isXTurn ? "X" : "O";
          setBoard(newBoard);

          setIsXTurn(prev=>!prev);
    }

function checkResult(){

  if(board[0] && board[0]===board[1] && board[0]===board[2])      return board[0];
  else if(board[3] && board[3]===board[4] && board[3]===board[5]) return board[3];
  else if(board[6] && board[6]===board[7] && board[6]===board[8]) return board[6];
  else if(board[0] && board[0]===board[3] && board[0]===board[6]) return board[0];
  else if(board[1] && board[1]===board[4] && board[1]===board[7]) return board[1];
  else if(board[2] && board[2]===board[5] && board[2]===board[8]) return board[2];
  else if(board[0] && board[0]===board[4] && board[0]===board[8]) return board[0];
  else if(board[2] && board[2]===board[4] && board[2]===board[6]) return board[2];
  
  return null;

    // const winningPattern=[
    //     [0,1,2],
    //     [3,4,5],
    //     [6,7,8],

    //     [0,3,6],
    //     [1,4,7],
    //     [2,5,8],

    //     [0,4,8],
    //     [2,4,6]
    // ]

    // for(let pattern of winningPattern){
    //     let [a,b,c]=pattern;

    //     if(board[a]&&
    //         board[a]===board[b]&&
    //         board[a]===board[c]
    //     ){
    //         return board[a];
    //     }
    // }
    // return null;
}


const winner = checkResult();
const isDraw = !winner && board.every(cell=>cell!==null);

function handleReset(){
    setBoard([null,null,null,null,null,null,null,null,null]);
    setIsXTurn(true);
}
  return(
    <>
    <div className="game-container">

            <h1 className="game-title">
                Two Player Mode
            </h1>

            <h2 className="status">

                {
                    winner
                    ? `Winner : ${winner}`

                    : isDraw
                    ? "Match Draw"

                    : `Turn : ${isXTurn ? "X" : "O"}`
                }

            </h2>

            <div className="board">

                {board.map((cell,index)=>(

                    <div
                        className="cell"
                        key={index}
                        onClick={()=>handleClick(index)}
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
  )

};
export default TwoPlayer;