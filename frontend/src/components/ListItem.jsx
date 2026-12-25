import useTaskStore from "../store/taskStore";
import Button from "./Button";

const ListItem = ({setEditId,title,description, id}) => {

    const {deleteTasks} = useTaskStore();

    const deleteTask = async()=>{
        await deleteTasks(id);
    }

    return <>
        <div className="bg-blue-950 text-white rounded-md m-2 p-1 flex justify-between items-center">

            <div className="m-2 text-start">
                <b>
                    title: {title}
                </b>
                <br />
                <span>
                    Description: {description}
                </span>
            </div>

            <div className="flex space-x-1 px-1">

                <Button text={"Edit"} style={"bg-blue-400 p-2 rounded shadow-md font-bold transition-transform duration-300 hover:-translate-y-2 cursor-pointer"} onClick={()=>setEditId(id)} type={""}/>
                <Button text={"Delete"} style={"bg-red-600 p-2 rounded shadow-md font-bold transition-transform duration-300 hover:-translate-y-2 cursor-pointer"} onClick={deleteTask} type={""}/>
                
            </div>

        </div>

    </>
}

export default ListItem;