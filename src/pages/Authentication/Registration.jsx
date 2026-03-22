import { useForm } from "react-hook-form";
import useAuth from "../../hooks/useAuth";
import { Link } from "react-router";

const Registration = () => {
  const { createUser } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log(data);
    createUser(data.email, data.password)
      .then((result) => {
        console.log(result.user);
      })
      .catch((error) => {
        console.error(error);
      });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div>
        <div>
          <h1 className="text-5xl font-bold">Register Now</h1>
          <fieldset className="fieldset">
            <label className="label">Name</label>
            <input
              type="name"
              className="input btn-block"
              {...register("name", { required: true })}
              placeholder="name"
            />
            {errors.name?.type === "required" && (
              <p className="text-red-800"> Name is required </p>
            )}
            <label className="label">Email</label>
            <input
              type="email"
              className="input btn-block"
              {...register("email", { required: true })}
              placeholder="Email"
            />
            {errors.email?.type === "required" && (
              <p className="text-red-600"> email is required </p>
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
              <p className="text-red-600"> password is required</p>
            )}
            {errors.password?.type === "minLength" && (
              <p className="text-red-600">
                Password at least 6 character length
              </p>
            )}
            {errors.password?.type === "maxLength" && (
              <p className="text-red-600">
                Password is no longer limited to 20 characters.
              </p>
            )}
            <div>
              <a className="link link-hover">Forgot password?</a>
            </div>
            <button className="btn btn-neutral mt-4">Login</button>
            <Link to="/login">
              <span>Have an account Please Login</span>
            </Link>
          </fieldset>
        </div>
      </div>
    </form>
  );
};

export default Registration;
