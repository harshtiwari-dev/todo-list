import { useState } from "react"


function TodoItem({ text, id, onDelete, onToggle, completed, onUpdate }) {
    function handleDelete() {
        onDelete(id)
        console.log("Delete was pressed for ", text)
    }
    function handleToggle() {
        onToggle(id)
        console.log("Completed status was toggled/changed")
        console.log(id)
    }
    const [editMode, setEditMode] = useState(false);
    console.log("EditMode :", editMode);
    function handleEdit() {
        setEditMode(true);
        console.log("Todo was edited for ", text)
    }

    const [editText, setEditText] = useState(text)
    function handleText(event) {
        setEditText(event.target.value);
    }

    function handleSave() {
        if (editText.trim() === "") return;
        onUpdate(id, editText.trim());
        setEditMode(false);
    }
    function handleCancel(){
        setEditText(text);
        setEditMode(false);
    }
    
    return (
        <div className="todo-item">
            <input type="checkbox" onChange={handleToggle} checked={completed} />
            {
                editMode ? <input  className="edit-input" onChange={handleText} value={editText} /> : <p className={completed ? "todo-done todo-text" : "todo-text"}>{text}</p>
            }

            <button className="del-btn" onClick={handleDelete}>Delete</button>

            {
                editMode ? <><button onClick={handleSave}>Save</button> <button onClick={handleCancel}>Cancel</button></>  : <button onClick={handleEdit}>Edit</button>
            }
        </div>
    )
}

export default TodoItem
