import UsersdataAccess from "../dataAccess/users.js"
import {ok, serverError} from '../helpers/httpResponse.js'

export default class UsersController {
    constructor() {
        this.usersdataAccess = new UsersdataAccess()
    }
    async getusers(req, res) {
        try {
            const users =  this.dataAccess.getusers()
            return ok (users)
        } catch (error) {
            return serverError(error)
        }
}
}