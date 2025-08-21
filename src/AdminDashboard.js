import React, { useState, useEffect } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "./firebase";
import AddCourse from "./components/AddCourse";
import AddTopic from "./components/AddTopic";
import AddVideo from "./components/AddVideo";
import "./App.css";

export default function AdminDashboard() {
  const [courses, setCourses] = useState([]);
  const [selectedCourseId, setSelectedCourseId] = useState("");
  const [topics, setTopics] = useState([]);
  const [selectedTopicId, setSelectedTopicId] = useState("");

  // Fetch courses
  const fetchCourses = async () => {
    const snapshot = await getDocs(collection(db, "courses"));
    setCourses(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
  };

  // Fetch topics by selected course
  const fetchTopics = async (courseId) => {
    if (!courseId) {
      setTopics([]);
      return;
    }
    const snapshot = await getDocs(collection(db, "courses", courseId, "topics"));
    setTopics(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  useEffect(() => {
    fetchTopics(selectedCourseId);
    setSelectedTopicId("");
  }, [selectedCourseId]);

  return (
    <div className="admin-dashboard">
      <h2>Add Course</h2>
      <AddCourse onAdded={fetchCourses} />

      <h2>Add Topic</h2>
      <select
        value={selectedCourseId}
        onChange={e => setSelectedCourseId(e.target.value)}
      >
        <option value="">Select Course</option>
        {courses.map(c => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </select>
      {selectedCourseId && <AddTopic courseId={selectedCourseId} onAdded={() => fetchTopics(selectedCourseId)} />}

      <h2>Add Video</h2>
      <select
        value={selectedTopicId}
        onChange={e => setSelectedTopicId(e.target.value)}
      >
        <option value="">Select Topic</option>
        {topics.map(t => (
          <option key={t.id} value={t.id}>
            {t.name}
          </option>
        ))}
      </select>
      {selectedCourseId && selectedTopicId && (
        <AddVideo courseId={selectedCourseId} topicId={selectedTopicId} />
      )}
    </div>
  );
}
