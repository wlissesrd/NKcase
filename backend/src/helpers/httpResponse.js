export const ok = (body) => {
    return {
        success: true,
        statusCode: 200,
        body
    }
}

export const notFound = () => {
    return {
        success: false,
        statusCode: 400,
        body: 'not found'
    }
}

export const serverError = (error) => {
    return {
        success: false,
        statusCode: 500,
        body: error
    }
}