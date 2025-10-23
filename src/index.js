import express from 'express'
import morgan from 'morgan'
import route from './routes/index.route.js'
import cors from 'cors'
import db from './config/database/index.js'

const app = express()
const port = 5000
app.use(express.json());
app.use(cors());
db.connect()
route(app)

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})