import React, { useState } from "react";
import Card from "./Card";
import Modal from "./Modal";

export default function List({ id, title, onDelete }) {
  let [cards, setCards] = useState([])
  let [newCardText, setNewCardText] = useState('')

  let [isModalOpen, setIsModalOpen] = useState(false)
  let [editTitle, setEditTitle] = useState(title)

  const addCard = () => {
    if (!newCardText.trim()) return
    setCards([...cards, newCardText])
    setNewCardText('')
  }

  const deleteCard = (indexToDelete) => {
    setCards(cards.filter((_, index) => index !== indexToDelete));
  };

  let editCard = (indexToEdit, newText) => {
    let updated = [...cards]
    updated[indexToEdit] = newText
    setCards(updated)
  }

  return (
    <div className="list">
      <div className="list-header">
        <h3>{editTitle}</h3>
        <div className="list-actions">
          <button onClick={() => setIsModalOpen(true)}>✏️ Edit</button>
          <button className="delete-list-btn" onClick={() => onDelete(id)}>X</button>
        </div>
      </div>

      {cards.map((text, index) => (
        <Card
          key={index}
          text={text}
          onDelete={() => deleteCard(index)}
          onEdit={(newText) => editCard(index, newText)}
        />
      ))}

      <input
        type="text"
        placeholder="New card"
        value={newCardText}
        onChange={(e) => setNewCardText(e.target.value)}
      />
      <button onClick={addCard}>+ Add a card</button>
      {/* <Card text='first task' />
            <Card text='second task' />
            <button className="add-card">+ Add a card</button> */}

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        value={editTitle}
        setValue={setEditTitle}
        onSave={() => setIsModalOpen(false)}
      />
    </div>
  )
}