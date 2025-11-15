import React, { memo, useCallback, useMemo } from 'react'


function Usecallback({snack,updateSnake,number}) {
  console.log("use useCallback "+number+" component called");
  return (
    <div>
      <br/>
            <br/>
      <br/>

      <h1>welcome to mahindra airlines</h1>
      <h1>welcome to component {number} {snack} </h1>
      <button onClick={updateSnake}>update snake</button>
    </div>
  )
}
export default memo(Usecallback)