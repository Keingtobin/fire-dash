import './FireSelector.css'

const FIRES = [1, 2, 3, 4, 5, 6, 7, 8, 9]

function FireSelector({ selectedFire, onFireChange }) {
  return (
    <div className='fire-selector'>
      {FIRES.map(n => (
        <button
          key={n}
          className={selectedFire === n ? 'active' : ''}
          onClick={() => onFireChange(n)}
        >
          Fire {n}
        </button>
      ))}
    </div>
  )
}

export default FireSelector
