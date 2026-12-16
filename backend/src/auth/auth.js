import express from 'express';
import passport from 'passport';
import Strategy from 'passport-local';
import crypto from 'crypto';
import { mongo } from '../database/mongo.js';
import jwt from 'jsonwebtoken';
import objectid from 'mongodb';

const collectionName = 'users';

passport.use(new Strategy({ usernameField: 'email' }, async (email, password, callback) => {
   const user = await mongo.db.collection(collectionName).findOne({ email });

if (!user) {
    return callback(null, false);
}
    const saltbuffer = user.salt.saltbuffer;

    crypyto.pbkdf2(password, saltbuffer, 10000, 64, 'sha512', (err, hashedpassword) => {
        if (err) {
            return callback(null, false);
        }

        const userpasswordbuffer = buffer.from(user.password.buffer)
        if(!crypto.timingSafeEqual(hashedpassword, userpasswordbuffer)) {
            return callback(null, false)
        }

        const {password, salt, ...rest} = user

        return callback(null, rest)

    })  
}))

const authRouter = express.Router()

authRouter.post('/signup', async (req, res) => {
    const checkUser = await mongo.db.collection(collectionName).findOne({ email: req.body.email })

    if (checkUser) { 
        return res.status(500).send({
            sucess: false,
            statuscode: 500,
            body: 'User already exists'
        
        })
    }      
    
    const salt = crypto.randomBytes(16)
    crypto.pbkdf2(req.body.password, salt, 10000, 64, 'sha512', async (err, hashedpassword) => {
        if (err) {
            return res.status(500).send({
                sucess: false,
                statuscode: 500,
                body: 'Error on crypto password', 
                error: err
            
            })
        }

const result = await mongo.db.collection(collectionName).insertOne({
            email: req.body.email,
            password: hashedpassword,
            salt: salt
        })

if(result.insertedid) {
    const user = await mongo.db.collection(collectionName).findOne({ _id: new objectid.ObjectId(result.insertedId) })

    const token = jwt.sign(user, 'secret')

return res.send({
        sucess: true,
        statuscode: 200,
        body:{ 
            text: 'User registered correctly',
        token,
        user, 
        logged: true
        }
    })

}

    })
})

export default authRouter