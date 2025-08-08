import React from "react";

function Task({ task , deleteTask}) {
  return (
    <>
      {task.map((x, index) => (
        <div className="task-container" id={x.id} key={x.id}>
          <p className="task">{x.text}</p>
          <div className="checkbox-delete-button">
            <input type="checkbox" className="checkbox" />
            <button onClick={()=>deleteTask(x.id)} className="delete-button">delete</button>
          </div>
        </div>
      ))}
    </>
  );
}

export default Task;
