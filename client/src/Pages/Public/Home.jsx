import { useEffect, useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../../Services/api";

/* ─── Animated counter hook ─── */
function useCounter(target, duration = 2000, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return count;
}

/* ─── Intersection observer hook ─── */
function useInView(threshold = 0.2) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

/* ─── Main Component ─── */
const Home = () => {
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [statsRef, statsInView] = useInView();

  const jobsCount = useCounter(10000, 2000, statsInView);
  const companiesCount = useCounter(5000, 2000, statsInView);
  const candidatesCount = useCounter(50000, 2000, statsInView);
  const successRate = useCounter(95, 2000, statsInView);

  useEffect(() => {
    API.get("/jobs").then((res) => setJobs(res.data.slice(0, 6))).catch(() => {});
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/jobs?search=${search}`);
  };

  const categories = [
    { icon: "💻", label: "Technology", count: "2.4k Jobs" },
    { icon: "📊", label: "Finance", count: "1.8k Jobs" },
    { icon: "🎨", label: "Design", count: "1.2k Jobs" },
    { icon: "🏥", label: "Healthcare", count: "3.1k Jobs" },
    { icon: "📚", label: "Education", count: "900 Jobs" },
    { icon: "⚙️", label: "Engineering", count: "2.7k Jobs" },
  ];

  const steps = [
    { num: "01", title: "Create Your Profile", desc: "Sign up and build a compelling profile that showcases your skills and experience." },
    { num: "02", title: "Discover Opportunities", desc: "Browse thousands of curated job listings matched to your profile and preferences." },
    { num: "03", title: "Apply in One Click", desc: "Submit your application with your saved resume and track progress in real time." },
  ];

  return (
    <div style={{ fontFamily: "'Inter', 'Segoe UI', sans-serif", color: "#0F172A" }}>

      {/* ══════════ HERO ══════════ */}
      <section style={{
        background: "linear-gradient(135deg, #0F172A 0%, #1E3A5F 50%, #1E40AF 100%)",
        minHeight: "92vh",
        display: "flex",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
        padding: "60px 0",
      }}>
        {/* Background blobs */}
        <div style={{
          position: "absolute", top: "-100px", right: "-100px",
          width: "500px", height: "500px", borderRadius: "50%",
          background: "rgba(59,130,246,0.15)", filter: "blur(80px)",
        }} />
        <div style={{
          position: "absolute", bottom: "-100px", left: "-100px",
          width: "400px", height: "400px", borderRadius: "50%",
          background: "rgba(245,158,11,0.1)", filter: "blur(80px)",
        }} />

        <div className="container" style={{ position: "relative", zIndex: 2 }}>
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <span style={{
                background: "rgba(245,158,11,0.15)", color: "#F59E0B",
                border: "1px solid rgba(245,158,11,0.3)",
                padding: "6px 16px", borderRadius: "100px",
                fontSize: "13px", fontWeight: 600, letterSpacing: "0.05em",
                display: "inline-block", marginBottom: "24px",
              }}>
                🚀 India's #1 AI-Powered Job Portal
              </span>

              <h1 style={{
                fontSize: "clamp(2.4rem, 5vw, 3.8rem)",
                fontWeight: 800, color: "#fff", lineHeight: 1.15,
                marginBottom: "20px",
              }}>
                Find Your{" "}
                <span style={{
                  background: "linear-gradient(90deg, #60A5FA, #F59E0B)",
                  WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                }}>
                  Dream Career
                </span>
                <br />Before Someone Else Does
              </h1>

              <p style={{ color: "#94A3B8", fontSize: "1.1rem", lineHeight: 1.7, marginBottom: "36px" }}>
                Connect with 5,000+ top companies. Get matched by AI to roles that fit your skills,
                experience, and ambitions — not just your keywords.
              </p>

              {/* Search bar */}
              <form onSubmit={handleSearch} style={{
                background: "rgba(255,255,255,0.95)",
                borderRadius: "16px", padding: "8px 8px 8px 20px",
                display: "flex", alignItems: "center", gap: "8px",
                boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
                marginBottom: "20px",
              }}>
                <span style={{ fontSize: "20px" }}>🔍</span>
                <input
                  type="text"
                  placeholder="Job title, skills, or company..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  style={{
                    border: "none", outline: "none", flex: 1,
                    fontSize: "15px", background: "transparent", color: "#0F172A",
                  }}
                />
                <button type="submit" style={{
                  background: "linear-gradient(135deg, #2563EB, #1D4ED8)",
                  color: "#fff", border: "none", borderRadius: "12px",
                  padding: "12px 28px", fontWeight: 700, fontSize: "14px",
                  cursor: "pointer", whiteSpace: "nowrap",
                }}>
                  Search Jobs
                </button>
              </form>

              <div style={{ display: "flex", gap: "24px", flexWrap: "wrap" }}>
                <Link to="/jobs" style={{
                  color: "#94A3B8", textDecoration: "none", fontSize: "13px",
                  display: "flex", alignItems: "center", gap: "6px",
                }}>
                  🔥 <span style={{ color: "#F59E0B" }}>Trending:</span> React Developer, Data Analyst, DevOps
                </Link>
              </div>
            </div>

            {/* Right side — floating cards */}
            <div className="col-lg-6 d-none d-lg-block">
              <div style={{ position: "relative", height: "420px" }}>
                {/* Main card */}
                <div style={{
                  position: "absolute", top: "40px", left: "20px", right: "20px",
                  background: "rgba(255,255,255,0.08)", backdropFilter: "blur(20px)",
                  border: "1px solid rgba(255,255,255,0.15)",
                  borderRadius: "20px", padding: "28px",
                  animation: "float 4s ease-in-out infinite",
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "20px" }}>
                    <div style={{
                      width: 52, height: 52, borderRadius: "14px",
                      background: "linear-gradient(135deg, #3B82F6, #8B5CF6)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: "22px",
                    }}>💼</div>
                    <div>
                      <div style={{ color: "#fff", fontWeight: 700, fontSize: "16px" }}>Senior React Developer</div>
                      <div style={{ color: "#94A3B8", fontSize: "13px" }}>Google · Bangalore</div>
                    </div>
                    <span style={{
                      marginLeft: "auto", background: "rgba(34,197,94,0.15)",
                      color: "#22C55E", padding: "4px 12px", borderRadius: "100px",
                      fontSize: "12px", fontWeight: 600,
                    }}>Hiring</span>
                  </div>
                  <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                    {["React", "TypeScript", "Node.js"].map(s => (
                      <span key={s} style={{
                        background: "rgba(59,130,246,0.15)", color: "#60A5FA",
                        padding: "4px 12px", borderRadius: "100px", fontSize: "12px",
                      }}>{s}</span>
                    ))}
                    <span style={{ marginLeft: "auto", color: "#F59E0B", fontWeight: 700 }}>₹18-25 LPA</span>
                  </div>
                </div>

                {/* Notification card */}
                <div style={{
                  position: "absolute", bottom: "60px", right: "0px",
                  background: "rgba(255,255,255,0.95)", borderRadius: "16px",
                  padding: "16px 20px", width: "220px",
                  boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
                  animation: "float 4s ease-in-out infinite 1s",
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <div style={{
                      width: 40, height: 40, borderRadius: "50%",
                      background: "linear-gradient(135deg, #10B981, #059669)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: "18px",
                    }}>✓</div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: "13px", color: "#0F172A" }}>Application Sent!</div>
                      <div style={{ color: "#64748B", fontSize: "12px" }}>2 mins ago</div>
                    </div>
                  </div>
                </div>

                {/* Match score card */}
                <div style={{
                  position: "absolute", bottom: "20px", left: "20px",
                  background: "rgba(255,255,255,0.95)", borderRadius: "16px",
                  padding: "16px 20px",
                  boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
                  animation: "float 4s ease-in-out infinite 2s",
                }}>
                  <div style={{ color: "#64748B", fontSize: "12px", marginBottom: "4px" }}>AI Match Score</div>
                  <div style={{ fontWeight: 800, fontSize: "24px", color: "#0F172A" }}>94% <span style={{ color: "#10B981", fontSize: "14px" }}>↑</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <style>{`
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-12px); }
          }
        `}</style>
      </section>

      {/* ══════════ STATS ══════════ */}
      <section ref={statsRef} style={{ background: "#fff", padding: "64px 0", borderBottom: "1px solid #F1F5F9" }}>
        <div className="container">
          <div className="row g-4 text-center">
            {[
              { value: jobsCount, suffix: "+", label: "Active Jobs", icon: "💼" },
              { value: companiesCount, suffix: "+", label: "Companies", icon: "🏢" },
              { value: candidatesCount, suffix: "+", label: "Candidates", icon: "👥" },
              { value: successRate, suffix: "%", label: "Success Rate", icon: "🏆" },
            ].map((stat) => (
              <div key={stat.label} className="col-6 col-md-3">
                <div style={{ padding: "20px" }}>
                  <div style={{ fontSize: "32px", marginBottom: "8px" }}>{stat.icon}</div>
                  <div style={{ fontSize: "2.2rem", fontWeight: 800, color: "#1E40AF" }}>
                    {stat.value.toLocaleString()}{stat.suffix}
                  </div>
                  <div style={{ color: "#64748B", fontSize: "14px", marginTop: "4px" }}>{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ JOB CATEGORIES ══════════ */}
      <section style={{ background: "#F8FAFC", padding: "80px 0" }}>
        <div className="container">
          <div className="text-center mb-5">
            <span style={{ color: "#2563EB", fontWeight: 600, fontSize: "14px", letterSpacing: "0.1em" }}>EXPLORE BY FIELD</span>
            <h2 style={{ fontSize: "2.2rem", fontWeight: 800, marginTop: "8px" }}>Browse Job Categories</h2>
            <p style={{ color: "#64748B", maxWidth: "500px", margin: "12px auto 0" }}>
              Find opportunities across every industry, from tech to healthcare.
            </p>
          </div>
          <div className="row g-4">
            {categories.map((cat) => (
              <div key={cat.label} className="col-6 col-md-4 col-lg-2">
                <Link to="/jobs" style={{ textDecoration: "none" }}>
                  <div style={{
                    background: "#fff", borderRadius: "16px", padding: "24px 16px",
                    textAlign: "center", border: "2px solid #F1F5F9",
                    transition: "all 0.2s", cursor: "pointer",
                  }}
                    onMouseEnter={e => {
                      e.currentTarget.style.borderColor = "#3B82F6";
                      e.currentTarget.style.transform = "translateY(-4px)";
                      e.currentTarget.style.boxShadow = "0 12px 40px rgba(59,130,246,0.15)";
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.borderColor = "#F1F5F9";
                      e.currentTarget.style.transform = "translateY(0)";
                      e.currentTarget.style.boxShadow = "none";
                    }}
                  >
                    <div style={{ fontSize: "32px", marginBottom: "12px" }}>{cat.icon}</div>
                    <div style={{ fontWeight: 700, fontSize: "14px", color: "#0F172A" }}>{cat.label}</div>
                    <div style={{ color: "#2563EB", fontSize: "12px", marginTop: "4px" }}>{cat.count}</div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ FEATURED JOBS ══════════ */}
      <section style={{ background: "#fff", padding: "80px 0" }}>
        <div className="container">
          <div className="d-flex justify-content-between align-items-center mb-5">
            <div>
              <span style={{ color: "#2563EB", fontWeight: 600, fontSize: "14px", letterSpacing: "0.1em" }}>LATEST OPENINGS</span>
              <h2 style={{ fontSize: "2rem", fontWeight: 800, marginTop: "8px", marginBottom: 0 }}>Featured Jobs</h2>
            </div>
            <Link to="/jobs" style={{
              background: "#EFF6FF", color: "#2563EB", textDecoration: "none",
              padding: "10px 24px", borderRadius: "12px", fontWeight: 600, fontSize: "14px",
            }}>View All Jobs →</Link>
          </div>

          {jobs.length === 0 ? (
            <div className="text-center py-5">
              <div style={{ fontSize: "48px", marginBottom: "16px" }}>🔍</div>
              <p style={{ color: "#64748B" }}>Loading latest jobs...</p>
            </div>
          ) : (
            <div className="row g-4">
              {jobs.map((job) => (
                <div key={job.id} className="col-md-6 col-lg-4">
                  <Link to={`/jobs/${job.id}`} style={{ textDecoration: "none" }}>
                    <div style={{
                      background: "#fff", borderRadius: "16px", padding: "24px",
                      border: "2px solid #F1F5F9", height: "100%",
                      transition: "all 0.2s",
                    }}
                      onMouseEnter={e => {
                        e.currentTarget.style.borderColor = "#3B82F6";
                        e.currentTarget.style.boxShadow = "0 12px 40px rgba(59,130,246,0.12)";
                        e.currentTarget.style.transform = "translateY(-2px)";
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.borderColor = "#F1F5F9";
                        e.currentTarget.style.boxShadow = "none";
                        e.currentTarget.style.transform = "translateY(0)";
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "16px" }}>
                        <div style={{
                          width: 48, height: 48, borderRadius: "12px",
                          background: "linear-gradient(135deg, #EFF6FF, #DBEAFE)",
                          display: "flex", alignItems: "center", justifyContent: "center",
                          fontSize: "22px",
                        }}>💼</div>
                        <span style={{
                          background: job.status === "open" ? "#DCFCE7" : "#FEE2E2",
                          color: job.status === "open" ? "#16A34A" : "#DC2626",
                          padding: "4px 12px", borderRadius: "100px", fontSize: "12px", fontWeight: 600,
                        }}>{job.status === "open" ? "Open" : "Closed"}</span>
                      </div>
                      <h5 style={{ fontWeight: 700, color: "#0F172A", marginBottom: "4px" }}>{job.title}</h5>
                      <p style={{ color: "#2563EB", fontSize: "14px", fontWeight: 600, marginBottom: "12px" }}>{job.company}</p>
                      <div style={{ display: "flex", gap: "16px", fontSize: "13px", color: "#64748B", marginBottom: "16px" }}>
                        <span>📍 {job.location}</span>
                        <span>💰 {job.salary}</span>
                      </div>
                      <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                        <span style={{
                          background: "#F1F5F9", color: "#475569",
                          padding: "4px 12px", borderRadius: "100px", fontSize: "12px",
                        }}>{job.type || job.jobType}</span>
                        {job.experience && (
                          <span style={{
                            background: "#F1F5F9", color: "#475569",
                            padding: "4px 12px", borderRadius: "100px", fontSize: "12px",
                          }}>{job.experience}</span>
                        )}
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ══════════ HOW IT WORKS ══════════ */}
      <section style={{ background: "linear-gradient(135deg, #0F172A, #1E3A5F)", padding: "80px 0" }}>
        <div className="container">
          <div className="text-center mb-5">
            <span style={{ color: "#F59E0B", fontWeight: 600, fontSize: "14px", letterSpacing: "0.1em" }}>SIMPLE PROCESS</span>
            <h2 style={{ fontSize: "2.2rem", fontWeight: 800, color: "#fff", marginTop: "8px" }}>How It Works</h2>
            <p style={{ color: "#94A3B8", maxWidth: "500px", margin: "12px auto 0" }}>
              From signup to hired — we make the process effortless.
            </p>
          </div>
          <div className="row g-4">
            {steps.map((step, i) => (
              <div key={step.num} className="col-md-4">
                <div style={{
                  background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "20px", padding: "32px", height: "100%", position: "relative",
                }}>
                  <div style={{
                    fontSize: "48px", fontWeight: 900, color: "rgba(59,130,246,0.2)",
                    lineHeight: 1, marginBottom: "16px",
                  }}>{step.num}</div>
                  <h4 style={{ color: "#fff", fontWeight: 700, marginBottom: "12px" }}>{step.title}</h4>
                  <p style={{ color: "#94A3B8", lineHeight: 1.7, marginBottom: 0 }}>{step.desc}</p>
                  {i < steps.length - 1 && (
                    <div className="d-none d-md-block" style={{
                      position: "absolute", top: "50%", right: "-20px",
                      color: "#3B82F6", fontSize: "24px", zIndex: 2,
                    }}>→</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ FOR CANDIDATES / RECRUITERS ══════════ */}
      <section style={{ background: "#F8FAFC", padding: "80px 0" }}>
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6">
              <span style={{ color: "#2563EB", fontWeight: 600, fontSize: "14px", letterSpacing: "0.1em" }}>FOR CANDIDATES</span>
              <h2 style={{ fontSize: "2rem", fontWeight: 800, marginTop: "8px", marginBottom: "20px" }}>
                Land Your Dream Job Faster
              </h2>
              {[
                "AI-matched job recommendations based on your skills",
                "One-click apply with your saved resume",
                "Real-time application tracking dashboard",
                "Interview scheduling & notifications",
              ].map((item) => (
                <div key={item} style={{ display: "flex", gap: "12px", marginBottom: "16px", alignItems: "flex-start" }}>
                  <div style={{
                    width: 24, height: 24, borderRadius: "50%",
                    background: "#DCFCE7", color: "#16A34A",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "12px", flexShrink: 0, marginTop: "2px",
                  }}>✓</div>
                  <span style={{ color: "#374151" }}>{item}</span>
                </div>
              ))}
              <Link to="/register" style={{
                display: "inline-block", marginTop: "12px",
                background: "linear-gradient(135deg, #2563EB, #1D4ED8)",
                color: "#fff", textDecoration: "none",
                padding: "14px 32px", borderRadius: "12px", fontWeight: 700,
              }}>Start Job Search →</Link>
            </div>
            <div className="col-lg-6">
              <span style={{ color: "#7C3AED", fontWeight: 600, fontSize: "14px", letterSpacing: "0.1em" }}>FOR RECRUITERS</span>
              <h2 style={{ fontSize: "2rem", fontWeight: 800, marginTop: "8px", marginBottom: "20px" }}>
                Hire Top Talent Efficiently
              </h2>
              {[
                "Post jobs and reach thousands of qualified candidates",
                "AI-powered applicant scoring and ranking",
                "Integrated interview scheduling & calendar",
                "Full applicant tracking system with pipeline view",
              ].map((item) => (
                <div key={item} style={{ display: "flex", gap: "12px", marginBottom: "16px", alignItems: "flex-start" }}>
                  <div style={{
                    width: 24, height: 24, borderRadius: "50%",
                    background: "#EDE9FE", color: "#7C3AED",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "12px", flexShrink: 0, marginTop: "2px",
                  }}>✓</div>
                  <span style={{ color: "#374151" }}>{item}</span>
                </div>
              ))}
              <Link to="/register" style={{
                display: "inline-block", marginTop: "12px",
                background: "linear-gradient(135deg, #7C3AED, #6D28D9)",
                color: "#fff", textDecoration: "none",
                padding: "14px 32px", borderRadius: "12px", fontWeight: 700,
              }}>Post a Job →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ CTA ══════════ */}
      <section style={{
        background: "linear-gradient(135deg, #1E40AF, #7C3AED)",
        padding: "80px 0", textAlign: "center",
      }}>
        <div className="container">
          <h2 style={{ fontSize: "2.5rem", fontWeight: 800, color: "#fff", marginBottom: "16px" }}>
            Ready to Take the Next Step?
          </h2>
          <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "1.1rem", maxWidth: "500px", margin: "0 auto 36px" }}>
            Join 50,000+ professionals who found their dream job through our platform.
          </p>
          <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
            <Link to="/register" style={{
              background: "#fff", color: "#1E40AF",
              textDecoration: "none", padding: "16px 40px",
              borderRadius: "12px", fontWeight: 700, fontSize: "16px",
            }}>Get Started Free</Link>
            <Link to="/jobs" style={{
              background: "rgba(255,255,255,0.15)", color: "#fff",
              textDecoration: "none", padding: "16px 40px",
              borderRadius: "12px", fontWeight: 700, fontSize: "16px",
              border: "2px solid rgba(255,255,255,0.3)",
            }}>Browse Jobs</Link>
          </div>
        </div>
      </section>

      {/* ══════════ FOOTER ══════════ */}
      <footer style={{ background: "#0F172A", padding: "48px 0 24px", color: "#94A3B8" }}>
        <div className="container">
          <div className="row g-4 mb-4">
            <div className="col-md-4">
              <h4 style={{ color: "#fff", fontWeight: 800, marginBottom: "12px" }}>JobPortal</h4>
              <p style={{ fontSize: "14px", lineHeight: 1.7 }}>
                India's fastest growing AI-powered job portal connecting talent with opportunity.
              </p>
            </div>
            <div className="col-md-2">
              <h6 style={{ color: "#fff", fontWeight: 700, marginBottom: "12px" }}>For Candidates</h6>
              {["Browse Jobs", "Upload Resume", "My Applications"].map(l => (
                <div key={l} style={{ marginBottom: "8px", fontSize: "14px" }}>
                  <Link to="/jobs" style={{ color: "#94A3B8", textDecoration: "none" }}>{l}</Link>
                </div>
              ))}
            </div>
            <div className="col-md-2">
              <h6 style={{ color: "#fff", fontWeight: 700, marginBottom: "12px" }}>For Recruiters</h6>
              {["Post a Job", "Manage Jobs", "View Applicants"].map(l => (
                <div key={l} style={{ marginBottom: "8px", fontSize: "14px" }}>
                  <Link to="/login" style={{ color: "#94A3B8", textDecoration: "none" }}>{l}</Link>
                </div>
              ))}
            </div>
            <div className="col-md-4">
              <h6 style={{ color: "#fff", fontWeight: 700, marginBottom: "12px" }}>Get Started Today</h6>
              <Link to="/register" style={{
                display: "inline-block", background: "linear-gradient(135deg, #2563EB, #1D4ED8)",
                color: "#fff", textDecoration: "none", padding: "12px 24px",
                borderRadius: "10px", fontWeight: 600, fontSize: "14px",
              }}>Create Free Account</Link>
            </div>
          </div>
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: "24px", textAlign: "center", fontSize: "13px" }}>
            © 2026 JobPortal. Built with React, Node.js & Express.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;