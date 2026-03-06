import { useSelector } from "react-redux"
import { Navigate, Outlet } from "react-router-dom"

const PrivateComp = () => {
  const { main } = useSelector((state) => { return state.userSlice })
  return main ? <Outlet></Outlet> : <Navigate to={'/sign-in'}></Navigate>


}

export default PrivateComp