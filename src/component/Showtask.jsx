export default function Showtask({taskList, setTaskList , task , setTask }){
    
        function handleEdit(id){
            const selectTask=taskList.find((todo)=>todo.id===id);
            setTask(selectTask);
        }
        function handleDelete(id){
            const updatedtaskList=taskList.filter((todo)=>todo.id ===!id);
            setTaskList(updatedtaskList);
        }


    return (
        <>
        <section className="showTask">
            <div className="head">
                <div>
                    <span className="title">Todo</span>
                    <span className="count">{taskList.length}</span>
                </div>
                <button className="clearAll" onClick={() => setTaskList([])}>
                    Clear All
                    </button>
            </div>

            <ul>
                {taskList.map((todo)=>(
                    <li key={todo.id}>
                        <p>
                            <span className="name">{todo.name}</span>
                            <span className="time">{todo.date}</span>
                        </p>

                        <i className="bi bi-pencil-square" onClick={() => handleEdit(todo.id)}></i>
                        <i className="bi bi-trash" onClick={()=> handleDelete(todo.id)}></i>
                    </li>
                ))}
            </ul>
        </section>
        </>
    );
}