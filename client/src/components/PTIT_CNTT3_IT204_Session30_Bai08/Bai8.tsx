import React, { useEffect, useRef, useState } from "react";
import axios from "axios";

type Task = {
  id: number;
  name: string;
  status: boolean;
};

export default function Bai8() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState<Task | null>(null);

  const [newTask, setNewTask] = useState("");
  const [error, setError] = useState("");

  const [showCompleteModal, setShowCompleteModal] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editTask, setEditTask] = useState<Task | null>(null);
  const [editName, setEditName] = useState("");
  const [editError, setEditError] = useState("");

  const inputRef = useRef<HTMLInputElement>(null);

  const fetchTasks = () => {
    axios
      .get<Task[]>("http://localhost:8000/jobs")
      .then((res) => setTasks(res.data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleDeleteClick = (task: Task) => {
    setTaskToDelete(task);
    setShowModal(true);
  };

  const confirmDelete = async () => {
    if (taskToDelete) {
      try {
        await axios.delete(`http://localhost:8000/jobs/${taskToDelete.id}`);
        setShowModal(false);
        setTaskToDelete(null);
        fetchTasks();
      } catch (err) {
        console.error("Lỗi khi xóa:", err);
      }
    }
  };

  const cancelDelete = () => {
    setShowModal(false);
    setTaskToDelete(null);
  };

  const handleAddTask = async () => {
    if (!newTask.trim()) {
      setError("Tên công việc không được để trống");
      return;
    }
    if (
      tasks.some(
        (t) => t.name.toLowerCase() === newTask.trim().toLowerCase()
      )
    ) {
      setError("Tên công việc không được trùng");
      return;
    }

    try {
      await axios.post("http://localhost:8000/jobs", {
        name: newTask.trim(),
        status: false,
      });
      setNewTask("");
      setError("");
      fetchTasks();
      inputRef.current?.focus();
    } catch (err) {
      console.error("Lỗi khi thêm:", err);
    }
  };

  const handleEditClick = (task: Task) => {
    setEditTask(task);
    setEditName(task.name);
    setEditError("");
    setEditModalOpen(true);
  };

  const cancelEdit = () => {
    setEditModalOpen(false);
    setEditTask(null);
    setEditError("");
  };

  const confirmEdit = async () => {
    if (!editName.trim()) {
      setEditError("Tên công việc không được để trống");
      return;
    }
    if (
      tasks.some(
        (t) =>
          t.id !== editTask?.id &&
          t.name.toLowerCase() === editName.trim().toLowerCase()
      )
    ) {
      setEditError("Tên công việc không được trùng");
      return;
    }

    try {
      if (editTask) {
        await axios.patch(`http://localhost:8000/jobs/${editTask.id}`, {
          name: editName.trim(),
        });
        setEditModalOpen(false);
        setEditTask(null);
        fetchTasks();
      }
    } catch (err) {
      console.error("Lỗi khi cập nhật:", err);
    }
  };

  const handleToggleStatus = async (task: Task) => {
    try {
      await axios.patch(`http://localhost:8000/jobs/${task.id}`, {
        status: !task.status,
      });
      fetchTasks();
    } catch (err) {
      console.error("Lỗi khi cập nhật:", err);
    }
  };

  // Kiểm tra khi tất cả công việc đều hoàn thành
  useEffect(() => {
    if (tasks.length > 0 && tasks.every((t) => t.status)) {
      setShowCompleteModal(true);
    } else {
      setShowCompleteModal(false);
    }
  }, [tasks]);

  return (
    <div
      style={{
        maxWidth: "500px",
        margin: "20px auto",
        padding: "20px",
        border: "1px solid #ddd",
        borderRadius: "8px",
        backgroundColor: "#fff",
        fontFamily: "sans-serif",
        boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          fontSize: "22px",
          fontWeight: "bold",
          marginBottom: "20px",
        }}
      >
        Quản lý công việc
      </h1>

      <div
        style={{
          background: "#fff",
          padding: "15px",
          borderRadius: "6px",
          boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
          marginBottom: "20px",
        }}
      >
        <input
          ref={inputRef}
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Nhập tên công việc"
          style={{
            width: "100%",
            padding: "10px",
            border: error ? "1px solid red" : "1px solid #ccc",
            borderRadius: "4px",
            marginBottom: "6px",
          }}
        />
        {error && (
          <p style={{ color: "red", fontSize: "14px", marginBottom: "10px" }}>
            {error}
          </p>
        )}
        <button
          onClick={handleAddTask}
          style={{
            width: "100%",
            padding: "10px",
            background: "#2563eb",
            color: "#fff",
            fontWeight: "bold",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Thêm công việc
        </button>
      </div>

      <div style={{ marginBottom: "20px", maxHeight: "300px", overflowY: "auto" }}>
        {tasks.map((task) => (
          <div
            key={task.id}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "10px",
              border: "1px solid #ddd",
              borderRadius: "6px",
              marginBottom: "10px",
              background: "#fff",
            }}
          >
            <label style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <input
                type="checkbox"
                checked={task.status}
                onChange={() => handleToggleStatus(task)}
                style={{
                  accentColor: "#2563eb",
                  width: "16px",
                  height: "16px",
                }}
              />
              <span style={{ textDecoration: task.status ? "line-through" : "none" }}>
                {task.name}
              </span>
            </label>
            <div style={{ display: "flex", gap: "10px" }}>
              <button
                onClick={() => handleEditClick(task)}
                style={{
                  border: "none",
                  background: "transparent",
                  color: "#f59e0b",
                  fontSize: "16px",
                  cursor: "pointer",
                }}
              >
                Sửa
              </button>
              <button
                onClick={() => handleDeleteClick(task)}
                style={{
                  border: "none",
                  background: "transparent",
                  color: "#ef4444",
                  fontSize: "16px",
                  cursor: "pointer",
                }}
              >
                Xóa
              </button>
            </div>
          </div>
        ))}
      </div>

      {showModal && taskToDelete && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              background: "#fff",
              borderRadius: "8px",
              width: "320px",
              boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "10px 15px",
                fontWeight: "bold",
              }}
            >
              <span>Xác nhận</span>
              <button
                onClick={cancelDelete}
                style={{
                  border: "none",
                  background: "transparent",
                  fontSize: "18px",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                ×
              </button>
            </div>
            <div style={{ padding: "15px", textAlign: "center" }}>
              <p>
                Bạn có chắc chắn muốn xóa công việc <b>{taskToDelete.name}</b> không?
              </p>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                gap: "10px",
                padding: "10px 15px",
                borderTop: "1px solid #ddd",
              }}
            >
              <button
                onClick={cancelDelete}
                style={{
                  padding: "6px 12px",
                  border: "1px solid #ccc",
                  background: "white",
                  borderRadius: "4px",
                  cursor: "pointer",
                  fontSize: "14px",
                }}
              >
                Hủy
              </button>
              <button
                onClick={confirmDelete}
                style={{
                  padding: "6px 12px",
                  background: "#ef4444",
                  color: "#fff",
                  border: "none",
                  borderRadius: "4px",
                  cursor: "pointer",
                  fontSize: "14px",
                }}
              >
                Xóa
              </button>
            </div>
          </div>
        </div>
      )}
        <div style={{ display: "flex", gap: "10px" }}>
        <button
          style={{
            flex: 1,
            padding: "10px",
            background: "#ef4444",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            fontWeight: "bold",
          }}
        >
          Xóa công việc hoàn thành
        </button>
        <button
          style={{
            flex: 1,
            padding: "10px",
            background: "#ef4444",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            fontWeight: "bold",
          }}
        >
          Xóa tất cả công việc
        </button>
      </div>

      {editModalOpen && editTask && (
        <div
            style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            }}
        >
            <div
            style={{
                background: "#fff",
                borderRadius: "8px",
                width: "320px",
                boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
                padding: "20px",
            }}
            >
            <div
                style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "15px",
                }}
            >
                <h3 style={{ margin: 0 }}>Sửa công việc</h3>
                <button
                onClick={cancelEdit}
                style={{
                    border: "none",
                    background: "transparent",
                    fontSize: "18px",
                    cursor: "pointer",
                    fontWeight: "bold",
                }}
                >
                ×
                </button>
            </div>

            <input
                type="text"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                style={{
                width: "90%",
                padding: "10px",
                border: editError ? "1px solid red" : "1px solid #ccc",
                borderRadius: "4px",
                marginBottom: "6px",
                }}
            />
            {editError && (
                <p style={{ color: "red", fontSize: "14px", marginBottom: "10px" }}>
                {editError}
                </p>
            )}
            <div
                style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}
            >
                <button
                onClick={cancelEdit}
                style={{
                    padding: "8px 12px",
                    background: "white",
                    border: "1px solid #ccc",
                    borderRadius: "6px",
                    cursor: "pointer",
                }}
                >
                Hủy
                </button>
                <button
                onClick={confirmEdit}
                style={{
                    padding: "8px 12px",
                    background: "#2563eb",
                    color: "#fff",
                    border: "none",
                    borderRadius: "6px",
                    cursor: "pointer",
                }}
                >
                Cập nhật
                </button>
            </div>
            </div>
        </div>
        )}
    </div>
  );
}
