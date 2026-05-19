import { useState } from 'react'
import './App.css'
import TwoPlayer from './Components/TwoPlayer/TwoPlayer';
import AI from './Components/AI/AI';

function App() {
 const [mode,setMode]=useState(null);
 
 if(mode =="AI"){
  return <AI />;
 }

 if(mode =="2P"){
  return <TwoPlayer />;
 }

  return (
    <>
    <div className='container'>


     <h1 className='title'>Tic Tac Toe Game</h1>

          <div className='btn-container'>
              <button className="mode-btn"
                      onClick={()=>setMode("AI")}>
            AI Mode
         </button>

         <button className='mode-btn'  
                 onClick={()=>setMode("2P")}>
            Two Player Mode
         </button>
         </div>
      </div>
    </>
  )
}

export default App
