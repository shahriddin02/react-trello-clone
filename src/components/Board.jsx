import React, { useState } from "react";
import List from "./List";

export default function Board() {
    // let [lists, setLists] = useState(["To Do", "In Progress", "Done"])

    const [lists, setLists] = useState([
        { id: 1, title: "To Do" },
        { id: 2, title: "In Progress" },
        { id: 3, title: "Done" },
    ]);

    let [newListTitle, setNewListTitle] = useState('')

    let addlist = () => {
        if (newListTitle.trim() === '') return
        setLists(prev => [...prev, { id: Date.now(), title: newListTitle }])
        setNewListTitle('')
    }

    const deleteList = (id) => {
        setLists(prev => prev.filter(list => list.id !== id));
    };
    // const deleteList = (indexToDelete) => {
    //     setLists(lists.filter((_, index) => index !== indexToDelete));
    // };

    return (
        <div className="board">
            {lists.map((list) => (
                // (title, index)

                <div key={list.id} className="list-wrapper">
                    <List id={list.id} title={list.title} onDelete={deleteList} />
                    {/* <button className="delete-list-btn" onClick={() => deleteList(index)}>X</button> */}
                </div>
            ))}
            <div className="add-list">
                <input
                    type="text"
                    placeholder="New list"
                    value={newListTitle}
                    onChange={(e) => setNewListTitle(e.target.value)}
                />
                <button onClick={addlist}>+ Add a list</button>
            </div>

        </div>
    )
}