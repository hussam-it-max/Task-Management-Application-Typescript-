import {Model,model,Schema} from 'mongoose';
import {IUser} from './user.interface.js';
const userSchema:Schema<IUser>=new Schema({
    username:{
        type:String,
        trim:true,
        required:[true,"username is required"],
        minLength:3,
        maxlength:100,
    },
    email:{
        type:String,
        required:[true,'email is required'],
        unique:true,
        lowercase:true,
        trim:true,
    },
    password:{
        type:String,
        required:[true,"Password is required"],
        minLength:8,
        select:false,
    },

},
{timestamps:true,
    toJSON: {
      transform: (_doc, ret) => {
        const {password:_password,...safeUser}=ret;
        return safeUser;
      },
    }

}

);
const User:Model<IUser>=model('User',userSchema);
export default User;
