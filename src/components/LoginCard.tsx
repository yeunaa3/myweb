import React, { useState, useEffect } from "react";
import { Eye, Edit, Trash } from "lucide-react";

interface UserInfo {
  _id?: string;
  name: string;
  email: string;
  joined: string;
}

const LoginCard: React.FC = () => {
  const [users, setUsers] = useState<UserInfo[]>([]);
  const [selectedUser, setSelectedUser] = useState<UserInfo | null>(null);
  const [mode, setMode] = useState<"add" | "view" | "edit">("add");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  // Load user từ localStorage
  useEffect(() => {
    const stored = localStorage.getItem("users");
    if (stored) {
      setUsers(JSON.parse(stored));
    }
  }, []);

  // Lưu users vào localStorage mỗi khi thay đổi
  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  // Thêm user
  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const newUser: UserInfo = {
      _id: Date.now().toString(), // tạm dùng timestamp làm id
      name,
      email,
      joined: new Date().toLocaleString(),
    };
    setUsers([...users, newUser]);
    resetForm();
  };

  // Cập nhật user
  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedUser?._id) return;
    const updated = users.map((u) =>
      u._id === selectedUser._id ? { ...u, name, email } : u
    );
    setUsers(updated);
    resetForm();
  };

  // Xóa user
  const handleDelete = (id?: string) => {
    if (!id) return;
    if (window.confirm("Bạn có chắc muốn xóa user này?")) {
      setUsers(users.filter((u) => u._id !== id));
      resetForm();
    }
  };

  const resetForm = () => {
    setSelectedUser(null);
    setMode("add");
    setName("");
    setEmail("");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-purple-100">
      <div className="w-[1000px] h-[520px] bg-white rounded-2xl shadow-lg flex overflow-hidden">
        {/* Form bên trái */}
        <div className="w-1/2 p-10 flex flex-col justify-center">
          <h2 className="text-3xl font-bold text-purple-600 mb-6">
            {mode === "add" && "Add User"}
            {mode === "view" && "View User"}
            {mode === "edit" && "Edit User"}
          </h2>

          <form
            onSubmit={mode === "edit" ? handleUpdate : handleAdd}
            className="flex flex-col space-y-4"
          >
            <div>
              <label className="block text-gray-600 text-sm mb-1">Email</label>
              <input
                type="email"
                value={email}
                disabled={mode === "view"}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Nhập email..."
                className="w-full border p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-400"
                required
              />
            </div>

            <div>
              <label className="block text-gray-600 text-sm mb-1">Name</label>
              <input
                type="text"
                value={name}
                disabled={mode === "view"}
                onChange={(e) => setName(e.target.value)}
                placeholder="Nhập tên..."
                className="w-full border p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-400"
                required
              />
            </div>

            {mode !== "view" && (
              <button
                type="submit"
                className="mt-2 bg-purple-500 text-white py-3 rounded-md hover:bg-purple-600 transition"
              >
                {mode === "edit" ? "Update" : "Submit"}
              </button>
            )}

            {mode !== "add" && (
              <button
                type="button"
                onClick={resetForm}
                className="mt-2 bg-gray-300 text-black py-3 rounded-md hover:bg-gray-400 transition"
              >
                Back
              </button>
            )}
          </form>
        </div>

        {/* List user bên phải */}
        <div className="w-1/2 bg-gradient-to-tr from-purple-500 to-pink-400 p-6 text-white flex flex-col">
          <h2 className="text-2xl font-semibold mb-4">Danh sách User</h2>

          <div className="flex-1 overflow-y-auto space-y-3 pr-2">
            {users.map((user) => (
              <div
                key={user._id}
                className="bg-white text-black rounded-md p-3 flex justify-between items-center"
              >
                <div>
                  <p className="font-medium">{user.name}</p>
                  <p className="text-sm text-gray-600">{user.email}</p>
                  <p className="text-xs text-gray-400">{user.joined}</p>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => {
                      setSelectedUser(user);
                      setMode("view");
                      setName(user.name);
                      setEmail(user.email);
                    }}
                    className="text-purple-600 hover:text-purple-800"
                  >
                    <Eye size={20} />
                  </button>
                  <button
                    onClick={() => {
                      setSelectedUser(user);
                      setMode("edit");
                      setName(user.name);
                      setEmail(user.email);
                    }}
                    className="text-green-600 hover:text-green-800"
                  >
                    <Edit size={20} />
                  </button>
                  <button
                    onClick={() => handleDelete(user._id)}
                    className="text-red-600 hover:text-red-800"
                  >
                    <Trash size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginCard;
