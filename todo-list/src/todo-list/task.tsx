interface Props {
    id: string;
    name: string;
    onDelete: (id: string) => void;
}

const Task = (props:Props) => {

    const { id, name, onDelete } = props;
    return (
        <div>
            {name}
            <button onClick={()=>{onDelete(id)}}>Delete Task</button>
        </div>
    )
}

export default Task;
