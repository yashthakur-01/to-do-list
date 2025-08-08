import React, { useState } from "react";

function Input({inputVal , setTask,addTodo}) {

    return (
    <div className="input-container">
      <input value={inputVal} onChange={(e)=>setTask(e.target.value)} type="text" className="input" placeholder="enter text" />
      <button onClick={addTodo} className="add-button">+</button>
    </div>
  );
}

export default Input;
