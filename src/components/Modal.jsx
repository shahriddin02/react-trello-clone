import React from "react";

export default function Modal({ isOpen, onClose, onSave, value, setValue }) {
    if (!isOpen) return null

    return (
        <div className="modal-overlay">
            <div className="modal">
                <h3>Edit text</h3>
                <input
                    type="text"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                />
                <div className="modal-actions">
                    <button onClick={onClose}>Cancel</button>
                    <button onClick={onSave}>Save</button>
                </div>
            </div>
        </div>
    )
}