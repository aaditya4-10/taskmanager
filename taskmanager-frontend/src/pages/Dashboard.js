import { useEffect, useState } from "react";

import {
    getTasks,
    createTask,
    deleteTask,
    updateTask
} from "../services/taskService";

import { useNavigate } from "react-router-dom";

function Dashboard() {

    const navigate = useNavigate();

    const [tasks, setTasks] = useState([]);

    const [title, setTitle] = useState("");

    const [description, setDescription] = useState("");

    // Edit states
    const [editId, setEditId] = useState(null);

    const [editTitle, setEditTitle] = useState("");

    const [editDescription, setEditDescription] = useState("");

    //  Load tasks
    const fetchTasks = async () => {

        try {

            const data = await getTasks();

            setTasks(data);

        } catch (error) {

            console.log(error);
        }
    };

    //  Load on page start
    useEffect(() => {

        fetchTasks();

    }, []);

    //  Add task
    const handleAddTask = async (e) => {

        e.preventDefault();

        try {

            await createTask({
                title,
                description
            });

            setTitle("");
            setDescription("");

            fetchTasks();

        } catch (error) {

            console.log(error);
        }
    };

    //  Delete task
    const handleDelete = async (id) => {

        try {

            await deleteTask(id);

            fetchTasks();

        } catch (error) {

            console.log(error);
        }
    };

    //  Start editing
    const handleEditClick = (task) => {

        setEditId(task.id);

        setEditTitle(task.title);

        setEditDescription(task.description);
    };

    //  Save edited task
    const handleUpdateTask = async (id, status) => {

        try {

            await updateTask(id, {
                title: editTitle,
                description: editDescription,
                status: status
            });

            setEditId(null);

            fetchTasks();

        } catch (error) {

            console.log(error);
        }
    };

    //  Change task status
    const handleStatusChange = async (task, newStatus) => {

        try {

            await updateTask(task.id, {
                title: task.title,
                description: task.description,
                status: newStatus
            });

            fetchTasks();

        } catch (error) {

            console.log(error);
        }
    };

    //  Logout
    const handleLogout = () => {

        localStorage.removeItem("token");

        navigate("/");
    };

    return (

        <div>

            <h1>Dashboard</h1>

            <button onClick={handleLogout}>
                Logout
            </button>

            <hr />

            <form onSubmit={handleAddTask}>

                <input
                    type="text"
                    placeholder="Task Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />

                <br /><br />

                <input
                    type="text"
                    placeholder="Task Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />

                <br /><br />

                <button type="submit">
                    Add Task
                </button>

            </form>

            <hr />

            <h2>Your Tasks</h2>

            {
                tasks.map((task) => (

                    <div key={task.id}>

                        {
                            editId === task.id ? (

                                <div>

                                    <input
                                        type="text"
                                        value={editTitle}
                                        onChange={(e) =>
                                            setEditTitle(e.target.value)
                                        }
                                    />

                                    <br /><br />

                                    <input
                                        type="text"
                                        value={editDescription}
                                        onChange={(e) =>
                                            setEditDescription(e.target.value)
                                        }
                                    />

                                    <br /><br />

                                    <button
                                        onClick={() =>
                                            handleUpdateTask(task.id, task.status)
                                        }
                                    >
                                        Save
                                    </button>

                                </div>

                            ) : (

                                <div>

                                    <h3>{task.title}</h3>

                                    <p>{task.description}</p>

                                    <p>Status: {task.status}</p>

                                    <button
                                        onClick={() => handleEditClick(task)}
                                    >
                                        Edit
                                    </button>

                                </div>
                            )
                        }

                        <br />

                        <button
                            onClick={() => handleDelete(task.id)}
                        >
                            Delete
                        </button>

                        <button
                            onClick={() =>
                                handleStatusChange(task, "COMPLETED")
                            }
                        >
                            Mark Completed
                        </button>

                        <button
                            onClick={() =>
                                handleStatusChange(task, "PENDING")
                            }
                        >
                            Mark Pending
                        </button>

                        <hr />

                    </div>
                ))
            }

        </div>
    );
}

export default Dashboard;