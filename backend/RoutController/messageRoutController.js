export const sendMessage = async (req, res) => {
    try{
        const {message} = req.body;
        const {id:reveiverId} = req.params;
        const senderId = req.user._id;

        let chats = await Conversation.findOne({
            participants: {
                $all: [senderId, reveiverId]
            }
        })

        if(!chats) {
            chats = await Conversation.create({
                participants: [senderId, reveiverId]
            });
        }
         
    }catch(error){

    }
}