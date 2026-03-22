import { useForm } from "react-hook-form";
import Button from "../../components/Button/Button";
import { Link } from "react-router";
import GoogleLogin from "./googleLogin";
import useAuth from "../../hooks/useAuth";

const Login = () => {
  const { user } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const onSubmit = (data) => {
    console.log(data);
  };
  return (
    <div>
      {user ? <p>{user.displayName} is </p> : <p>there are no user.</p>}
      <h2 className="text-2xl font-bold">Login</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <fieldset className="fieldset">
          <label className="label">Email</label>
          <input
            type="email"
            name="email"
            {...register("email", { required: true })}
            className="input btn-block"
            placeholder="Email"
          />
          {errors.email?.type === "required" && (
            <p className="text-red-700"> email is required </p>
          )}
          <label className="label">Password</label>
          <input
            type="password"
            {...register("password", {
              required: true,
              minLength: 6,
              maxLength: 20,
            })}
            className="input btn-block"
            placeholder="Password"
          />
          {errors.password?.type === "required" && (
            <p className="text-red-700"> Password is required</p>
          )}
          {errors.password?.type === "minLength" && (
            <p className="text-red-700">Password at least 6 character length</p>
          )}
          {errors.password?.type === "maxLength" && (
            <p className="text-red-700">Password no more 20 character</p>
          )}
          <div>
            <a className="link link-hover">Forgot password?</a>
          </div>
          <button type="submit" className="btn btn-block btn-neutral mt-4">
            Login
          </button>
        </fieldset>
        <Button text="Loginnnnn"></Button> <br></br>
        <br></br>
        <Button text="Sign Up"></Button>
        <Link to="/register">
          <span>New to this website?</span>
        </Link>
      </form>
      <GoogleLogin></GoogleLogin>
    </div>
  );
};

export default Login;
