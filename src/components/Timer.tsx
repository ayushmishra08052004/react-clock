import { useTimer } from "../customHooks/useTimer"

const Timer = () => {
  const { time, start, stop, reset, isRunning } = useTimer(60,1000)
  return (
    <div>
      <h1>Timer</h1>
      <h2>Time {time} seconds left</h2>
      <button onClick={start}>START</button>
      <button onClick={stop}>STOP</button>
      <button onClick={reset}>RESET</button>
      <p>{isRunning ? "Running..." : "Stopped"}</p>
    </div>
  )
}

export default Timer