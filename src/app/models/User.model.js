import mongoose from "mongoose";

const Schema = mongoose.Schema
const User = new Schema({
    username: {
        type: String,
        trim: true,
        minlength: [2, 'Username must be at least 2 characters long'],
        maxlength: [100, 'Username cannot exceed 100 characters'],
    },
    email: {
        type: String,
        trim: true,
        minlength: [5, 'email must be at least 2 characters long'],
        maxlength: [100, 'email cannot exceed 100 characters'],
        lowercase: true,
        unique: true,
        validate: {
            validator: function(v) {
                return /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(v);
            },
            message: props => `${props.value} is not a valid email address! `
        }
    },
    phone: {
        type: String,
        unique: true,
        trim: true,
        validate: {
            validator: function(v) {
                return '/^(?:\+84|0)(?:\d){9,10}$/'.test(v)
            },
            message: props => `${props.value} is not a valid phone number! `
        }
    },
    password: {
        type: String,
        trim: true,
        required: true,
    },
    avatar: {
        type: String,
        default: {
            URL: 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460__480.png'
        }
    },
    level: {
        type: Boolean,
        default: false
    }
})
User.set('autoCreate',true)
export default mongoose.model('User',User)