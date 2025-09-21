import { useCourseStore } from "../store/CourseStore";

const CourseDrop = () => {
  const dropped = useCourseStore((s) => s.dropped);

  return (
    <div
      style={{
        backgroundColor: "#ffffffff", 
        padding: "16px 20px",
        borderRadius: 10,
        boxShadow: "inset 0 0 5px rgba(0,0,0,0.05)",
      }}
    >
      <h2
        style={{
          fontFamily: "'Poppins', sans-serif",
          fontWeight: 600,
          fontSize: 24,
          color: "#971010ff",
          marginBottom: 12,
          borderBottom: "2px solid #bbbbbbff",
          paddingBottom: 6,
        }}
      >
        รายวิชาที่ถอน
      </h2>

      {dropped.length === 0 ? (
        <p style={{ color: "#64748b", fontSize: 12, fontStyle: "italic" }}>
          ยังไม่มีรายวิชาที่ถอน
        </p>
      ) : (
        <ul
          style={{
            listStyleType: "none",
            paddingLeft: 0,
            margin: 0,
          }}
        >
          {dropped.map((c) => (
            <li
              key={c.id}
              style={{
                backgroundColor: "white",
                marginBottom: 10,
                padding: "10px 15px",
                borderRadius: 8,
                boxShadow: "0 2px 8px rgba(37, 99, 235, 0.1)",
                color: "#334155",
                fontSize: 16,
                fontWeight: 500,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span>
                {c.code} - {c.nameTH}
              </span>
              <span
                style={{
                  backgroundColor: "#bfdbfe",
                  color: "#000000ff",
                  padding: "2px 10px",
                  borderRadius: 12,
                  fontWeight: 600,
                  fontSize: 14,
                  minWidth: 70,
                  textAlign: "center",
                }}
              >
                {c.credit} หน่วยกิต
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default CourseDrop;
