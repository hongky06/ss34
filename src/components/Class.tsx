import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addStudent,
  deleteStudent,
  searchStudent,
  type Student,
} from "../store/reducers/Student";
import type { AppDispatch } from "../store/Store";
import search from "antd/es/transfer/search";

export default function Class() {
  const students = useSelector((state: any) => state.student);
  console.log(students);
  const [id, setid] = useState(students.length + 1);
  const [name, setname] = useState("");
  const [age, setAge] = useState<number>(0);

  const [gender, setGender] = useState<"Nam" | "Nữ">("Nam");

  const [birthday, setbirthday] = useState("");
  const [birthplace, setbirthplace] = useState("");
  const [address, setaddress] = useState("");
  const [searchText, setSearchText] = useState("");

  const dispatch = useDispatch<AppDispatch>();
  const handleSubmit = () => {
    const newStudent = {
      id,
      name,
      age,
      gender,
      birthday,
      birthplace,
      address,
    };
    dispatch(addStudent(newStudent));

    console.log("Dữ liệu sinh viên:", newStudent);
    // Ở đây bạn có thể dispatch để thêm vào redux store
    // dispatch(themSinhVien(newStudent))
  };
  return (
    <div style={{ display: "flex", gap: 50 }}>
      <div
        style={{
          maxWidth: "900px",
          margin: "30px auto",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div style={{ display: "flex", gap: "10px", marginBottom: "15px" }}>
          <button
            style={{
              padding: "6px 12px",
              border: "none",
              background: "#007bff",
              color: "#fff",
              cursor: "pointer",
            }}
          >
            THÊM MỚI SINH VIÊN
          </button>

          <input
            type="text"
            placeholder="Search Here"
            style={{ flex: 1, padding: "6px" }}
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />

          <button
            style={{
              padding: "6px 12px",
              border: "none",
              background: "#007bff",
              color: "#fff",
              cursor: "pointer",
            }}
            onClick={() => dispatch(searchStudent(searchText))}
          >
            TÌM KIẾM
          </button>

          <button
            style={{
              padding: "6px 12px",
              border: "none",
              background: "#6c757d",
              color: "#fff",
              cursor: "pointer",
            }}
          >
            SẮP XẾP
          </button>
        </div>

        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th
                style={{
                  borderBottom: "1px solid #ddd",
                  padding: "10px",
                  textAlign: "center",
                }}
              >
                #
              </th>
              <th
                style={{
                  borderBottom: "1px solid #ddd",
                  padding: "10px",
                  textAlign: "center",
                }}
              >
                Mã sinh viên
              </th>
              <th
                style={{
                  borderBottom: "1px solid #ddd",
                  padding: "10px",
                  textAlign: "center",
                }}
              >
                Tên sinh viên
              </th>
              <th
                style={{
                  borderBottom: "1px solid #ddd",
                  padding: "10px",
                  textAlign: "center",
                }}
              >
                Tuổi
              </th>
              <th
                style={{
                  borderBottom: "1px solid #ddd",
                  padding: "10px",
                  textAlign: "center",
                }}
              >
                Giới tính
              </th>
              <th
                style={{
                  borderBottom: "1px solid #ddd",
                  padding: "10px",
                  textAlign: "center",
                }}
              >
                Hành động
              </th>
            </tr>
          </thead>
          <tbody>
            {students.map((item: any, index: number) => (
              <tr key={item.id}>
                <td
                  style={{
                    borderBottom: "1px solid #ddd",
                    padding: "10px",
                    textAlign: "center",
                  }}
                >
                  {index + 1}
                </td>
                <td
                  style={{
                    borderBottom: "1px solid #ddd",
                    padding: "10px",
                    textAlign: "center",
                  }}
                >
                  {item.id}
                </td>
                <td
                  style={{
                    borderBottom: "1px solid #ddd",
                    padding: "10px",
                    textAlign: "center",
                  }}
                >
                  {item.name}
                </td>
                <td
                  style={{
                    borderBottom: "1px solid #ddd",
                    padding: "10px",
                    textAlign: "center",
                  }}
                >
                  {item.age}
                </td>
                <td
                  style={{
                    borderBottom: "1px solid #ddd",
                    padding: "10px",
                    textAlign: "center",
                  }}
                >
                  {item.gender}
                </td>
                <td
                  style={{
                    borderBottom: "1px solid #ddd",
                    padding: "10px",
                    textAlign: "center",
                  }}
                >
                  <button
                    style={{
                      padding: "6px 12px",
                      background: "#dc3545",
                      color: "#fff",
                      marginRight: "5px",
                      border: "none",
                    }}
                  >
                    XEM
                  </button>
                  <button
                    style={{
                      padding: "6px 12px",
                      background: "#fd7e14",
                      color: "#fff",
                      marginRight: "5px",
                      border: "none",
                    }}
                  >
                    SỬA
                  </button>
                  <button
                    style={{
                      padding: "6px 12px",
                      background: "#28a745",
                      color: "#fff",
                      border: "none",
                    }}
                    onClick={() => dispatch(deleteStudent(item.id))}
                  >
                    XÓA
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ----------------------------------------------------------------------- */}
      <div
        style={{
          maxWidth: "400px",
          margin: "20px auto",
          padding: "20px",
          border: "1px solid #ccc",
          borderRadius: "8px",
          boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <h3 style={{ marginBottom: "15px" }}>Thông Tin Sinh Viên</h3>

        <input
          type="text"
          placeholder="Mã sinh viên"
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "10px",
            border: "1px solid #ddd",
            borderRadius: "5px",
          }}
        />

        <input
          type="text"
          placeholder="Tên sinh viên"
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "10px",
            border: "1px solid #ddd",
            borderRadius: "5px",
          }}
          value={name}
          onChange={(e) => setname(e.target.value)}
        />

        <input
          type="number"
          placeholder="Tuổi"
          defaultValue={0}
          value={age}
          onChange={(e) => setAge(Number(e.target.value))}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "10px",
            border: "1px solid #ddd",
            borderRadius: "5px",
          }}
        />

        <select
          value={gender}
          onChange={(e) => setGender(e.target.value as "Nam" | "Nữ")}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "10px",
            border: "1px solid #ddd",
            borderRadius: "5px",
          }}
        >
          <option>Nam</option>
          <option>Nữ</option>
        </select>

        <input
          type="date"
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "10px",
            border: "1px solid #ddd",
            borderRadius: "5px",
          }}
          value={birthday}
          onChange={(e) => setbirthday(e.target.value)}
        />

        <input
          type="text"
          placeholder="Nơi sinh"
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "10px",
            border: "1px solid #ddd",
            borderRadius: "5px",
          }}
          value={birthplace}
          onChange={(e) => setbirthplace(e.target.value)}
        />

        <input
          type="text"
          placeholder="Địa chỉ"
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "10px",
            border: "1px solid #ddd",
            borderRadius: "5px",
          }}
          value={address}
          onChange={(e) => setaddress(e.target.value)}
        />

        <button
          style={{
            width: "100%",
            padding: "10px",
            background: "#007bff",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            fontSize: "16px",
            marginTop: "10px",
          }}
          onClick={handleSubmit}
        >
          SUBMIT
        </button>
      </div>
    </div>
  );
}
