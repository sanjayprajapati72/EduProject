
// ✅ controllers/signupController.js

// 


import signupUser from "../models/signupmodel.js";

export const registerUser = async (req, res) => {
    try {
        const { name, email, password, confirmPassword } = req.body;

        // password check
        if (password !== confirmPassword) {
            return res.status(400).send("Password does not match");
        }

        // email check
        const exituser = await signupUser.findOne({ email });
        if (exituser) {
            return res.status(400).send("Email already exists");
        }

        // create new user
        const user_1 = new signupUser({
            full_name: name,
            email,
            password,
            cpassword: confirmPassword
        });

        await user_1.save();

        // if using EJS view engine and "login.ejs" exists in /views
        return res.render("login");

        // 👉 if you don’t have a view engine yet, use:
        // return res.send("User registered successfully");

    } catch (error) {
        console.error("❌ Error in registerUser:", error.message, error.stack);
        return res.status(500).send(error.message); // send real error for debugging
    }
};