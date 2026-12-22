import UsersdataAccess from "../dataAccess/users.js"
import {ok, serverError} from '../helpers/httpResponse.js'

export default class UsersController {
    constructor() {
        this.usersdataAccess = new UsersdataAccess()
    }
    async getusers(req, res) {
        try {
            const users = await this.usersdataAccess.getusers()
            return ok (users)
        } catch (error) {
            return serverError(error)
        }
    
}

    async deleteuser(userId) {
        try {
            const result = await this.usersdataAccess.deleteuser(userId)
            return ok(result)
        } catch (error) {
            return serverError(error)
        }
    
}

async updateuser(userId, userData) {
    try {
        const result = await this.usersdataAccess.updateuser(userId, userData)
        return ok(result)
    } catch (error) {
        return serverError(error)
    }
}
}