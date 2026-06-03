import express from "express";
import fs from "fs";
import cors from "cors";


const port = 8000;
const corsOptions = {
  origin: [
    "http://localhost:5173",
    "http://localhost:3000"
  ],

  methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],

  allowedHeaders: [
    "Content-Type",
    "Authorization",
  ],

  credentials: true,
};



const app = express();

app.use(cors(corsOptions));

app.use(express.json());
//all api's live here
//REST API
//CRUD 
//CREATE - POST - create record
//READ - GET - reads data either
// For single it's get-user/:id, and for multiple it's get-users
//UPDATE - PUT/PATCH -changing - update-user-profile/:id
//DELETE - DELETE - delete single delete-user/:id

const data = fs.readFileSync("./src/resources/students.json", "utf-8");  // reads the mock db. the json file
const users = JSON.parse(data);
const hod_data = fs.readFileSync("./src/resources/hod.json", "utf-8");  // reads the mock db. the json file
const hods = JSON.parse(hod_data);

app.post("/sign-up", (req, res) => {
    const { firstName, lastName, email, password, userId } = req.body; // data coming from the client

    try {

        if(!email.includes('@')) {
            res.json({
                message: "email is not correct",
                status_code: 200
            });
        } 

            const exist = users.find((u) => u.email === email) // check if the email exist in the db
                if(exist){
                    res.json({
                        message: "user already exist",
                        status_code: 200 
                    })
                }
        
                const newId = users.length + 1;
        
                const userData = {
                    id: newId,
                    firstName,
                    lastName,
                    email,
                    password
                } // js object
        
                users.push(userData) // push the new data inside the users array
        
                const finalData = JSON.stringify(
                                    users, null, 
                                    newId
                                ) // stringifying or in plane eng changing all the data into a json string
        
                fs.writeFileSync( 
                    "./src/constant/students.json", 
                    finalData
                ) //this will
        
                res.json({
                    message: "Successfully signed up",
                    status_code: 201
                })
        
            } catch (error) {
                console.log(error)
                res.json({
                    message: "Something went wrong",
                    status_code: 500
                })
            } 
        })
        
        app.get("/profile/:id", (req, res) => {
            /** 
             * the api should return the user details
             */
             console.log (req.params.id)
            const id = req.params.id
        
            // number === string
            // 3 === "3" -  you can compare a string to a number
            // === will check value and type 
                    
            const user = users.find((u) => u.id == Number(id))
          
            if(!user) {
              return  res.json({
                    message: "User does not exist",
                    status_code: 404
                   
                })

            }

                const userData = {
                fn: user.firstName,
                ln: user.lastName,
                email: user.email,
                id: user.id,
                
                
              }
            res.json({
                message: "Successfully",
                status_code: 200,
                data: userData
            })
        
        });
        

        
        // app.post("/login", (req, res) => {
             
        //      const { email, password } = req.body;
        //      const users = JSON.parse(data)
            
        //      const user = users.find((u) => u.email === email) 
             
            
        //         if(!user) {
        //            res.json({
        //                 message: "Login details is invalid",
        //                 status_code: 404
        //             })
        //         }else {
        //              const isHod = user.isHod ? "hod" : "student"
        //                 res.json ({
        //                 message: "success",
        //                 status_code: 200,
        //                 data: {
        //                     user_id: user.id.toString(),
        //                     user_type: isHod
        //             }
                
        //     })    
                    
                    
        // }
                

    app.post("/student-login", (req, res) => {
    //validation
    const {email, password} = req.body
    const user = users.find((u) => u.email == email)
    console.log(user)
  
    if(!user) { //if the user does not exist
        res.json({
            message: "Login details is invalid",
            status_code: 404
        })
    } else { // user exist
        res.json({
            message: "Successfully logged in",
            status_code: 200,
            data: {
                user_id: user.id.toString(), // 1 or 2 or 3 - "1"
                user_type: "student" //true or false as string
            },
        })
    }
    
})

app.post("/hod-login", (req, res) => {
    //validation
    const {email, password} = req.body
    const user = hods.find((u) => u.email == email)
  
    if(!user) { //if the user does not exist
        res.json({
            message: "Login details is invalid",
            status_code: 404
        })
    } else { // user exist
        res.json({
            message: "Successfully logged in",
            status_code: 200,
            data: {
                user_id: user.id.toString(), // 1 or 2 or 3 - "1"
                user_type: "hod" //true or false as string
            },
        })
    }
        
    })
                
            
            /**
             * check if the user exist in the db - email
             * if user does not exist return a message 
             * return res.json - message, code: 200
             * in your FE check if response.status_code = 200 
             * save isAuth to sessionstorage
             * display a sonner saying 
             */
        
            //validation
        
        
            
        
        
        // app.put("/update-profile/:id", (req, res) => {
        //     /**
        //     * fn, ln, email
        //     */
        
    app.put("/update-score/:id", (req, res) => {
    const { student_id, session, semester, score, course_id } = req.body;
    /** 101, 102
     * call the course for that user using
     * student_id, semester, session
     * check if the course that need score update exist in the reg-course
     * if the course exist update the score
     */

    /**
     * Authorization - permission
     */

    const reg_course = reg_courses.find((c) => // get all the registered courses of the student
        c.student_id === student_id &&
        c.session === session &&
        c.semester === semester
    ) //[]

    // if() - return an error msg if course does not exist

    let course = reg_course.courses_offered.find((c) => c.course_id === course_id) // get the course that we want to change the score
  
    // if() - return an error msg if course does not exist

    course.score = score;

    const finalData = JSON.stringify(
        reg_course, null
    )

    fs.writeFileSync( 
        "./src/constant/reg_course.json", 
        finalData
    )

    res.json({
        message: "Successfully updated score",
        status_code: 200
    })

})

app.get("/get-students/:id", (req, res) => {
    /**
     * get id from params
     * check if hod
     * use the user's dept field to fetch the students in the dept
     * return all the student of the dept
     */

    const id = req.params.id

    if(!id) {
        res.json({
            message: "Please provide user id."
        })
    }

    const hod = checkIfHod(Number(id))

    if(!hod) {
        res.json({
            message: "You are authorized"
        })
    }

    const students = users
        .filter(u => u.dept === hod.dept)
        .map(u => ({
            student_id: u.student_id,
            fn: u.firstName,
            ln: u.lastName,
            id: u.id,
            dept: u.dept,
            email: u.email
        }));

    res.json({
        message: 'Successful!!',
        data: students
    })

})
        
    
        
        app.delete("/delete-profile/:id", (req, res) => {
            //
        
            users.filter((u) => u.
        
        
        
        
        
            id != id) //it will return an array of data without the provided
        
        });

        const checkIfHod = (id) => {
    /** 
     * get the user id from params
     * check if the user with the id exist in users db
     * check if the user is hod
     */

    const user = hods.find(u => u.id === id && u.isHod === true)

    if(!user) {
        return null;
    }

    if(!user.isHod) {
        return null;
    }

    return user
}
        
        
        
        
        
        // const response = axios.post('localhost:8000/login', {
            //    email: email,
            //    password: password
            //  })
            // {message: "successful", status_code: 200, data: {}}


app.listen(port, () =>{
    console.log(`server is running on port: ${port}`)
})