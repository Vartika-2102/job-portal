import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../Context/Authcontext";
import { loginUser } from "../../Services/authService";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    role: "candidate",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const data = await loginUser(formData);

      const loggedInUser = {
        ...(data.user || { email: formData.email, role: formData.role }),
        token: data.token,
      };

      login(loggedInUser);

      navigate(`/${loggedInUser.role}/dashboard`, {
        replace: true,
      });
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="container-fluid"
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#0f172a,#1e3a8a,#2563eb)",
      }}
    >
      <div className="row min-vh-100">

        {/* LEFT SIDE */}
        <div className="col-lg-6 d-none d-lg-flex align-items-center justify-content-center text-white p-5">

          <div style={{ maxWidth: "550px" }}>
            <h1 className="display-3 fw-bold mb-4">
              Hire Faster.
              <br />
              Get Hired Smarter.
            </h1>

            <p className="lead mb-4">
              Join thousands of professionals and
              recruiters using our AI-powered hiring platform.
            </p>

            <div className="row g-4 mt-3">

              <div className="col-6">
                <div className="bg-white bg-opacity-10 p-4 rounded">
                  <h2 className="fw-bold">10K+</h2>
                  <p>Active Jobs</p>
                </div>
              </div>

              <div className="col-6">
                <div className="bg-white bg-opacity-10 p-4 rounded">
                  <h2 className="fw-bold">5K+</h2>
                  <p>Companies</p>
                </div>
              </div>

              <div className="col-6">
                <div className="bg-white bg-opacity-10 p-4 rounded">
                  <h2 className="fw-bold">50K+</h2>
                  <p>Candidates</p>
                </div>
              </div>

              <div className="col-6">
                <div className="bg-white bg-opacity-10 p-4 rounded">
                  <h2 className="fw-bold">95%</h2>
                  <p>Success Rate</p>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className="col-lg-6 d-flex align-items-center justify-content-center p-4">

          <div
            className="card border-0 shadow-lg"
            style={{
              width: "100%",
              maxWidth: "500px",
              borderRadius: "25px",
              backdropFilter: "blur(20px)",
            }}
          >
            <div className="card-body p-5">

              <div className="text-center mb-4">
                <h2 className="fw-bold">
                  Welcome Back 👋
                </h2>

                <p className="text-muted">
                  Login to continue your journey
                </p>
              </div>

              <form onSubmit={handleSubmit}>

                {/* Role Selection */}

                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Login As
                  </label>

                  <select
                    className="form-select"
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                  >
                    <option value="candidate">
                      Candidate
                    </option>

                    <option value="recruiter">
                      Recruiter
                    </option>
                  </select>
                </div>

                {/* Email */}

                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Email Address
                  </label>

                  <input
                    type="email"
                    className="form-control form-control-lg"
                    placeholder="Enter email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Password */}

                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Password
                  </label>

                  <div className="input-group">

                    <input
                      type={
                        showPassword
                          ? "text"
                          : "password"
                      }
                      className="form-control form-control-lg"
                      placeholder="Enter password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      required
                    />

                    <button
                      type="button"
                      className="btn btn-outline-secondary"
                      onClick={() =>
                        setShowPassword(!showPassword)
                      }
                    >
                      {showPassword ? "Hide" : "Show"}
                    </button>

                  </div>
                </div>

                {/* Remember */}

                <div className="d-flex justify-content-between align-items-center mb-4">

                  <div className="form-check">
                    <input
                      className="form-check-input"
                      type="checkbox"
                    />

                    <label className="form-check-label">
                      Remember Me
                    </label>
                  </div>

                  <Link
                    to="/forgot-password"
                    className="text-decoration-none"
                  >
                    Forgot Password?
                  </Link>

                </div>

                {/* Login Button */}

                <button
                  type="submit"
                  className="btn btn-primary w-100 py-3 fw-bold"
                  disabled={loading}
                >
                  {loading
                    ? "Signing In..."
                    : "Login"}
                </button>

              </form>

              {/* Divider */}

              <div className="text-center my-4">
                <span className="text-muted">
                  OR CONTINUE WITH
                </span>
              </div>

              {/* Social Login */}

              <div className="d-grid gap-3">

                <button className="btn btn-outline-danger">
                  Continue with Google
                </button>

                <button className="btn btn-outline-primary">
                  Continue with LinkedIn
                </button>

              </div>

              {/* Register */}

              <div className="text-center mt-4">

                <span className="text-muted">
                  Don't have an account?
                </span>

                <Link
                  to="/register"
                  className="fw-bold ms-2 text-decoration-none"
                >
                  Create Account
                </Link>

              </div>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Login;