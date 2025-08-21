import React, { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase";
import { toast } from "react-toastify";

export default function AddCourse({ onAdded }) {
  const [name, setName] = useState("");

  const handleAdd = async () => {
    if (!name.trim()) {
      toast.error("Course name cannot be empty");
      return;
    }
    try {
      await addDoc(collection(db, "courses"), { name });
      toast.success("Course added successfully!");
      setName("");
      if (onAdded) onAdded();
    } catch (error) {
      toast.error("Failed to add course: " + error.message);
    }
  };

  return (
    <div>
      <input
        value={name}
        placeholder="Course Name"
        onChange={e => setName(e.target.value)}
      />
      <button onClick={handleAdd}>Add Course</button>
    </div>
  );
}
