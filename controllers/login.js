import signupUser from "../models/signupmodel.js";

const loginuserdata = async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await signupUser.findOne({ email });

        if (!user) {
            console.log("User does not exist");
            return res.status(404).send("User does not exist");
        }

        // Direct plain-text password check (not recommended for production)
        if (user.password !== password) {
            console.log("Password does not match");
            return res.status(401).send("Incorrect password");
        }

        console.log("Login successful");
        // res.render("exam"); // Assuming this renders your dashboard/home page
        setTimeout(() => {
            res.render("exam.ejs");
        }, 3000); // 30 second Ke baad open hoga
        
    } 
    catch (error) {
        console.error("Login error:", error);
        res.status(500).send("Internal Server Error");
    }
};

export default loginuserdata;
