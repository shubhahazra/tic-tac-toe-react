import React, { useState } from 'react';

const TicTacToe = () => {

const [board, setBoard] = useState(Array(9).fill(null));
const [isXTurn, setIsXTurn] = useState(true);

const winningCombinations = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],

  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],

  [0, 4, 8],
  [2, 4, 6],
];

function getWinner(squares){

  for(let combination of winningCombinations){
    const [a,b,c] = combination;

    if (
      squares[a] &&
      squares[a] === squares[b] &&
      squares[a] === squares[c]
    ) {
      return squares[a];
    }
  }

  return null;
}

function handleSquareClick(index){
if(board[index] || getWinner(board)) return;

  const updatedBoard = [...board];
  updatedBoard[index] = isXTurn ? 'X' : 'O';

  setBoard(updatedBoard);
  setIsXTurn(!isXTurn);
}

function getGameStatus(){
  const winner = getWinner(board);

  if(winner) return `Winner: ${winner}`;

  if(board.every((square) => square !== null)){
    return "It's a Draw!";
  }

  return `Next Player: ${isXTurn ? 'X' : 'O'}`;
}

function resetGame(){
  setBoard(Array(9).fill(null));
  setIsXTurn(true);
}
  return (
    <div className='bg-black min-h-screen flex items-center justify-center'>
        <div className=' text-white text-2xl text-center'>
          <h1 className='pt-10 mb-2'>Tic Tac Toe <span className='text-blue-300 pl-4'>React</span></h1>

          <div className={`text-center mb-6 ${getWinner(board) ?
            "text-2xl font-bold text-green-400 animate-bounce" :
            "text-xl text-white"}`}>

            {getGameStatus()}
          </div>

          <div className='h-xl w-xl grid grid-cols-3 gap-1 place-items-center rounded-xl overflow-hidden mb-6'>
              {board.map((square, index) => (
                  <button key={index}
                    onClick={()=> handleSquareClick(index)}
                    className={`h-32 w-full bg-gray-800 rounded-md text-6xl font-light transition-colors duration-200 hover:bg-gray-700 cursor-pointer
                      ${square === 'X' ? "text-white" : "text-slate-400"}`}
                  >
                    {square}
                  </button>
                  ))}
          </div>

          <button className=' text-lg w-20 h-8 rounded-2xl bg-[#1f3540] font-[26px] text-[#26ffcd] mt-2 mb-2 hover:bg-gray-50 hover:text-gray-800 cursor-pointer' onClick={resetGame}>Reset</button>
        </div>

    </div>
  )
}

export default TicTacToe;