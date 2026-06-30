import { useState } from 'react';
import './Counter.css'

export function Counter(){

  const [count, setCount] = useState(0);

  function Add(){
    setCount(count + 1);
  }

  function Subtract(){
    setCount(count - 1);
  }

  function Reset(){
    setCount(0);
  }


  return (
    <div className='counter-container'>

      <h1 className='page-title'>counter</h1>

      <p className={`counter 
        ${count > 0 ? 'positive-number' : 'negative-number'}
        ${count === 0 && 'neutral-number'}
        `
      }>

        {count}
      </p>

      <div className='counter-buttons'>

        <button onClick={Subtract} className='decrease-button'>decrease</button>

        <button onClick={Reset} className='reset-button'>reset</button>

        <button onClick={Add} className='increase-button'>increase</button>

      </div>

    </div>
  );
}