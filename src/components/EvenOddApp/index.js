// Write your code here
import {useState} from 'react'
import './index.css'

const EvenOddApp = () => {
  const [count, setCount] = useState(0)

  const onIncrement = () => {
    const randomNumber = Math.ceil(Math.random() * 100)
    setCount(prevCount => prevCount + randomNumber)
  }

  const isEven = count % 2 === 0

  return (
    <div className="app-container">
      <div className="content-card">
        <h1 className="count-heading">Count {count}</h1>
        <p className="status-text">Count is {isEven ? 'Even' : 'Odd'}</p>
        <button className="increment-button" onClick={onIncrement}>
          Increment
        </button>
        <p className="description">
          *Increase by Random Number between 0 to 100
        </p>
      </div>
    </div>
  )
}

export default EvenOddApp
