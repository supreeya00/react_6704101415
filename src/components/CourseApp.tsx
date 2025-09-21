import CourseForm from "./CourseForm";
import CourseList from "./CourseList";
import CourseDrop from "./CourseDrop";
import { useCourseStore } from "../store/CourseStore";

const CourseApp = () => {
  const gpa = useCourseStore((s) => s.calcGPA());

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f9fafb",
        padding: 20,
        fontFamily: "'Inter', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      }}
    >
      <div
        style={{
          backgroundColor: "#ffffff",
          borderRadius: 12,
          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.05)",
          width: "100%",
          maxWidth: 700,
          padding: 32,
          color: "#334155",
        }}
      >
        <h1
          style={{
            fontFamily: "'Poppins', sans-serif",
            fontSize: 36,
            fontWeight: 700,
            color: "#a00d0dff",
            marginBottom: 24,
            display: "flex",
            alignItems: "center",
            gap: 10,
            letterSpacing: "1.2px",
          }}
        >
          ระบบเพิ่ม-ถอนรายวิชา
        </h1>

        <section style={{ marginBottom: 32 }}>
          <CourseForm />
        </section>

        <section style={{ marginBottom: 32 }}>
          <CourseList />
        </section>

        <section style={{ marginBottom: 32 }}>
          <CourseDrop />
        </section>

        <h2
          style={{
            fontWeight: 600,
            fontSize: 22,
            borderTop: "1px solid #e2e8f0",
            paddingTop: 16,
            color: "#475569",
          }}
        >
          GPA รวม: {gpa.toFixed(2)}
        </h2>
      </div>
    </div>
  );
};

export default CourseApp;
