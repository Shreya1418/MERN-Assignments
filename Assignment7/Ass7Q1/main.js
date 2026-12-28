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

/*
async function getAllUsers(){
    try{
        const[rows] = await db.execute("SELECT * FROM users")
        return rows;

    }catch(err)      
    {
       console.log("ERROR",err) 
      throw err;
    }
}
*/

/*
async function getUserByID(user_id){
    try{
        const sql = "SELECT * FROM users WHERE user_id = ? "
        const[rows] = await db.execute(sql,[user_id])
        return rows[0] || null
    }
    catch(err){
        console.log("ERROR:" ,err)
    }
 }
*/

/*
async function getUserByEmail(email){
    try{
        const sql = "SELECT * FROM users WHERE email = ? "
        const[rows] = await db.execute(sql,[email])
        return rows[0] || null
    }
    catch(err){
        console.log("ERROR:" ,err)
    }

}
*/

/*
async function createUser(name, email, password, phone, designation, role) {
    try {
        const sql = 'INSERT INTO users(name,email,password,phone,designation,role) values(?,?,?,?,?,?)';
        const [result] = await db.execute(sql, [name, email, password, phone, designation, role])
        return result.insertId;

    } catch (err) {
        console.log("ERROR:", err)

    }

}
*/
// async function updateUser(user_id, name, phone, designation) {
//     const sql = 'UPDATE users SET name =? ,phone =? ,designation =?  WHERE user_id = ?'
//     const [result] = await db.execute(sql, [name, phone, designation, user_id])
//     return result.affectedRows;

// }

/*
async function updatestatus(user_id, status) {
    try {
        const sql = "UPDATE users SET status = ? WHERE user_id =? ";
        const [result] = await db.execute(sql, [status, user_id])
        return result.affectedRows;
    

    }catch(err){
        console.log("ERROR:" ,err)
    }
 

}
*/
async function deleteUser(user_id) {
    try {
        const sql = "DELETE FROM users WHERE user_id =?";
        const [result] = await db.execute(sql,[user_id]);
        return result.affectedRows

    }catch(err){
        console.log("ERROR:" ,err);
    }
    
}

async function main() {
    try {

        //1.get all users
        // const users= await getAllUsers()
        // console.log(users)

        //2.get user by id

        // const user_id = '2'
        // const user = await getUserByID(user_id)
        // if(user != null)
        //     console.log("Found", user)
        // else
        //     console.log("User Not Found")

        //3.get user by email

        // const email = 'shreya@gmail.com'
        // const user = await getUserByEmail(email)
        // if(user != null)
        //     console.log("Found" , user)
        // else
        //     console.log("User Not Found")

        //4.create a user
        // const id = await createUser('Riya', 'riya12@gmail.com', 'qwerty@!23', '9876542356', 'Developer', 'Staff');
        // console.log("New User Id:", id)

        // 5.update user
        // const updated = await updateUser(1,'Sanika Patil','9876543810' ,'AI Engineer');
        // console.log("Users updated:",updated );

        // 6.update status
        // const stat = await updatestatus(3, 'Active');
        // console.log("New Status", stat);

        //7.delete user by userId

        const del = await deleteUser(3);
        console.log("USer deleted" , del);


    } catch (err) {
        console.log("ERROR:", err);

    } finally {
        // await db.end()
    }

}

main()