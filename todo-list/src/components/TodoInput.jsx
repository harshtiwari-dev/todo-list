import { useState } from "react"



function TodoInput({ onAdd }) {

    const [task, setTask] = useState("")
    function handleChange(event) {
        console.log(event.target.value);
        setTask(event.target.value);
    }
    function handleAdd() {
        if(task.trim()==="") return;
        onAdd(task.trim());
        setTask("");
    }


    return (
        <div>
            <input
                className="todo-input"
                type="text"
                placeholder="Add a task"
                onChange={handleChange}
                value={task}

            />
            <button onClick={handleAdd}>Add</button>
        </div>
    )
}

export default TodoInput
