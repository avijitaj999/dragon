import { Link, useLocation, useNavigate } from "react-router-dom"
import Navbar from "../../Layouts/Shared/Navbar/Navbar"
import { AuthContext } from "../../Proveder/AuthProveder";
import { useContext } from "react";


const Login = () => {
    const { signIn } = useContext(AuthContext);

 const location = useLocation();
 const navigate = useNavigate();


    const handelForm = e => {

        e.preventDefault();


        const form = new FormData(e.currentTarget);
        const email = form.get("email");
        const password = form.get("password");
      
        signIn(email, password)
        .then(result => {
            console.log(result.user)
           navigate(location?.state ? location.state : '/')

        })
         .catch((error) => {
        console.error("Error creating user:", error);
      });
        
    }


    return (

        <div>
            <Navbar></Navbar>
            <div className="hero bg-base-200 min-h-screen">
                <div className="hero-content flex-col lg:flex-row-reverse">
                    <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                        <div className="card-body">
                            <h2>Login your accound</h2>
                            <form onSubmit={handelForm}>

                                <label className="label">Email</label>
                                <input type="email" 
                                name="email"
                                className="input" placeholder="Email" />
                                <label className="label">Password</label>
                                <input type="password" 
                                name="password"
                                className="input" placeholder="Password" />
                                <div><a className="link link-hover">Forgot password?</a></div>
                                <button className="btn btn-neutral mt-4">Login</button>

                            </form>
                            <div className="text-center">
                                Don't have account please <Link className="text-blue-500" to="/register">Register</Link>
                            </div>

                        </div>

                    </div>

                </div>
            </div>
        </div>
    )
}

export default Login