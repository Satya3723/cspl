import React, { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase";
import { toast } from "react-toastify";

export default function AddVideo({ courseId, topicId, onAdded }) {
  const [title, setTitle] = useState("");
  const [youtubeUrl, setYoutubeUrl] = useState("");

  if (!courseId || !topicId) return <p>Please select course and topic first.</p>;

  const handleAdd = async () => {
    if (!title.trim() || !youtubeUrl.trim()) {
      toast.error("Please enter both title and YouTube URL");
      return;
    }

    try {
      await addDoc(collection(db, "courses", courseId, "topics", topicId, "videos"), {
        title,
        youtubeUrl,
      });
      toast.success("Video added successfully!");
      setTitle("");
      setYoutubeUrl("");
      if (onAdded) onAdded();
    } catch (error) {
      toast.error("Failed to add video: " + error.message);
    }
  };

  return (
    <div>
      <input
        value={title}
        placeholder="Video Title"
        onChange={e => setTitle(e.target.value)}
      />
      <input
        value={youtubeUrl}
        placeholder="YouTube URL"
        onChange={e => setYoutubeUrl(e.target.value)}
      />
      <button onClick={handleAdd}>Add Video</button>
    </div>
  );
}
