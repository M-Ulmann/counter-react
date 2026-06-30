import './Counter.css'

export function Counter(){
  return (
    <div className='counter-container'>

      <h1 className='page-title'>counter</h1>

      <p className='counter'>0</p>

      <div className='counter-buttons'>

        <button className='decrease-button'>decrease</button>

        <button className='reset-button'>reset</button>

        <button className='increase-button'>increase</button>

      </div>

    </div>
  );
}