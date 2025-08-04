import express from 'express';
import { sendMessage } from '../RoutController/messageRoutController.js';
import isLogin from '../middleWare/islogin.js';

const router = express.Router();

router.post('/send/:id',isLogin,sendMessage);

export default router;
