import {type ChangeEvent, useState} from 'react';
import './App.css';
import AddTaskForm from "./todo-list/addTaskForm.tsx";
import Task from "./todo-list/task.tsx";
interface TaskInterface {
  id: string;
  name: string;
}

const App = () => {
  const [tasks, setTasks] = useState<TaskInterface[]>([
    {id: crypto.randomUUID(), name: 'Сделать 53 домашку'},
    {id: crypto.randomUUID(), name: 'Написать Эмирлан байке'},
    {id: crypto.randomUUID(), name: 'Приготовить покушать'},
  ]);

  const [currentTask, setCurrentTask] = useState('');

  const handleChange = (event:ChangeEvent<HTMLInputElement>) => {
    setCurrentTask(event.target.value);
  }

  const handleDelete = (id: string) => {
    const newTasks = tasks.filter((task) => task.id !== id);
    setTasks(newTasks);
  }


  const handleAdd = () => {
    const name = currentTask.trim();
    if (!name) return;

    const task = {id: crypto.randomUUID(), name};
    setTasks([...tasks, task]);
    setCurrentTask('');
  }
  return (
      <div className="todo-list">
        {tasks.map((task: TaskInterface) => (
            <Task
                key={ task.id }
                name={task.name}
                id={task.id}
                onDelete={handleDelete}

            />
        ))}
        <AddTaskForm value={currentTask} onChange={handleChange} onAdd={ handleAdd} />
      </div>
  )

}
export default App;