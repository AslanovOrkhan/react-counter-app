import { useState } from "react";
const counter = () => {
  const [count, setCount] = useState(0);

  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);
  const reset = () => setCount(0);

  return (
    <div className="flex flex-col lg:px-0 px-3.5 items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-lg lg:w-auto w-full">
        <h1 className="text-3xl font-bold mb-6 text-center">Counter App</h1>
        <div className="text-6xl font-bold text-blue-500 mb-6 text-center">
          {count}
        </div>
        <div className ="flex lg:flex-row flex-col gap-4">
          <button onClick={decrement} className="cursor-pointer px-6 py-3 bg-red-500 text-white rounded-lg font-bold transition-colors duration-1000 ease-in-out hover:bg-red-600">decrement (-)</button>
          <button onClick={increment} className="cursor-pointer px-6 py-3 bg-green-500 text-white rounded-lg font-bold transition-colors duration-1000 ease-in-out hover:bg-green-600">increment (+)</button>
          <button onClick={reset} className="cursor-pointer px-6 py-3 bg-yellow-500 text-white rounded-lg font-bold transition-colors duration-1000 ease-in-out hover:bg-yellow-600">reset (0)</button>
        </div>
      </div>
    </div>
  );
};

export default counter;
