import mongoose, { model } from "mongoose";

const postsModel = mongoose.Schema({
    title : {
        type : String,
        required : [true, "Title is required"],
        trim : true
    },
    desc : {
        type : String,
        required : [true, "Description is required"],
        trim : true
    },
    userId : {
        type : mongoose.Schema.Types.ObjectId,
        ref : 'User',
        required : true
    }

},
{
    timestamps : true
})

const Post = model("Post",postsModel)
export default Post;