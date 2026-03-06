import { useRef, type ReactNode } from "react"
import { useDispatch, useSelector } from "react-redux"
import { signout } from "../store"

const Profile = () => {
  const dispatch = useDispatch()
  const fileRef = useRef(null)
  const { main } = useSelector((state) => { return state.userSlice })
  const deleteAccount = async () => {
    const response = await fetch('/api/delacc', { method: "POST", headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: main.rest.email }) })
    const data = await response.json()
    if ('ok' in data) {
      console.log('succ')
    }
    dispatch(signout({}))


  }
  return (
    <div className="max-w-lg mx-auto">
      <h1 className="text-3xl font-semibold m-7 text-center">Profile</h1>
      <form className="flex flex-col gap-4">
        <input accept="image/*" onClick={() => { }} className="hidden" type="file" ref={fileRef} />
        <img onClick={() => { if (fileRef.current) { fileRef.current.click() } }} src={main.rest.profilePic} alt="profile pic" className="h-24 w-24 self-center cursor-pointer rounded-full object-cover mt-2 " />
        <input defaultValue={main.rest.username} id="username" type="text" placeholder="Username" className="bg-slate-100 p-3 text-3xl" />
        <input defaultValue={main.rest.email} id="email" type="email" placeholder="Email" className="bg-slate-100 p-3 text-3xl" />
        <input id="password" type="password" placeholder="Password" className="bg-slate-100 p-3 text-3xl" />
        <button className="bg-slate-700 text-white p-3 rounded-lg hover:opacity-95 disabled:opacity-75" >Update</button>

      </form>
      <div className="flex justify-between my-5">
        <span className="text-red-700 hover:cursor-pointer hover:bg-amber-700 hover:text-amber-50 duration-300 py-2 " onClick={(e) => { deleteAccount() }}>Delete Account</span>
        <span className="text-red-700 hover:cursor-pointer hover:bg-amber-700 hover:text-amber-50 duration-300 py-2 " onClick={(e) => { dispatch(signout({})) }}>Sign Out</span>

      </div>

    </div>
  )
}
export default Profile