import {type ChangeEvent, useState} from 'react';
import './App.css';
import AddTaskForm from "./todo-list/addTaskForm.tsx";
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



  const handleAdd = () => {
    const task = {id: crypto.randomUUID(), name: currentTask};
    setTasks([...tasks, task]);
    setCurrentTask('');

  }
  return (
      <div className="todo-list">
        <AddTaskForm value={currentTask} onChange={handleChange} onAdd={ handleAdd} />
      </div>
  )

}
export default App;