import { useCourseStore } from "../store/CourseStore";

const CourseList = () => {
  const { courses, dropCourse } = useCourseStore();

  return (
    <div
      style={{
        backgroundColor: "#fff",
        padding: 20,
        borderRadius: 12,
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        marginTop: 20,
      }}
    >
      <h2
        style={{
          fontWeight: 600,
          fontSize: 20,
          marginBottom: 16,
          borderBottom: "2px solid #ddd",
          paddingBottom: 6,
        }}
      >
        รายวิชาที่ลงทะเบียน
      </h2>

      {courses.length === 0 ? (
        <p style={{ color: "#6b7280" }}>ยังไม่มีรายวิชา</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {courses.map((c, index) => (
            <li
              key={index}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "10px 12px",
                borderBottom: "1px solid #e5e7eb",
              }}
            >
              <span>
                {c.code} - {c.name} | อาจารย์: {c.teacher} | เกรด:{" "}
                <strong>{c.grade}</strong>
              </span>
              <button
                onClick={() => dropCourse(c.code)}
                style={{
                  backgroundColor: "#dc2626",
                  color: "white",
                  border: "none",
                  borderRadius: 6,
                  padding: "6px 12px",
                  cursor: "pointer",
                  fontWeight: 500,
                }}
              >
                ถอน
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default CourseList;
