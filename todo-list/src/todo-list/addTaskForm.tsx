import type { ChangeEventHandler, FormEvent } from 'react';

interface Props {
    value: string;
    onChange: ChangeEventHandler<HTMLInputElement>;
    onAdd: () => void;
}

const AddTaskForm = (props: Props) => {
    const { value, onChange, onAdd } = props;

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        onAdd();
    };

    return (
        <form onSubmit={handleSubmit}>
            <input type="text" value={value} onChange={onChange} placeholder="add new task" />
            <button type="submit">add</button>
        </form>
    );
};

export default AddTaskForm;