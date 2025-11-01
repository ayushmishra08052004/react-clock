import { useEffect, useState } from "react";

export function useTimer(initialTime: number,interval: number ){

    const [time, setTime] = useState<number>(initialTime)
    const [isRunning, setIsRunning] = useState<boolean>(false)

    useEffect(()=>{
       let timeoutId: ReturnType<typeof setTimeout>;
        if(time>0 && isRunning){
          timeoutId=setInterval(()=>{
            setTime((prev)=> prev-1)
          },interval)
        }
        return () => clearTimeout(timeoutId);

    },[time,isRunning,interval])

    const start = ()=>{
      setTime(initialTime)
      setIsRunning(true)
    }

    const stop =()=>{
      setIsRunning(false)
    }

    const reset = ()=>{
      setTime(initialTime)
    }

    return {time, start, stop, reset, isRunning}
}