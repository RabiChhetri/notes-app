import React, { useState } from "react";
import { X } from "lucide-react";
const App = () => {
  const [title, setTitle] = useState("");
  const [detail, setDetail] = useState("");
  const [task, setTask] = useState([]);
  const submitHandler = (e) => {
    e.preventDefault();
    const copyTask = [...task];
    copyTask.push({ title, detail });
    setTask(copyTask);
    setTitle("");
    setDetail("");
  };

  const deleteNote=(idx)=>{
    const copyTask=[...task];
    copyTask.splice(idx,1)
    setTask(copyTask)

  }
  return (
    <div className="h-screen lg:flex bg-black text-white ">
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
        className="flex gap-4 lg:w-1/2 p-10 items-start  flex-col "
      >
        <h1 className="text-3xl font-bold">Add Notes</h1>
        {/* First Input For Heading */}
        <input
          type="text"
          placeholder="Enter Notes Heading"
          className="px-5 py-2 w-full font-medium border-2 rounded outline-none"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
          }}
        />
        {/* Detail Input For Description */}
        <textarea
          type="text"
          placeholder="Write Deatils"
          value={detail}
          onChange={(e) => {
            setDetail(e.target.value);
          }}
          className="px-5 py-2 border-2 h-20 w-full font-medium rounded outline-none"
        />
        <button className="bg-white text-black px-5 py-2 w-full rounded outline-none font-medium">
          Add Notes
        </button>
      </form>
      <div className="lg:w-1/2 lg:border-l-2 p-10 ">
        <h1 className="text-3xl font-bold">Recent Notes</h1>
        <div className="flex flex-wrap  justify-start gap-5 mt-5 h-[90%] overflow-auto">
          {task.map((elem, idx) => {
            return (
              <div
                key={idx}
                className="flex justify-between flex-col items-start h-52 w-40 rounded-xl p-4 bg-white text-black"
              >
                
                <div>
                  <h3 className="leading-tight text-xl font-bold">
                    {elem.title}
                  </h3>
                  <p className="mt-2 leading-tight font-medium text-gray-700">
                    {elem.detail}
                  </p>
                </div>
                <button onClick={()=>{
                  deleteNote(idx)
                }} className="w-full bg-red-600 py-1 text-xs rounded font-bold text-white cursor-pointer active:scale-95">Delete</button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default App;
