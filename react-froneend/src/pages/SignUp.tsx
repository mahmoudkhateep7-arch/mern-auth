import React, { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import Google from "../Google"
import { useDispatch } from "react-redux"
import { updtae } from "../store"

const SignUp = () => {
  const dispatch = useDispatch()
  const navagate = useNavigate()
  const [er, setEr] = useState('')
  const [signupError, setSignUpError] = useState<boolean>(false)
  const [loading, setLoading] = useState<boolean>(false)
  const [formData, setFormData] = useState<{ username: string, password: string, email: string }>({ username: '', password: '', email: '' })
  const handlechange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((p) => {

      return { ...p, [e.target.id]: e.target.value }
    })

  }
  const handelSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    const { username, email, password } = formData
    if (username.trim() && email.trim() && password.trim()) {
      try {
        setLoading(true)
        const response = await fetch('/api/auth/signup', {
          method: "POST",
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        })
        const data = await response.json()
        setLoading(false)
        if ('ok' in data) {
          setSignUpError(false)
          navagate('/profile')
          dispatch(updtae(data))
        } else {
          setSignUpError(true)
          setTimeout(() => {
            setSignUpError(false)

          }, 800);
        }
      } catch (error) {
        setLoading(false)
        setSignUpError(true)
        setTimeout(() => {
          setSignUpError(false)

        }, 800);

        console.log('from catch in react')

      }
    }
    else {
      setEr('please fill all fields')
      setTimeout(() => { setEr('') }, 800);
    }
  }
  return (
    <div className="my-2">
      {er.length > 0 &&
        <div className="absolute w-full h-48 top-0 left-0 right-0 bottom-0 flex bg-slate-900 items-center justify-center  ">
          <span className="bg-slate-900 text-white p-3 text-6xl flex justify-center h-30 items-center   w-full top-0 left-0  ">{er}</span>

        </div>
      }
      {signupError &&
        <div className="absolute w-full h-48 top-0 left-0 right-0 bottom-0 flex bg-slate-900 items-center justify-center  ">
          <span className="bg-slate-900 text-white p-3 text-6xl flex justify-center h-30 items-center   w-full top-0 left-0  ">there was an error</span>

        </div>
      }
      <h1 className="text-3xl text-center font-semibold  my-7 capitalize">sign up</h1>
      <form onSubmit={handelSubmit} className="flex flex-col gap-4 mx-auto max-w-lg">
        <input onChange={handlechange} type="text" placeholder="username" id="username" className="bg-slate-100 p-3 rounded-lg placeholder:text-2xl    placeholder:text-slate-700 placeholder:capitalize text-3xl" />
        <input onChange={handlechange} type="email" placeholder="email" id="email" className="bg-slate-100 p-3 rounded-lg placeholder:text-2xl         placeholder:text-slate-700 placeholder:capitalize text-3xl" />


        <input onChange={handlechange} type="password" placeholder="password" id="password" className="bg-slate-100 p-3 rounded-lg placeholder:text-2xl placeholder:text-slate-700  placeholder:capitalize text-3xl" />

        <button disabled={loading} className=" bg-slate-700 text-white p-3 rounded-lg uppercase hover:opacity-95 disabled:opacity-70 hover:cursor-pointer disabled:cursor-default">{loading ? 'loading' : 'sign up'}</button>
        <Google val="Sign up with Google"></Google>

      </form>
      <div className="flex gap-2 max-w-lg mx-auto mt-5">
        <p>Have an account?</p>
        <Link to={'/sign-in'}><span className="capitalize text-blue-500 ">sign in</span></Link>
      </div>
    </div>
  )
}
export default SignUp