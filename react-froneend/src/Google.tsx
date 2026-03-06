import { getAuth, GoogleAuthProvider, signInWithPopup } from 'firebase/auth'
import { app } from './firebase'
import { useDispatch, useSelector } from 'react-redux'
import { updtae } from './store'
import { useNavigate } from 'react-router-dom'
const Google = ({ val }: { val: string }) => {
  const navagate = useNavigate()
  const dispatch = useDispatch()
  const handleGoogleClick = async () => {
    try {

      const provider = new GoogleAuthProvider()
      const auth = getAuth(app)
      const result = await signInWithPopup(auth, provider)
      // console.log(result.user.displayName);
      // go to api/auth/google damn good
      const res = await fetch('/api/auth/google', {
        method: "POST",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: result.user.displayName,
          email: result.user.email,
          photoUrl: result.user.photoURL
        })
      })
      const data = await res.json()
      if ('ok' in data) {
        dispatch(updtae(data))
        navagate('/')

      }

    } catch (error) {
      console.log('could not auhenticate with google')

    }

  }

  return (<>
    <button onClick={handleGoogleClick} type="button" className=" bg-amber-700 text-white p-3 rounded-lg uppercase hover:opacity-95 disabled:opacity-70 hover:cursor-pointer disabled:cursor-default">{val}</button>

  </>)
}
export default Google