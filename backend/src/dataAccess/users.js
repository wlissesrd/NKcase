import {mongo} from '../database/mongo.js'
import { ObjectId } from 'mongodb'
import crypto from 'crypto'

const collectionName = 'users'

export default class UsersdataAccess {
 async getusers() {
    const result = await mongo.db.collection(collectionName).find().toArray()
    return result
 }

 async deleteuser(userId) {
    const result = await mongo.db.collection(collectionName).findOneAndDelete({ _id: new ObjectId(userId) })
    return result
 }

 async updateuser(userId, userData) {
    if (userData.password) { 
            
     } else {
    const result = await mongo.db.collection(collectionName).findOneAndUpdate({ _id: new ObjectId(userId) }, { $set: userData })
    return result
 }
}}