import React, { useState } from "react";
import Modal from "./Modal";

export default function Card({ text, onDelete, onEdit }) {
  let [isModalOpen, setIsModalOpen] = useState(false)
  let [editText, setEditText] = useState(text)

  let handleSave = () => {
    onEdit(editText)
    setIsModalOpen(false)
  }

  return (
    <div className="card">
      <span>{text}</span>
      <div className="card-buttons">
        <button className="delete-btn" onClick={onDelete}>X</button>
        <button className="edit-btn" onClick={() => setIsModalOpen(true)}>✏️</button>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        value={editText}
        setValue={setEditText}
        onSave={handleSave}
      />
    </div>
  )
}