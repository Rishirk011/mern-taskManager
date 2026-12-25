import { useState } from "react";
import useTaskStore from "../store/taskStore";
import Button from "./Button";
import Input from "./Input";

const EditComponent = ({id, setEditId }) => {
    
    const {updateTasks} = useTaskStore();
    const [editedTask,setEditedTask] = useState("");
    const [editedDescription,setEditedDescription] = useState("");

    const updateTask=async () => {
        if(!editedTask  || !editedDescription){
            alert("fields are empty");
            return;
        }

        await updateTasks(editedTask,editedDescription,id);
        setEditId(-1);
    }
    return <>
        <div className="flex justify-around items-center p-1 rounded-md">

            <div className="m-2">

                <div>
                    <Input type={"text"} placeholder={"task"} onChange={(e)=>setEditedTask(e.target.value)} style={'my-1  rounded-md bg-red-600 font-bold p-0.5 text-center focus:outline-none'}/>
                    <Input type={"text"} placeholder={"description"} onChange={(e)=>setEditedDescription(e.target.value)} style={'rounded-md bg-red-600 font-bold p-0.5 text-center focus:outline-none'}/>

                </div>


            </div>

            <div className="flex gap-1.5">

                <Button style={'bg-green-500 p-2 rounded shadow-md font-bold transtion-transform duration-300 hover:-translate-y-1.5 cursor pointer'} 
                onClick={updateTask} text={"Change"}/>
                
                <Button style={'bg-red-500 p-2 rounded shadow-md font-bold transition-transform duration-300 hover:-translate-y-1.5 cursor-pointer'} 
                onClick={()=>setEditId(-1)} text={"cancel"}/>
                    

            </div>

        </div>

    </>

}

export default EditComponent;