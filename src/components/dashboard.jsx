import React, { useState, useEffect } from "react";
import { db } from "../firebase"; 
import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("events");
  const [events, setEvents] = useState([]);
  const [registrations, setRegistrations] = useState([]);

  // Event form state
  const [eventData, setEventData] = useState({
    title: "",
    date: "",
    time: "",
    location: "",
    description: "",
  });
  const [editingId, setEditingId] = useState(null);

  // Fetch events
  const fetchEvents = async () => {
    const querySnapshot = await getDocs(collection(db, "events"));
    const eventsList = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    setEvents(eventsList);
  };

  // Fetch registrations (instead of "users")
  const fetchRegistrations = async () => {
    const querySnapshot = await getDocs(collection(db, "registrations"));
    const regList = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    setRegistrations(regList);
  };

  useEffect(() => {
    fetchEvents();
    fetchRegistrations();
  }, []);

  // Handle form change
  const handleChange = (e) => {
    setEventData({ ...eventData, [e.target.name]: e.target.value });
  };

  // Add or update event
  const handleSaveEvent = async (e) => {
    e.preventDefault();
    if (editingId) {
      const eventRef = doc(db, "events", editingId);
      await updateDoc(eventRef, eventData);
      setEditingId(null);
    } else {
      await addDoc(collection(db, "events"), eventData);
    }
    setEventData({ title: "", date: "", time: "", location: "", description: "" });
    fetchEvents();
  };

  // Edit event
  const handleEdit = (event) => {
    setEventData(event);
    setEditingId(event.id);
  };

  // Delete event
  const handleDelete = async (id) => {
    await deleteDoc(doc(db, "events", id));
    fetchEvents();
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold text-[#BA727D] mb-6">Admin Dashboard</h2>

      {/* Tabs */}
      <div className="flex gap-4 mb-6">
        <button
          onClick={() => setActiveTab("events")}
          className={`px-4 py-2 rounded-lg ${
            activeTab === "events" ? "bg-[#BA727D] text-white" : "bg-gray-200"
          }`}
        >
          Manage Events
        </button>
        <button
          onClick={() => setActiveTab("users")}
          className={`px-4 py-2 rounded-lg ${
            activeTab === "users" ? "bg-[#BA727D] text-white" : "bg-gray-200"
          }`}
        >
          View Users
        </button>
      </div>

      {/* Manage Events */}
      {activeTab === "events" && (
        <div>
          <form onSubmit={handleSaveEvent} className="space-y-4 mb-6">
            <input
              type="text"
              name="title"
              placeholder="Event Title"
              value={eventData.title}
              onChange={handleChange}
              className="w-full border p-2 rounded"
              required
            />
            <input
              type="date"
              name="date"
              value={eventData.date}
              onChange={handleChange}
              className="w-full border p-2 rounded"
              required
            />
            <input
              type="time"
              name="time"
              value={eventData.time}
              onChange={handleChange}
              className="w-full border p-2 rounded"
              required
            />
            <input
              type="text"
              name="location"
              placeholder="Location"
              value={eventData.location}
              onChange={handleChange}
              className="w-full border p-2 rounded"
              required
            />
            <textarea
              name="description"
              placeholder="Description"
              value={eventData.description}
              onChange={handleChange}
              className="w-full border p-2 rounded"
              required
            />

            <button
              type="submit"
              className="w-full bg-[#BA727D] text-white py-2 rounded-lg hover:bg-[#8e5360]"
            >
              {editingId ? "Update Event" : "Add Event"}
            </button>
          </form>

          {/* Events List */}
          <div className="grid gap-4">
            {events.map((event) => (
              <div
                key={event.id}
                className="p-4 border rounded-lg shadow flex justify-between items-center"
              >
                <div>
                  <h3 className="font-bold">{event.title}</h3>
                  <p>
                    {event.date} at {event.time} - {event.location}
                  </p>
                  <p>{event.description}</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(event)}
                    className="px-3 py-1 bg-blue-500 text-white rounded"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(event.id)}
                    className="px-3 py-1 bg-red-500 text-white rounded"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* View Users */}
      {activeTab === "users" && (
        <div className="grid gap-4">
          {registrations.length > 0 ? (
            registrations.map((user) => (
              <div
                key={user.id}
                className="p-4 border rounded-lg shadow bg-gray-50"
              >
                <h3 className="font-bold">{user.name}</h3>
                <p>Email: {user.email}</p>
                <p>Phone: {user.phone}</p>
                <p>Registered Event: {user.eventTitle}</p>
              </div>
            ))
          ) : (
            <p>No registered users found.</p>
          )}
        </div>
      )}
    </div>
  );
};

export default Dashboard;


