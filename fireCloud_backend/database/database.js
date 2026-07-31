const mysql = require('mysql2');

const conn = mysql.createPool({
  connectionLimit : `${process.env.CONNECTION_LIMIT}`,
  host      :`${process.env.CPHOST}`,
  user      :`${process.env.CPUSER}`,
  password  :`${process.env.CPPASS}`,
  database  :`${process.env.CPDB}`
})
  
function pool(cb){
  // pool.connect((err) => {
  //   if(err){
  //     console.log("database connection status: "+"false" + err)
  //     return
  //   }
  //   console.log("database connection status: "+"true")
  // })
  conn.getConnection((err, connection)=>{
    if(err){
      console.log(err)
    }else{
      cb(connection)
    }
  })
}

module.exports = {
    conn,
    pool
}