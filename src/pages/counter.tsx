import { useEffect, useState } from 'react';
import './Counter.css'
import { InteractiveButtons } from './InteractiveButtons';

export function Counter(){

  const [count, setCount] = useState(() => {
    const saved = localStorage.getItem('savedNumber');
    return saved ? JSON.parse(saved) : 0;
  })

  //const [count, setCount] = useState(0);

  useEffect(() => {
    localStorage.setItem('savedNumber', JSON.stringify(count));
  }, [count])

  function add(){
    setCount(count + 1);
  }

  function subtract(){
    setCount(count - 1);
  }

  function reset(){
    setCount(0);
  }

  return (
    <div className='counter-container'>

      <h1 className='page-title'>counter</h1>

      <p className={`counter 
        ${count > 0 ? 'positive-number' : 'negative-number'}
        ${count === 0 && 'neutral-number'}`
      }>

        {count}
      </p>

      <InteractiveButtons add={add} subtract={subtract} reset={reset} />

    </div>
  );
}