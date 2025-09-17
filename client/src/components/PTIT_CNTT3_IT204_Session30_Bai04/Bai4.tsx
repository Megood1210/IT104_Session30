import React, { useEffect, useState } from "react";
import axios from "axios";

type Task = {
  id: number;
  name: string;
  status: boolean;
};

export default function Bai4() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState<Task | null>(null);

  // Lấy dữ liệu từ API
  const fetchTasks = () => {
    axios
      .get<Task[]>("http://localhost:8000/jobs")
      .then((res) => setTasks(res.data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Mở modal khi bấm Xóa
  const handleDeleteClick = (task: Task) => {
    setTaskToDelete(task);
    setShowModal(true);
  };

  // Xác nhận xóa
  const confirmDelete = async () => {
    if (taskToDelete) {
      try {
        await axios.delete(`http://localhost:8000/jobs/${taskToDelete.id}`);
        setShowModal(false);
        setTaskToDelete(null);
        fetchTasks(); // load lại danh sách
      } catch (err) {
        console.error("Lỗi khi xóa:", err);
      }
    }
  };

  // Hủy xóa
  const cancelDelete = () => {
    setShowModal(false);
    setTaskToDelete(null);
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

      {/* Form thêm công việc */}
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
          type="text"
          placeholder="Nhập tên công việc"
          style={{
            width: "100%",
            padding: "10px",
            border: "1px solid #ccc",
            borderRadius: "4px",
            marginBottom: "10px",
          }}
        />
        <button
          style={{
            width: "100%",
            padding: "10px",
            background: "#2563eb",
            color: "#fff",
            fontWeight: "bold",
            border: "none",
            borderRadius: "6px",
          }}
        >
          Thêm công việc
        </button>
      </div>

      {/* Bộ lọc */}
      <div
        style={{
          background: "#fff",
          padding: "10px",
          borderRadius: "6px",
          boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
          marginBottom: "20px",
          display: "flex",
          gap: "10px",
        }}
      >
        <button
          style={{
            flex: 1,
            padding: "8px",
            background: "#2563eb",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
          }}
        >
          Tất cả
        </button>
        <button
          style={{
            flex: 1,
            padding: "8px",
            background: "#fff",
            border: "1px solid #ddd",
            borderRadius: "6px",
          }}
        >
          Hoàn thành
        </button>
        <button
          style={{
            flex: 1,
            padding: "8px",
            background: "#fff",
            border: "1px solid #ddd",
            borderRadius: "6px",
          }}
        >
          Đang thực hiện
        </button>
      </div>

      {/* Danh sách công việc */}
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
            <label
              style={{ display: "flex", alignItems: "center", gap: "8px" }}
            >
              <input
                type="checkbox"
                defaultChecked={task.status}
                style={{
                  accentColor: "#2563eb",
                  width: "16px",
                  height: "16px",
                }}
              />
              <span
                style={{
                  textDecoration: task.status ? "line-through" : "none",
                }}
              >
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
            {/* Header modal */}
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

            {/* Nội dung modal */}
            <div style={{ padding: "15px", textAlign: "center" }}>
              <p>
                Bạn có chắc chắn muốn xóa công việc{" "}
                <b>{taskToDelete.name}</b> không?
              </p>
            </div>

            {/* Footer modal */}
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