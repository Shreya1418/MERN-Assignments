const mysql = require("mysql2/promise");
const dotenv = require("dotenv");

dotenv.config();

const db = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_APPDB,
    connectionLimit: 10,
    waitForConnections: true
});

// 1. Get all modules
async function getAllModules() {
    const [rows] = await db.query('SELECT * FROM modules');
    return rows;
}

// 2. Get module by ID
async function getModuleById(module_id) {
    const [rows] = await db.query(
        'SELECT * FROM modules WHERE module_id = ?',
        [module_id]
    );
    return rows[0] || null;
}

// 3. Get modules by course
async function getModulesByCourse(course_id) {
    const [rows] = await db.query(
        'SELECT * FROM modules WHERE course_id = ?',
        [course_id]
    );
    return rows;
}

// 4. Create new module
async function createModule(
    course_id, module_name, description, planned_hours
) {
    const [result] = await db.query(
        `INSERT INTO modules
        (course_id, module_name, description, planned_hours)
        VALUES (?, ?, ?, ?)`,
        [course_id, module_name, description, planned_hours]
    );
    return result.insertId;
}

// 5. Update module
async function updateModule(
    module_id, module_name, description, planned_hours
) {
    const [result] = await db.query(
        `UPDATE modules SET
        module_name = ?, description = ?, planned_hours = ?
        WHERE module_id = ?`,
        [module_name, description, planned_hours, module_id]
    );
    return result.affectedRows;
}

// 6. Update module status
async function updateModuleStatus(module_id, status) {
    const [result] = await db.query(
        'UPDATE modules SET status = ? WHERE module_id = ?',
        [status, module_id]
    );
    return result.affectedRows;
}

// 7. Delete module
async function deleteModule(module_id) {
    const [result] = await db.query(
        'DELETE FROM modules WHERE module_id = ?',
        [module_id]
    );
    return result.affectedRows;
}

// main function
async function main() {
    try {
        // Course ID from courses table
        const course_id = 1;

        // 1. Create new module
        const newModuleId = await createModule(
            course_id,
            "HTML Basics",
            "Introduction to HTML",
            20
        );
        console.log("New Module ID:", newModuleId);

        // 2. Get all modules
        const modules = await getAllModules();
        console.log("All Modules:", modules);

        // 3. Get module by ID
        const module = await getModuleById(newModuleId);
        console.log("Module by ID:", module);

        // 4. Get modules by course
        const courseModules = await getModulesByCourse(course_id);
        console.log("Modules by Course:", courseModules);

        // 5. Update module
        const updatedRows = await updateModule(
            newModuleId,
            "Advanced HTML",
            "Advanced HTML Programming",
            30
        );
        console.log("Updated Rows:", updatedRows);

        // 6. Update module status
        const statusRows = await updateModuleStatus(
            newModuleId, "COMPLETED"
        );
        console.log("Status Updated Rows:", statusRows);

        // 7. Delete module
        const deletedRows = await deleteModule(newModuleId);
        console.log("Deleted Rows:", deletedRows);

    } catch (error) {
        console.log("Error:", error.message);
    } finally {
        await db.end();
    }
}

main();