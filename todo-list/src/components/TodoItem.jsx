

function TodoItem({ text , id , onDelete , onToggle , completed }) {
    function handleDelete(){
        onDelete(id)
        console.log("Delete was pressed for " + text)
    }
    function handleToggle(){
        onToggle(id)
        console.log("Completed status was toggled/changed")
        console.log(id)
    }
    return (
        <div className="todo-item">
            <input type="checkbox" onChange={handleToggle} checked = {completed}/>
            <p className={completed ? "todo-done todo-text" :"todo-text" }>{text}</p>
            <button className = "del-btn" onClick={handleDelete}>Delete</button>
            
        </div>
    )
}

export default TodoItem
