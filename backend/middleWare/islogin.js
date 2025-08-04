import jwt from 'jsonwebtoken';
import user from '../Models/userModel.js';

const isLogin = async (req, res, next) => {
    try{
        const token = req.cookies.jwt;
        console.log(token);

        if(!token) {
            return res.status(401).json({ message: 'Unauthorized access' });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        if(!decoded) {
            return res.status(401).json({ message: 'Invalid token' });
        }

        const user = User.findById(decoded.userid).select('-password');
        if(!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        req.user = user;
        next();
        
    }catch(error){
        console.log('Error in isLogin middleware:', error);
        return res.status(500).json({
            success:false,
            message:error 
        });
        
    }
}

export default isLogin;