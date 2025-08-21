import React, { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase";
import { toast } from "react-toastify";

export default function AddTopic({ courseId, onAdded }) {
  const [name, setName] = useState("");

  if (!courseId) return <p>Please select a course first.</p>;

  const handleAdd = async () => {
    if (!name.trim()) {
      toast.error("Topic name cannot be empty");
      return;
    }
    try {
      await addDoc(collection(db, "courses", courseId, "topics"), { name });
      toast.success("Topic added successfully!");
      setName("");
      if (onAdded) onAdded();
    } catch (error) {
      toast.error("Failed to add topic: " + error.message);
    }
  };

  return (
    <div>
      <input
        value={name}
        placeholder="Topic Name"
        onChange={e => setName(e.target.value)}
      />
      <button onClick={handleAdd}>Add Topic</button>
    </div>
  );
}
