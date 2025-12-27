import { useState } from "react";

function Home() {
    const [count, setCount] = useState(0);
  
  return <>
  <h1>Hello World</h1>
  <div>
    <p className="text-6xl">{count}</p>
    <button 
    onClick={() => {setCount(count+1)}}className="px-2 py-1 bg-green-400 rounded-lg"> Increment count</button>
    
  </div>
  <div>
    <button 
    onClick={() => {setCount(count-1)}}className="px-2 py-1 bg-red-400 rounded-lg"> Decrement count</button>
  </div>
  </>;
}
export default Home