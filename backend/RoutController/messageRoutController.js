import Message from '../models/messageSchema.js';
import Conversation from '../models/conversationSchema.js';

export const sendMessage = async (req, res) => {
    try {
        const { message } = req.body;
        const { id: receiverId } = req.params;
        const senderId = req.user._id;

        // Validate required fields
        if (!message || !message.trim()) {
            return res.status(400).json({ 
                success: false, 
                message: "Message content is required" 
            });
        }

        if (!receiverId) {
            return res.status(400).json({ 
                success: false, 
                message: "Receiver ID is required" 
            });
        }

        let chats = await Conversation.findOne({
            participants: {
                $all: [senderId, receiverId]
            }
        });

        if (!chats) {
            chats = await Conversation.create({
                participants: [senderId, receiverId],
                messages: [] // Initialize messages array
            });
        }

        const newMessages = new Message({
            senderId: senderId,
            receiverId: receiverId,
            messages: message,
            conversationId: chats._id
        });

        if (newMessages) {
            // Ensure messages array exists
            if (!chats.messages) {
                chats.messages = [];
            }
            chats.messages.push(newMessages._id);
        }

        // socket.io functionality 

        await Promise.all([
            newMessages.save(),
            chats.save()
        ]);
        
        res.status(201).json({
            success: true,
            message: "Message sent successfully",
            data: newMessages
        });
    } catch (error) {
        console.error("Error in sendMessage:", error);
        res.status(500).json({ error: "Internal server error" });
    }
}

export const getMessages = async (req, res) => {
    try{
        const{id: receiverId} = req.params;
        const senderId = req.user._conditions._id;

        const chats = await Conversation.findOne({
            participants: {
                $all: [senderId, receiverId]
            }
        }).populate('messages');

        if (!chats) {
            return res.status(404).json({ 
                success: false, 
                message: "No conversation found" 
            });
        }

        const message = chats.messages;
        res.status(200).json({
            success: true,
            message: "Messages retrieved successfully",
            data: message
        });
        
    }catch(error) {
        console.error("Error in getMessages:", error);
        res.status(500).json({ error: "Internal server error" });
    }
}