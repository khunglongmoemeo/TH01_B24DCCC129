import React, { useState } from "react";
function TodoList() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const addTask = () => {
    if (!task.trim()) return;
    setTasks([...tasks, task]);
    setTask("");
  };
  const deleteTask = (index) => {
 setTasks(tasks.filter((_, i) => i !== index));
  };
  return (
    <div> <h1> Bai 3 </h1>
      <h2>Danh sách công việc</h2>
      <input
        type="text"
        placeholder="Nhập công việc..."
        value={task}
        onChange={(e) => setTask(e.target.value)}/>
      <button onClick={addTask}>Thêm</button>
      <ul>
        {tasks.map((t, i) => (
          <li key={i}>
            {t} <button onClick={() => deleteTask(i)}>Xóa</button>
          </li>   ))}
      </ul>  </div>
  );
}
export default TodoList;


