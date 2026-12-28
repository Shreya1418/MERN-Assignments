const mysql = require('mysql2/promise')
const dotenv = require('dotenv')
dotenv.config()

const db = mysql.createPool({

    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    port: process.env.DB_PORT || 3306,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_APPDB,
    connectionLimit: 10,
    waitForConnections: true
});

async function getAllCourses() {
    try {
        const [rows] = await db.execute("SELECT * FROM courses");
        return rows;

    } catch (err) {
        console.log("ERROR:", err)
    }

}

async function getUserByID(course_id) {
    try {
        const sql = "SELECT * FROM courses WHERE course_id = ? ";
        const [rows] = await db.execute(sql, [course_id]);
        return rows[0] || null;


    } catch (err) {
        console.log("ERROR:", err)
    }
}
async function createCourse(course_Name, description, start_Date, end_Date, total_PlannedHours) {
    try {
        "INSERT INTO courses(courseName, description, startDate,endDate, totalPlannedHours) values('Web Programming',)"
    } catch (err) {
        console.log("ERROR:", err)
    }

}
// 3. Create new course
async function createCourse(
    course_name, description, start_date, end_date, total_planned_hours
) {
    const [result] = await db.query(
        `INSERT INTO courses
        (course_name, description, start_date, end_date, total_planned_hours)
        VALUES (?, ?, ?, ?, ?)`,
        [course_name, description, start_date, end_date, total_planned_hours]
    );
    return result.insertId;
}

// 4. Update course
async function updateCourse(
    course_id, course_name, description, start_date, end_date, total_planned_hours
) {
    const [result] = await db.query(
        `UPDATE courses SET
        course_name = ?, description = ?, start_date = ?,
        end_date = ?, total_planned_hours = ?
        WHERE course_id = ?`,
        [course_name, description, start_date, end_date, total_planned_hours, course_id]
    );
    return result.affectedRows;
}

// 5. Update course status
async function updateCourseStatus(course_id, status) {
    const [result] = await db.query(
        'UPDATE courses SET status = ? WHERE course_id = ?',
        [status, course_id]
    );
    return result.affectedRows;
}

// 6. Delete course
async function deleteCourse(course_id) {
    const [result] = await db.query(
        'DELETE FROM courses WHERE course_id = ?',
        [course_id]
    );
    return result.affectedRows;
}

// 7. Get courses by status
async function getCoursesByStatus(status) {
    const [rows] = await db.query(
        'SELECT * FROM courses WHERE status = ?',
        [status]
    );
    return rows;
}

async function main() {
    try {
        // 1. Get all courses
        const courses = await getAllCourses();
        console.log("All Courses:", courses);

        // 2. Get course by ID
        const course = await getCourseById(1);
        console.log("Course by ID:", course);

        // 3. Create new course
        const newCourseId = await createCourse(
            "Python",
            "Python Programming",
            "2026-12-25",
            "2027-02-25",
            120
        );
        console.log("New Course ID:", newCourseId);

        // 4. Update course
        const updatedRows = await updateCourse(
            newCourseId,
            "Advanced Python",
            "Advanced Python Programming",
            "2026-12-25",
            "2027-03-25",
            150
        );
        console.log("Updated Rows:", updatedRows);

        // 5. Update course status
        const statusRows = await updateCourseStatus(
            newCourseId, "COMPLETED"
        );
        console.log("Status Updated Rows:", statusRows);

        // 6. Get courses by status
        const statusCourses = await getCoursesByStatus("COMPLETED");
        console.log("Completed Courses:", statusCourses);

        // 7. Delete course
        const deletedRows = await deleteCourse(newCourseId);
        console.log("Deleted Rows:", deletedRows);

    } catch (error) {
        console.log("Error:", error.message);
    } finally {
        await db.end();
    }
}

main();