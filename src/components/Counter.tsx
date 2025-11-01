import { useState } from "react"

const Counter = () => {

  const [count, setCount] = useState<number>(0);

  function handleClick(para:string){
    if(para==='increase'){
      setCount((prev)=>prev+1)
    } else {
      setCount((prev)=>prev-1)
    }
  }

  return (
    <div>
      <h1>Counter: {count}</h1>
      <button onClick={()=>handleClick("increase")}>Increase</button>
      <button onClick={()=>handleClick("decrease")}>Decrease</button>
    </div>
  )
}

export default Counter