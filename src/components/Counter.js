import React,{useState} from 'react'

function Counter() {
    const [count,setCount]=useState(0);
    const increment=()=>{
        setCount(count+1);
    }
     const decrement=()=>{
        if(count>0){
        setCount(count-1);
        }
      
    }
  return (
    <div >
        <button  className="green" onClick={increment}>Increment</button>
          <h2>Count:{count}</h2>
        <button className="red" onClick={decrement} disabled={count===0}>decrement</button>

    </div>
  )
}

export default Counter