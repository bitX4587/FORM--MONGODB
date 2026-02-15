//const { log } = require('console')
const express = require('express')
const mongoose = require('mongoose')
const path = require('path')

const port = 27017

//VIEW
const app = express()
app.use(express.static(__dirname))
app.use(express.urlencoded({extended: true}))
app.use(express.json());

//ROUTING
mongoose.connect('mongodb://127.0.0.1:27017/test', {
    useNewUrlParser: true,
    useUnifiedTopology: true
  })
  .then(() => console.log('Connected to local MongoDB'))
  .catch(err => console.error('Connection error:', err));

const db = mongoose.connection
db.once('open', () => {
    console.log('MongoDB connection successfull');
    
})

//MODEL
const userSchema = new mongoose.Schema({
    regd_num: String, 
    name: String,
    email: String,
    branch: String
})

const Users = mongoose.model('data', userSchema)

//CONTROLLER
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'form.html'))
})

app.post('/post', async (req, res) => {
    try {
        const { regd_num, name, email, branch } = req.body;
        const user = new Users({ regd_num, name, email, branch });

        await user.save();
        console.log("Saved User:", user);
        res.send("Form submission successful");
    } catch (err) {
        console.error("Error saving data:", err);
        res.status(500).send("Internal Server Error");
    }
})

app.listen(port, (req, res) => {
    console.log(`Server running at http://localhost:${port}`)
})