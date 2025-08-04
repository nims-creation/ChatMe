import User from "../models/userSchema.js";
import bcrypt from "bcryptjs";
import jwtToken from "../utils/jwtWebToken.js";


export const userRegister = async (req,res)=>{
    try{
        const {fullname, username, email, password, profilePicture, gender} = req.body;
        const user = await User.findOne({username, email});
        if(user){
            return res.status(409).send({success: false, message: "Username or email already exists"});
        }

        const hashedPassword = await bcrypt.hash(password, 8);
        const profileBoy = profilePicture || `https://avatar.iron.liara.run/public/boy?username=${username}`;
        const profileGirl = profilePicture || `https://avatar.iron.liara.run/public/girl?username=${username}`;

        const newUser = new User({
            fullname,
            username,
            email,
            password: hashedPassword,
            profilePicture: gender === "male" ? profileBoy : profileGirl,
            gender
        })

        if(newUser){
            await newUser.save();
            jwtToken(newUser._id, res);
            return res.status(201).send({
                success: true, 
                message: "User registered successfully",
                user: {
                    id: newUser._id,
                    fullname: newUser.fullname,
                    username: newUser.username,
                    email: newUser.email,
                    profilePicture: newUser.profilePicture
                }
            });
        }else{
            return res.status(500).send({success: false, message: "Failed to register user"});
        }
    }catch(err){
        res.status(500).send({
            success: false, 
            message: err.message
        });
        console.log(err)
    }
}



// Function to handle user login
export const userLogin = async (req, res) =>{
    try{
        const {email, password} = req.body;
        const user = await User.findOne({email});
        if(!user){
            return res.status(404).send({success: false, message: "User not found"});
        }

        const comparePassword = await bcrypt.compareSync(password, user.password || "");
        if(!comparePassword){
            return res.status(401).send({success: false, message: "Invalid credentials"});
        }


        jwtToken(user._id, res);

        res.status(200).send({
                id: user._id,
                fullname: user.fullname,
                username: user.username,
                email: user.email,
                profilePicture: user.profilePicture,
                message: "User logged in successfully"
            })


    }catch(err){
          res.status(500).send({
            success: false, 
            message: err.message
        });
        console.log(err)
    }
}

// Function to handle user logout
export const userLogout = async (req, res) =>{
    try {
        res.cookie("jwt","",{
            maxAge: 0
        })
        res.status(200).send({success: true, message: "User logged out successfully"});
    } catch (error) {
        res.status(500).send({
            success: false, 
            message: error.message
        });
        console.log(error);
    }
}