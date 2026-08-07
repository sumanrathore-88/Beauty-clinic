"use client";

import { useState } from "react";

import {
  FiPlus,
  FiEdit2,
  FiTrash2,
} from "react-icons/fi";

import styles from "./NotesCard.module.scss";

export default function NotesCard() {
  const [notes, setNotes] = useState([
    {
      id: 1,
      doctor: "Dr. Olivia Grant",
      date: "12 Sep 2028",
      text: "Patient is responding well to laser treatment. Skin irritation has reduced significantly.",
    },
    {
      id: 2,
      doctor: "Dr. David Carter",
      date: "22 Sep 2028",
      text: "Continue moisturizer twice daily and schedule follow-up after two weeks.",
    },
  ]);

  const addNote = () => {
    const text = prompt("Enter doctor's note");

    if (!text) return;

    setNotes((prev) => [
      {
        id: Date.now(),
        doctor: "Dr. Administrator",
        date: new Date().toLocaleDateString(),
        text,
      },
      ...prev,
    ]);
  };

  const editNote = (id) => {
    const current = notes.find((item) => item.id === id);

    if (!current) return;

    const updated = prompt("Edit Note", current.text);

    if (!updated) return;

    setNotes((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, text: updated }
          : item
      )
    );
  };

  const deleteNote = (id) => {
    setNotes((prev) =>
      prev.filter((item) => item.id !== id)
    );
  };

  return (
    <section className={styles.card}>
      <div className={styles.header}>
        <h3>Doctor Notes</h3>

        <button onClick={addNote}>
          <FiPlus />
          Add Note
        </button>
      </div>

      <div className={styles.list}>
        {notes.map((note) => (
          <div
            key={note.id}
            className={styles.note}
          >
            <div className={styles.top}>
              <div>
                <h4>{note.doctor}</h4>
                <span>{note.date}</span>
              </div>

              <div className={styles.actions}>
                <button
                  onClick={() =>
                    editNote(note.id)
                  }
                >
                  <FiEdit2 />
                </button>

                <button
                  onClick={() =>
                    deleteNote(note.id)
                  }
                >
                  <FiTrash2 />
                </button>
              </div>
            </div>

            <p>{note.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}