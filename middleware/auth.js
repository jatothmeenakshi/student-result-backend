
const jwt = require('jsonwebtoken')

const verifyToken = (req, res, next) => {
    const token = req.headers['authorization']
     console.log('token received:', token)
    if(!token)
      return res.status(401).json({ message: 'No token provided', success: false })
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        req.user = decoded
        next()
    } catch(err) {
        console.log('jwt error:', err.message)
        return res.status(401).json({ message: 'Invalid token', success: false })
    }
}

module.exports = verifyToken