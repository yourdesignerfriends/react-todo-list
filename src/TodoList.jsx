import { TodoItem } from "./TodoItem"

export function TodoList( {todos, toggleTodo, deleteTodo} ) {
    return (
       <ul className="list">
            {todos.length === 0 && "No todos yet"}
            {todos.map(todo => {
            return (
                <TodoItem 
                {...todo} 
                // always remember to put the id in the key attribute when mapping over an array of objects
                key={todo.id} 
                toggleTodo={toggleTodo} 
                deleteTodo={deleteTodo} 
                />
            )
            })}
      </ul> 
    )
}