import {mongo} from '../database/mongo.js'
import {objectid} from 'mongodb'
import crypto from 'crypto'

const collectionName = 'users'

export default class UsersdataAccess {
 async getusers() {
    const result = await mongo.db.collection(collectionName).find().toArray()
    return result
 }

 async deleteuser() {
 }

 async updateuser() {
 }
}