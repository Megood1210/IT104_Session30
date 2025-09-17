import React from "react";

export default function Bai2() {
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
      {/* Tiêu đề */}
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
      <div style={{ marginBottom: "20px" }}>
        {[
          { name: "Quét nhà", status: false },
          { name: "Giặt quần áo", status: true },
          { name: "Nấu cơm", status: false },
        ].map((task, i) => (
          <div
            key={i}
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
              <input type="checkbox" defaultChecked={task.status}  
                    style={{
                         accentColor: "#2563eb", 
                         width: "16px",
                         height: "16px",
                    }} />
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
                style={{
                  border: "none",
                  background: "transparent",
                  color: "#ef4444",
                  fontSize: "16px",
                }}
              >
                Xóa
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Nút xóa */}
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
