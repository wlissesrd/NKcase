export const ok = (Body) => {
return {
        sucess: true,
        statuscode: 200,
        body: Body
    }

}
export const notFound = () => {
    return {
        sucess: false,
        statuscode: 400,
        body: ' not found'
    }
}
export const serverError = (error) => {
    return {
        sucess: false,
        statuscode: 500,
        body: error
    }
}