import { useState } from "react"

const Counter = () => {
  const [count, setCount] = useState<number>(0)

  return (
    <div className="counter">
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  )
}

export default Counter