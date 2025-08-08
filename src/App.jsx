import { useState } from "react"

export function App(){
  const[numeroA, setNumeroA] = useState(0)
  const[numeroB, setNumeroB] = useState(0)
  const[resultado, setResutado] = useState(0)

  function somar(){
    setResutado(numeroA + numeroB)
  }
  return(
    <main>
    <div>
      <input type="number" onChange={(e) => setNumeroA(e.target.valueAsNumber)} />
      <input type="number" onChange={(e) => setNumeroB(e.target.valueAsNumber)}/>
  
      <button onClick={somar}>Resultado</button>
    </div>

    <p>Resultado: {resultado}</p>
    </main>
  )


}
