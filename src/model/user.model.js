import {Schema} from 'mongoose'
import mongoose from 'mongoose'
import bcrypt from 'bcrypt-nodejs'

const userSchema = new Schema({
    path:String,
    name:String,
    email:String,
    password:String,
    configuration:{
        Theme:String,
        language:String
    }
})

userSchema.method('encryPassword',(password)=>{
    return bcrypt.hashSync(password, bcrypt.genSaltSync(10))
})
userSchema.method('comparePassword', function (password){
    return bcrypt.compareSync(password,this.password)
})

module.exports = mongoose.model('user',userSchema)

