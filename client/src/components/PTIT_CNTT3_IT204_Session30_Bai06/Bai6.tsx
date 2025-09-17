import React, { useEffect, useRef, useState } from "react";
import axios from "axios";

type Task = {
  id: number;
  name: string;
  status: boolean;
};

export default function Bai6() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState<Task | null>(null);

  const [newTask, setNewTask] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false); // state loading
  const inputRef = useRef<HTMLInputElement>(null);

  // Hàm loading lâu hơn
  const withDelay = (callback: () => void, delay = 1500) => {
    setTimeout(callback, delay);
  };

  const fetchTasks = () => {
    setLoading(true);
    axios
      .get<Task[]>("http://localhost:8000/jobs")
      .then((res) => {
        withDelay(() => {
          setTasks(res.data);
          setLoading(false);
        });
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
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
      setLoading(true);
      try {
        await axios.delete(`http://localhost:8000/jobs/${taskToDelete.id}`);
        setShowModal(false);
        setTaskToDelete(null);
        withDelay(fetchTasks); // load lại danh sách sau delay
      } catch (err) {
        console.error("Lỗi khi xóa:", err);
        setLoading(false);
      }
    }
  };

  const cancelDelete = () => {
    setShowModal(false);
    setTaskToDelete(null);
  };

  const handleAddTask = async () => {
    // Validate
    if (!newTask.trim()) {
      setError("Tên công việc không được để trống");
      return;
    }
    if (
      tasks.some(
        (t) => t.name.toLowerCase() === newTask.trim().toLowerCase()
      )
    ) {
      setError("Tên công việc đã tồn tại");
      return;
    }

    setLoading(true);
    try {
      await axios.post("http://localhost:8000/jobs", {
        name: newTask.trim(),
        status: false,
      });
      setNewTask("");
      setError("");
      withDelay(() => {
        fetchTasks();
        inputRef.current?.focus();
      });
    } catch (err) {
      console.error("Lỗi khi thêm:", err);
      setLoading(false);
    }
  };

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
        position: "relative",
      }}
    >
      {loading && (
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
            zIndex: 1000,
            flexDirection: "column",
            color: "#fff",
          }}
        >
          <div
            style={{
              border: "6px solid #f3f3f3",
              borderTop: "6px solid #999999",
              borderRadius: "50%",
              width: "50px",
              height: "50px",
              animation: "spin 1s linear infinite",
            }}
          ></div>
          <style>
            {`
              @keyframes spin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
              }
            `}
          </style>
        </div>
      )}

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

      <div
        style={{
          marginBottom: "20px",
          maxHeight: "300px",
          overflowY: "auto",
        }}
      >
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
               
                style={{ accentColor: "#2563eb", width: "16px", height: "16px" }}
              />
              <span style={{ textDecoration: task.status ? "line-through" : "none" }}>
                {task.name}
              </span>
            </label>
            <div style={{ display: "flex", gap: "10px" }}>
              <button
                style={{
                  border: "none",
                  background: "transparent",
                  color: "#f59e0b",
                  fontSize: "16px",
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
    </div>
  );
}
