import express from "express";
import dotenv from 'dotenv'
import mongoose from "mongoose";
import bcryptjs from "bcryptjs";
import jwt from 'jsonwebtoken'
import { UserModel } from "./user.model.js";
import path from "node:path";
const app = express()
const __dirnme = path.resolve()

app.use(express.json())
dotenv.config()
const PORT = process.env.PORT || 3000
app.use(express.static(path.join(__dirnme, 'react-froneend/dist')))
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirnme, 'react-froneend', 'dist', 'index.html'))
})
// sign up post 
app.post('/api/auth/signup', async (req, res) => {
  try {
    const { username, email, password } = req.body
    const hashedpassword = bcryptjs.hashSync(password, 10)
    const newUserFromTheDb = await UserModel.create({ username, email, password: hashedpassword })
    // const { password , ...rest} = newUserFromTheDb._doc
    if (newUserFromTheDb) {
      const { password, ...rest } = newUserFromTheDb._doc
      console.log(rest)
      console.log('good')
      res.json({ ok: 'user created successfuly from nodejs', rest })

    }
    else {
      res.json({ message: 'wrong stuff' })
    }





  } catch (error) {
    console.log(1)
    res.json({ error: 'there is an error this is from nodejs' })

  }
})




// signin

app.post('/api/auth/signin', async (req, res) => {
  try {
    const { email, password } = req.body
    console.log('sign in')
    const newUserFromTheDb = await UserModel.findOne({ email })
    if (newUserFromTheDb === null) {
      console.log('bad')

      res.json({ error: 'user does not exist' })
      return

    }
    const validPassword = bcryptjs.compareSync(password, newUserFromTheDb.password)
    if (validPassword) {
      const token = jwt.sign({ id: newUserFromTheDb._id }, 'abosalem qasba')
      // res.json({ ok: 'user signed in  successfuly from nodejs', token })
      const { password, ...rest } = newUserFromTheDb._doc
      console.log('good')

      res.cookie('token', token, { httpOnly: true }).status(200).json({ ok: 'user Sined in correctlly', rest })
    }
    else {
      console.log('wrong sign in')
      res.json({ error: 'user does not exist' })
      return
    }


  } catch (error) {
    console.log(1)
    res.json({ error: 'there is an error this is from nodejs' })

  }
})




// google auth
app.post('/api/auth/google', async (req, res) => {
  try {
    const { email, photoUrl, fullName } = req.body
    console.log(email, photoUrl, fullName)
    const user = await UserModel.findOne({ email })
    if (user) {
      const token = jwt.sign({ id: user._id }, 'abosalem qasba')
      const { password, ...rest } = user._doc
      res.cookie('token', token, { httpOnly: true }).json({ ok: 'user does exist', rest })

      return;
    } else {
      const password1 = bcryptjs.hashSync('BeBeEmadMilk', 10);
      const newUser = await UserModel.create({ email, profilePic: photoUrl, password: password1, username: fullName.split(' ').join('') + String(Math.random() * 1000) })
      const token = jwt.sign({ id: newUser._id }, 'abosalem qasba');

      const { password, ...rest } = user._doc
      res.cookie('token', token, { httpOnly: true }).json({ ok: 'added user to db', rest })



    }




  } catch (error) {
    console.log(1)
    res.json({ error: 'there is an error this is from nodejsjjjjjjjj' })

  }
})
















app.post('/api/delacc', async (req, res) => {
  // delete by email
  try {
    const { email } = req.body;
    const user = await UserModel.findOneAndDelete({ email });
    if (!user) { res.json({ message: 'no user with this credintials' }); return }
    res.json({ ok: 'user was deleted from the db' })

  } catch (error) {
    console.log('error in catch nodejs api/delacc')
    res.json({ error: 'some wrong happend' })
  }


})












































try {
  await mongoose.connect("mongodb+srv://mahmoudkhateep7_db_user:HWjkVMDDF4TwXwpg@bbeebboo.n3zlwzc.mongodb.net/?appName=bbeebboo");
  // await UserModel.syncIndexes()

  app.listen(PORT, () => { console.log(`server running on port ${PORT}`) })
}
catch (error) { console.log(error) }

