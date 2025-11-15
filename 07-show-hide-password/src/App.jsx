import { useState, useRef } from 'react'


function App() {
  const [showhide, setshowhide] = useState(false)

  

  return (
    <>
      <div className='w-full h-150 flex justify-center items-center'>
        <div>
          <input type="password" name="" id="" />
          <button >show/hide</button>
        </div>
      </div>
    </>
  )
}

export default App
