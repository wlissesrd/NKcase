import experess from 'express';
import usersController from '../controllers/users.js'

const usersRouter = experess.Router()
const userscontroller = new usersController()


usersRouter.get('/', async (req, res) => {
    const {success, statusCode, body} = await userscontroller.getusers(req, res)
    res.status(statusCode).send({success, body})
})

usersRouter.delete('/:id', async (req, res) => {
  

    const {success, statusCode, body} = await userscontroller.deleteuser(req.params.id)
    res.status(statusCode).send({success, body})
})

usersRouter.put('/:id', async (req, res) => {
    const {success, statusCode, body} = await userscontroller.updateuser(req.params.id, req.body)
    res.status(statusCode).send({success, body})
})

export default usersRouter
