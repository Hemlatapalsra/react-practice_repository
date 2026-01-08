import { useState } from "react"

const Counter = () => {
    const [count, setCount] = useState(0);
    const [language, setLanguage] = useState("en");
    const [message, setMessage] = useState("");

  // Language text map
  const text = {
    en: {
      title: "Counter App",
      increased: "Counter Increased",
      decreased: "Counter Decreased",
      reset: "Counter Reset",
      increment: "Increase",
      decrement: "Decrease",
      resetBtn: "Reset",
    },
    de: {
      title: "Zähler App",
      increased: "Zähler erhöht",
      decreased: "Zähler verringert",
      reset: "Zähler zurückgesetzt",
      increment: "Erhöhen",
      decrement: "Verringern",
      resetBtn: "Zurücksetzen",
    },
  };
  const handleIncrement = () => {
    setCount(prev => prev + 1);
    setMessage(text[language].increased);
  };

  const handleDecrement = () => {
    if (count > 0) {
      setCount(prev => prev - 1);
      setMessage(text[language].decreased);
    }
  };

  const handleReset = () => {
    setCount(0);
    setMessage(text[language].reset);
  };


    // //handle increament

    // const handleIncrement = ()  => {
    //     setCount(prev => prev + 1);
    // }

    // const handleDecrement = () => { 
    //     setCount(prev =>(prev > 0 ? prev -1 : 0));
    // }

    // const handleReset = () => {}

    return(
        <>

<div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-16 rounded-3xl shadow-2xl w-full max-w-2xl text-center">

        {/* Language Switch */}
        <div className="flex justify-end mb-4">
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="border px-3 py-1 rounded-md"
          >
            <option value="en">English</option>
            <option value="de">Deutsch</option>
          </select>
        </div>

        <h1 className="text-4xl font-bold mb-6">
          {text[language].title}
        </h1>

        <div className="text-8xl font-extrabold text-blue-600 mb-6">
          {count}
        </div>

        {/* Message */}
        {message && (
          <p className="text-lg text-gray-600 mb-6">{message}</p>
        )}

        <div className="flex justify-between gap-6">
          <button
            onClick={handleIncrement}
            className="flex-1 bg-green-500 text-white py-4 rounded-lg hover:bg-green-600 transition"
          >
            {text[language].increment}
          </button>

          <button
            onClick={handleDecrement}
            disabled={count === 0}
            className="flex-1 bg-red-500 text-white py-4 rounded-lg 
                       hover:bg-red-600 transition disabled:opacity-50"
          >
            {text[language].decrement}
          </button>

          <button
            onClick={handleReset}
            className="flex-1 bg-gray-500 text-white py-4 rounded-lg hover:bg-gray-600 transition"
          >
            {text[language].resetBtn}
          </button>
        </div>
      </div>
    </div>
             {/* <div className="min-h-screen flex items-center justify-center bg-gray-100">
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
</div> */}
         </>
    )
}

export default Counter;