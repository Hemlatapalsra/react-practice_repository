import { useState } from "react"

const Counter = () => {
    const [count, setCount] = useState(0);

    //handle increament

    const handleIncrement = ()  => {
        setCount(prev => prev + 1);
    }

    const handleDecrement = () => { 
        setCount(prev =>(prev > 0 ? prev -1 : 0));
    }

    const handleReset = () => {}

    return(
        <>
             <div className="min-h-screen flex items-center justify-center bg-gray-100">
  <div className="bg-white p-16 rounded-3xl shadow-2xl w-1/2 max-w-2xl h-96 text-center">
    <h1 className="text-4xl font-bold mb-8">Counter App</h1>

    <div className="text-8xl font-extrabold text-blue-600 mb-8">{count}</div>

    <div className="flex justify-between gap-6">
      <button
        onClick={handleIncrement}
        className="flex-1 bg-green-500 text-white py-4 rounded-lg hover:bg-green-600 transition"
      >
        +
      </button>

      <button
        onClick={handleDecrement}
        disabled={count === 0}
        className="flex-1 bg-red-500 text-white py-4 rounded-lg hover:bg-red-600 transition disabled:opacity-50"
      >
        -
      </button>

      <button
        onClick={handleReset}
        className="flex-1 bg-gray-500 text-white py-4 rounded-lg hover:bg-gray-600 transition"
      >
        Reset
      </button>
    </div>
  </div>
</div>
         </>
    )
}

export default Counter;