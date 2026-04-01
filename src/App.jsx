import React, { use, useEffect, useState } from 'react'

const App = () => {

  const [a, setA] = useState(0)
  const [b, setB] = useState(0)

  function aChanging() {
    console.log('a changing')
  }

  function bChanging() {
    console.log('b changing')
  }


  useEffect(()=>{
    aChanging()
    setA
  },[a])

  useEffect(()=>{
    bChanging()
    setB
  },[b])
  
  return (
    <div>
      <div className="parent">
        <div className="child">
     <div className='a'>
      <h1>{a}</h1>
      <h1>{b}</h1>
     </div>
      <button
      onClick={()=>{
        setA(a+1)
      }}
      >A</button>
      <button
      onClick={()=>{
        setB(b-1)
      }}
      >B</button>

      </div>
      </div>
    </div>
  )
}

export default App