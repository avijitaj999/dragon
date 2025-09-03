import { Link } from "react-router-dom";
import Navbar from "../../../Layouts/Shared/Navbar/Navbar";
import { useContext } from "react";
import { AuthContext } from "../../../Proveder/AuthProveder";

const Register = () => {
  const { createUser } = useContext(AuthContext);

  const handleFormRegister = (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);

    const name = form.get("name");
    const photo = form.get("photo");
    const email = form.get("email");
    const password = form.get("password");

  

    createUser(email, password)
      .then((result) => {
        console.log("User created:", result.user);
      })
      .catch((error) => {
        console.error("Error creating user:", error);
      });
  };

  return (
    <div>
      <Navbar />
      <div className="hero bg-base-200 min-h-screen">
        <div className="hero-content flex-col lg:flex-row-reverse">
          <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
            <div className="card-body">
              <h2 className="text-xl font-bold text-center mb-4">
                Register your account
              </h2>

              <form onSubmit={handleFormRegister}>
                <label className="label">Name</label>
                <input
                  type="text"
                  className="input input-bordered"
                  placeholder="Name"
                  name="name"
                />

                <label className="label">Photo</label>
                <input
                  type="file"
                  className="file-input file-input-bordered w-full"
                  name="photo"
                />

                <label className="label">Email</label>
                <input
                  type="email"
                  className="input input-bordered"
                  placeholder="Email"
                  name="email"
                />

                <label className="label">Password</label>
                <input
                  type="password"
                  className="input input-bordered"
                  placeholder="Password"
                  name="password"
                />

                <button className="btn btn-neutral mt-4 w-full">Register</button>
              </form>

              <div className="text-center mt-2">
                Already have an account?{" "}
                <Link className="text-blue-500" to="/login">
                  Login
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
