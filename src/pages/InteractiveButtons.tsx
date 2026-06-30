import './InteractiveButtons.css'

interface InteractiveButtonsProps{
  add: () => void;
  subtract: () => void;
  reset: () => void;
}

export function InteractiveButtons({add, subtract, reset}: InteractiveButtonsProps){
  return(
    <div className='counter-buttons'>

      <button onClick={subtract} className='decrease-button'>decrease</button>

      <button onClick={reset} className='reset-button'>reset</button>

      <button onClick={add} className='increase-button'>increase</button>

    </div>
  );
}