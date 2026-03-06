import { useSelector } from "react-redux"
import { NavLink } from "react-router-dom"

const Header = () => {
  const { main } = useSelector((state) => { return state.userSlice })
  // console.log(main.rest)
  return (
    <div className="bg-slate-200">
      <div className="flex justify-between items-center max-w-6xl mx-auto p-3 ">
        <NavLink to={'/'}>  <h1 className={'font-bold'}>Auth App</h1></NavLink>
        <ul className="flex gap-4 items-center">
          <NavLink to={'/'}>     <li>Home</li></NavLink>
          <NavLink to={'/about'}><li>About</li></NavLink>
          <NavLink to={'/profile'}>
            {main ? <>

              <img className="w-8 h-8 rounded-4xl" src={main.rest.profilePic} alt="profile picture" />
            </> : <li>Sign in</li>}

          </NavLink>



        </ul>
      </div>
    </div>
  )
}

export default Header

