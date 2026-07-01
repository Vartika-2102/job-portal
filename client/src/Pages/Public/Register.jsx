import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../../Services/authService";

const Register = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] =
    useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [user, setUser] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "candidate",
    agree: false,
  });
  const [loading, setLoading] =
    useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } =
      e.target;

    setUser({
      ...user,
      [name]:
        type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (user.password !== user.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    if (!user.agree) {
      alert(
        "Please accept Terms & Conditions"
      );
      return;
    }

    setLoading(true);

    try {
      await registerUser(user);
      alert("Account Created Successfully");
      navigate("/login");
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const getPasswordStrength = () => {
    if (user.password.length < 6)
      return "Weak";

    if (user.password.length < 10)
      return "Medium";

    return "Strong";
  };

  return (
    <div
      className="container-fluid"
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#0f172a,#1e3a8a)",
      }}
    >
      <div className="row min-vh-100">

        {/* Left Section */}

        <div className="col-lg-6 d-none d-lg-flex align-items-center justify-content-center text-white p-5">
          <div style={{ maxWidth: "500px" }}>
            <h1 className="display-4 fw-bold mb-4">
              Join Our Career Network
            </h1>

            <p className="lead">
              Discover jobs, connect with
              recruiters, build your profile,
              and grow your career with AI-powered
              hiring solutions.
            </p>

            <div className="mt-5">

              <div className="mb-4">
                ✅ 10,000+ Active Jobs
              </div>

              <div className="mb-4">
                ✅ 5,000+ Verified Companies
              </div>

              <div className="mb-4">
                ✅ AI Resume Screening
              </div>

              <div className="mb-4">
                ✅ Faster Hiring Process
              </div>

            </div>
          </div>
        </div>

        {/* Right Section */}

        <div className="col-lg-6 d-flex align-items-center justify-content-center py-5">

          <div
            className="card border-0 shadow-lg"
            style={{
              width: "100%",
              maxWidth: "550px",
              borderRadius: "25px",
            }}
          >
            <div className="card-body p-5">

              <div className="text-center mb-4">
                <h2 className="fw-bold">
                  Create Account
                </h2>

                <p className="text-muted">
                  Start your career journey today
                </p>
              </div>

              <form onSubmit={handleSubmit}>

                {/* Full Name */}

                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Full Name
                  </label>

                  <input
                    type="text"
                    className="form-control py-2"
                    name="fullName"
                    placeholder="John Doe"
                    value={user.fullName}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Email */}

                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Email Address
                  </label>

                  <input
                    type="email"
                    className="form-control py-2"
                    name="email"
                    placeholder="john@example.com"
                    value={user.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Role */}

                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Register As
                  </label>

                  <div className="row">

                    <div className="col-6">
                      <div
                        className={`card text-center p-3 cursor-pointer ${
                          user.role === "candidate"
                            ? "border-primary"
                            : ""
                        }`}
                        onClick={() =>
                          setUser({
                            ...user,
                            role: "candidate",
                          })
                        }
                      >
                        👨‍💻
                        <h6 className="mt-2">
                          Candidate
                        </h6>
                      </div>
                    </div>

                    <div className="col-6">
                      <div
                        className={`card text-center p-3 cursor-pointer ${
                          user.role === "recruiter"
                            ? "border-success"
                            : ""
                        }`}
                        onClick={() =>
                          setUser({
                            ...user,
                            role: "recruiter",
                          })
                        }
                      >
                        🏢
                        <h6 className="mt-2">
                          Recruiter
                        </h6>
                      </div>
                    </div>

                  </div>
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
                      className="form-control"
                      name="password"
                      placeholder="Enter Password"
                      value={user.password}
                      onChange={handleChange}
                      required
                    />

                    <button
                      type="button"
                      className="btn btn-outline-secondary"
                      onClick={() =>
                        setShowPassword(
                          !showPassword
                        )
                      }
                    >
                      {showPassword
                        ? "Hide"
                        : "Show"}
                    </button>
                  </div>

                  {user.password && (
                    <small
                      className={
                        getPasswordStrength() ===
                        "Strong"
                          ? "text-success"
                          : getPasswordStrength() ===
                            "Medium"
                          ? "text-warning"
                          : "text-danger"
                      }
                    >
                      Password Strength:
                      {" "}
                      {getPasswordStrength()}
                    </small>
                  )}
                </div>

                {/* Confirm Password */}

                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Confirm Password
                  </label>

                  <div className="input-group">
                    <input
                      type={
                        showConfirmPassword
                          ? "text"
                          : "password"
                      }
                      className="form-control"
                      name="confirmPassword"
                      placeholder="Confirm Password"
                      value={
                        user.confirmPassword
                      }
                      onChange={handleChange}
                      required
                    />

                    <button
                      type="button"
                      className="btn btn-outline-secondary"
                      onClick={() =>
                        setShowConfirmPassword(
                          !showConfirmPassword
                        )
                      }
                    >
                      {showConfirmPassword
                        ? "Hide"
                        : "Show"}
                    </button>
                  </div>
                </div>

                {/* Terms */}

                <div className="form-check mb-4">
                  <input
                    type="checkbox"
                    className="form-check-input"
                    name="agree"
                    checked={user.agree}
                    onChange={handleChange}
                  />

                  <label className="form-check-label">
                    I agree to the Terms &
                    Conditions and Privacy Policy
                  </label>
                </div>

                {/* Register Button */}

                <button
                  type="submit"
                  className="btn btn-primary w-100 py-2 fw-bold"
                  disabled={loading}
                >
                  {loading
                    ? "Creating Account..."
                    : "Create Account"}
                </button>

              </form>

              {/* Divider */}

              <div className="text-center my-4">
                <span className="text-muted">
                  OR
                </span>
              </div>

              {/* Social Login */}

              <button className="btn btn-outline-danger w-100 mb-2">
                Continue with Google
              </button>

              <button className="btn btn-outline-primary w-100">
                Continue with LinkedIn
              </button>

              {/* Login */}

              <div className="text-center mt-4">
                <span className="text-muted">
                  Already have an account?
                </span>

                <Link
                  to="/login"
                  className="ms-2 fw-bold text-decoration-none"
                >
                  Sign In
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
