import { useState } from "react";
import { useCourseStore } from "../store/CourseStore";

const courseData: Record<string, { name: string; teacher: string }> = {
  "10301211": { name: "คณิตศาสตร์สำหรับวิทยาการคอมพิวเตอร์", teacher: "อาจารย์ ดร.พยุงศักดิ์ เกษมสำราญ" },
  "10301222": { name: "โครงสร้างข้อมูลและอัลกอริทึม", teacher: "ผู้ช่วยศาสตราจารย์ ดร.ปวีณ เขื่อนแก้ว" },
  "10301223": { name: "ฐานข้อมูลโครงสร้างเชิงสัมพันธ์", teacher: "อาจารย์อรรถวิท ชังคมานนท์" },
  "10301225": { name: "วิศวกรรมซอฟต์แวร์", teacher: "ผู้ช่วยศาสตราจารย์ ดร.สมนึก สินธุปวน" },
  "10301231": { name: "เว็บเทคโนโลยี", teacher: "อาจารย์อรรถวิท ชังคมานนท์" },
  "10700313": { name: "ภาษาอังกฤษเชิงวิทยาศาสตร์และนวัตกรรม", teacher: "อาจารย์กนกวรรณ สัมพันธ์" },
};

const CourseForm = () => {
  const addCourse = useCourseStore((s) => s.addCourse);
  const removeCourse = useCourseStore((s) => s.removeCourse);

  const [form, setForm] = useState({
    code: "",
    name: "",
    teacher: "",
    grade: "A",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;

    if (name === "code") {
      const found = courseData[value];
      if (found) {
        setForm((prev) => ({
          ...prev,
          code: value,
          name: found.name,
          teacher: found.teacher,
        }));
        return;
      }
    }

    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleAdd = () => {
    if (!form.code.trim() || !form.name.trim()) return;
    addCourse({ ...form });
    setForm({ code: "", name: "", teacher: "", grade: "A" });
  };

  const handleRemove = () => {
    if (!form.code.trim()) return;
    removeCourse(form.code); 
    setForm({ code: "", name: "", teacher: "", grade: "A" });
  };

  return (
    <div style={{ backgroundColor: "#fff", padding: 24, borderRadius: 12, boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}>
      <h2 style={{ fontWeight: 600, fontSize: 24, marginBottom: 20, borderBottom: "2px solid #ddd", paddingBottom: 6 }}>
        รายวิชา
      </h2>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px 20px", marginBottom: 20 }}>
        <input
          name="code"
          placeholder="รหัสวิชา"
          value={form.code}
          onChange={handleChange}
          style={inputStyle}
        />
        <input
          name="name"
          placeholder="รายชื่อวิชา"
          value={form.name}
          onChange={handleChange}
          style={inputStyle}
        />
        <input
          name="teacher"
          placeholder="อาจารย์ผู้สอน"
          value={form.teacher}
          onChange={handleChange}
          style={inputStyle}
        />
        <select
          name="grade"
          value={form.grade}
          onChange={handleChange}
          style={{ ...inputStyle, paddingRight: 12 }}
        >
          <option>A</option>
          <option>B+</option>
          <option>B</option>
          <option>C+</option>
          <option>C</option>
          <option>D+</option>
          <option>D</option>
          <option>F</option>
          <option>W</option>
        </select>
      </div>

      <div style={{ display: "flex", gap: "12px" }}>
        <button onClick={handleAdd} style={buttonStyle}>
          เพิ่มรายวิชา
        </button>
      </div>
    </div>
  );
};

const inputStyle: React.CSSProperties = {
  padding: "10px 14px",
  fontSize: 16,
  borderRadius: 8,
  border: "1.5px solid #cbd5e1",
  outline: "none",
  backgroundColor: "#fff",
  color: "#000",
};

const buttonStyle: React.CSSProperties = {
  backgroundColor: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: 8,
  padding: "12px 20px",
  fontWeight: 600,
  fontSize: 16,
  cursor: "pointer",
};

export default CourseForm;
