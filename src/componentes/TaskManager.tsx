import {useState} from "react";
export interface ITask{
    id: number;
    tx_name: string;
    st_status: boolean;
}

const TaskManager = () => {
    const [tasks, setTasks] =useState <ITask[]>([]);

    const addTask = (title: string) => {
        const newTask = {
        id: task.length + 1,
        tx_name: title,
        st_status: false,
    };
}