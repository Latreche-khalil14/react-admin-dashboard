import React, { useState } from "react";
import {
  Box,
  Button,
  Checkbox,
  FormControl,
  FormControlLabel,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
  useTheme,
  IconButton,
  InputAdornment,
  CircularProgress,
  Alert,
} from "@mui/material";
import {
  Visibility,
  VisibilityOff,
  EmailOutlined,
  LockOutlined,
  PersonOutlined,
  DashboardOutlined,
  PeopleOutlined,
  BarChartOutlined,
  CalendarTodayOutlined,
} from "@mui/icons-material";
import { useOutletContext, useNavigate } from "react-router-dom";

// ─── Feature list shown on the left panel ────────────────────────────────────
const FEATURES = [
  { icon: <DashboardOutlined />, label: "Real-time Analytics Dashboard" },
  { icon: <PeopleOutlined />,    label: "Team & User Management" },
  { icon: <BarChartOutlined />,  label: "Advanced Reports & Charts" },
  { icon: <CalendarTodayOutlined />, label: "Integrated Calendar & Events" },
];

const Login = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const { setUser } = /** @type {any} */ (useOutletContext());

  const isDark = theme.palette.mode === "dark";

  // Form switching
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);

  // Inputs
  const [username, setUsername]           = useState("");
  const [email, setEmail]                 = useState("");
  const [password, setPassword]           = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole]                   = useState("Admin");
  const [showPassword, setShowPassword]   = useState(false);
  const [rememberMe, setRememberMe]       = useState(false);

  // Errors
  const [errors, setErrors] = useState({
    username: "", email: "", password: "", confirmPassword: "", general: "",
  });

  // ─── Local users DB helpers ───────────────────────────────────────────────
  const getUsersDb = () => {
    const saved = localStorage.getItem("users_db");
    if (saved) return JSON.parse(saved);
    const defaultUsers = [{
      id: 1, name: "Admin", email: "admin@acme.com", password: "admin123", role: "Admin",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80",
    }];
    localStorage.setItem("users_db", JSON.stringify(defaultUsers));
    return defaultUsers;
  };

  const saveUsersDb = (users) => localStorage.setItem("users_db", JSON.stringify(users));

  const getAvatarUrl = (r) =>
    r === "Admin"
      ? "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80"
      : r === "Manager"
      ? "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&q=80"
      : "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80";
  // ─────────────────────────────────────────────────────────────────────────

  const clearErr = { username: "", email: "", password: "", confirmPassword: "", general: "" };

  const handleToggleMode = () => {
    setIsLogin(!isLogin);
    setErrors(clearErr);
    setUsername(""); setEmail(""); setPassword(""); setConfirmPassword("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrors(clearErr);

    let hasErrors = false;
    const newErrors = { ...clearErr };

    if (!isLogin && !username.trim()) { newErrors.username = "Full name is required."; hasErrors = true; }
    if (!isLogin && !email.trim()) { newErrors.email = "Email is required."; hasErrors = true; }
    else if (!isLogin && !/\S+@\S+\.\S+/.test(email)) { newErrors.email = "Invalid email format."; hasErrors = true; }
    if (isLogin && !username.trim()) { newErrors.general = "Please enter your email address."; hasErrors = true; }
    if (!password) { newErrors.password = "Password is required."; hasErrors = true; }
    else if (password.length < 6) { newErrors.password = "Minimum 6 characters required."; hasErrors = true; }
    if (!isLogin && password !== confirmPassword) { newErrors.confirmPassword = "Passwords do not match."; hasErrors = true; }

    if (hasErrors) { setErrors(newErrors); return; }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      const usersDb = getUsersDb();

      if (isLogin) {
        const loginEmail = username.trim().toLowerCase();
        const matched = usersDb.find(
          (u) => u.email.toLowerCase() === loginEmail && u.password === password
        );
        if (!matched) {
          setErrors((p) => ({ ...p, general: "Invalid email or password. Please try again." }));
          return;
        }
        const sessionUser = { name: matched.name, role: matched.role, avatar: matched.avatar };
        localStorage.setItem("user", JSON.stringify(sessionUser));
        setUser(sessionUser);
        navigate("/");
      } else {
        const regEmail = email.trim().toLowerCase();
        if (usersDb.find((u) => u.email.toLowerCase() === regEmail)) {
          setErrors((p) => ({ ...p, email: "This email is already registered." }));
          return;
        }
        const newUser = {
          id: usersDb.length + 1,
          name: username.trim(), email: regEmail, password, role,
          avatar: getAvatarUrl(role),
        };
        saveUsersDb([...usersDb, newUser]);
        const sessionUser = { name: newUser.name, role: newUser.role, avatar: newUser.avatar };
        localStorage.setItem("user", JSON.stringify(sessionUser));
        setUser(sessionUser);
        navigate("/");
      }
    }, 900);
  };

  // ─── Shared color tokens matching the dashboard theme ────────────────────
  const bg        = isDark ? "#141b2d" : "#f4f6f8";
  const panelBg   = isDark ? "#1f2940" : "#ffffff";
  const leftBg    = isDark ? "#1a2236" : "#f0f4ff";
  const borderCol = isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.10)";
  const accentCol = theme.palette.primary.main;       // uses MUI primary (blue)
  const textPri   = theme.palette.text.primary;
  const textSec   = theme.palette.text.secondary;

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        bgcolor: bg,
        fontFamily: "'Roboto', sans-serif",
      }}
    >
      {/* ── Left brand/info panel ─────────────────────────────────────── */}
      <Box
        sx={{
          display: { xs: "none", md: "flex" },
          flexDirection: "column",
          justifyContent: "center",
          width: "45%",
          bgcolor: leftBg,
          borderRight: `1px solid ${borderCol}`,
          px: 7,
          py: 8,
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Subtle background accent circle */}
        <Box
          sx={{
            position: "absolute",
            top: -80,
            right: -80,
            width: 300,
            height: 300,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${accentCol}22 0%, transparent 70%)`,
            pointerEvents: "none",
          }}
        />
        <Box
          sx={{
            position: "absolute",
            bottom: -60,
            left: -60,
            width: 250,
            height: 250,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${accentCol}18 0%, transparent 70%)`,
            pointerEvents: "none",
          }}
        />



        {/* Headline */}
        <Typography
          variant="h4"
          fontWeight={800}
          sx={{ color: textPri, mb: 1.5, lineHeight: 1.25 }}
        >
          Manage everything<br />in one place.
        </Typography>
        <Typography
          variant="body1"
          sx={{ color: textSec, mb: 5, lineHeight: 1.7 }}
        >
          The all-in-one enterprise dashboard for teams who
          move fast and stay in control.
        </Typography>

        {/* Feature list */}
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
          {FEATURES.map((f, i) => (
            <Box key={i} sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <Box
                sx={{
                  width: 38,
                  height: 38,
                  borderRadius: "9px",
                  bgcolor: isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.05)",
                  border: `1px solid ${borderCol}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: accentCol,
                  flexShrink: 0,
                }}
              >
                {f.icon}
              </Box>
              <Typography variant="body2" sx={{ color: textPri, fontWeight: 500 }}>
                {f.label}
              </Typography>
            </Box>
          ))}
        </Box>

        {/* Footer note */}
        <Typography
          variant="caption"
          sx={{ color: textSec, mt: 8, display: "block" }}
        >
          © 2026 Admin Dashboard. All rights reserved.
        </Typography>
      </Box>

      {/* ── Right form panel ──────────────────────────────────────────── */}
      <Box
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          px: { xs: 3, sm: 6, md: 8 },
          py: 6,
          bgcolor: panelBg,
          overflowY: "auto",
        }}
      >
        <Box sx={{ width: "100%", maxWidth: 420 }}>

          {/* Heading */}
          <Typography variant="h5" fontWeight={700} sx={{ color: textPri, mb: 0.5 }}>
            {isLogin ? "Sign in to your account" : "Create a new account"}
          </Typography>
          <Typography variant="body2" sx={{ color: textSec, mb: 3.5 }}>
            {isLogin
              ? "Enter your credentials to access the dashboard."
              : "Fill in the details below to get started."}
          </Typography>

          {/* General error alert */}
          {errors.general && (
            <Alert severity="error" sx={{ mb: 2.5, borderRadius: 2 }}>
              {errors.general}
            </Alert>
          )}

          {/* Form */}
          <Box component="form" onSubmit={handleSubmit} noValidate>

            {/* Full Name — register only */}
            {!isLogin && (
              <TextField
                margin="normal"
                required
                fullWidth
                label="Full Name"
                name="username"
                autoComplete="name"
                autoFocus
                value={username}
                onChange={(e) => { setUsername(e.target.value); setErrors((p) => ({ ...p, username: "" })); }}
                error={!!errors.username}
                helperText={errors.username}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PersonOutlined fontSize="small" color="action" />
                    </InputAdornment>
                  ),
                }}
              />
            )}

            {/* Email — register only */}
            {!isLogin && (
              <TextField
                margin="normal"
                required
                fullWidth
                label="Email Address"
                name="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setErrors((p) => ({ ...p, email: "" })); }}
                error={!!errors.email}
                helperText={errors.email}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <EmailOutlined fontSize="small" color="action" />
                    </InputAdornment>
                  ),
                }}
              />
            )}

            {/* Email (login) */}
            {isLogin && (
              <TextField
                margin="normal"
                required
                fullWidth
                label="Email Address"
                name="username"
                autoComplete="email"
                autoFocus
                value={username}
                onChange={(e) => { setUsername(e.target.value); setErrors((p) => ({ ...p, general: "" })); }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <EmailOutlined fontSize="small" color="action" />
                    </InputAdornment>
                  ),
                }}
              />
            )}

            {/* Password */}
            <TextField
              margin="normal"
              required
              fullWidth
              name="password"
              label="Password"
              type={showPassword ? "text" : "password"}
              autoComplete={isLogin ? "current-password" : "new-password"}
              value={password}
              onChange={(e) => { setPassword(e.target.value); setErrors((p) => ({ ...p, password: "" })); }}
              error={!!errors.password}
              helperText={errors.password}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LockOutlined fontSize="small" color="action" />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowPassword(!showPassword)} edge="end" size="small">
                      {showPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            {/* Confirm Password — register only */}
            {!isLogin && (
              <TextField
                margin="normal"
                required
                fullWidth
                name="confirmPassword"
                label="Confirm Password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => { setConfirmPassword(e.target.value); setErrors((p) => ({ ...p, confirmPassword: "" })); }}
                error={!!errors.confirmPassword}
                helperText={errors.confirmPassword}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockOutlined fontSize="small" color="action" />
                    </InputAdornment>
                  ),
                }}
              />
            )}

            {/* Access Level — always visible */}
            <FormControl fullWidth margin="normal" size="medium">
              <InputLabel id="role-label">Access Level</InputLabel>
              <Select
                labelId="role-label"
                id="role"
                value={role}
                label="Access Level"
                onChange={(e) => setRole(e.target.value)}
              >
                <MenuItem value="Admin">Administrator</MenuItem>
                <MenuItem value="Manager">Manager</MenuItem>
                <MenuItem value="User">Standard User</MenuItem>
              </Select>
            </FormControl>

            {/* Remember me / Forgot */}
            {isLogin && (
              <Box display="flex" justifyContent="space-between" alignItems="center" mt={1} mb={0.5}>
                <FormControlLabel
                  control={
                    <Checkbox
                      size="small"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      color="primary"
                    />
                  }
                  label={<Typography variant="body2">Remember me</Typography>}
                />
                <Typography
                  variant="body2"
                  sx={{ color: accentCol, cursor: "pointer", fontWeight: 500, "&:hover": { textDecoration: "underline" } }}
                >
                  Forgot password?
                </Typography>
              </Box>
            )}

            {/* Submit */}
            <Button
              type="submit"
              fullWidth
              variant="contained"
              disabled={loading}
              sx={{
                mt: 2.5,
                mb: 2,
                py: 1.4,
                fontWeight: 600,
                fontSize: "0.95rem",
                textTransform: "none",
                borderRadius: 1.5,
                boxShadow: "none",
                "&:hover": { boxShadow: "none", opacity: 0.9 },
              }}
            >
              {loading
                ? <CircularProgress size={22} color="inherit" />
                : isLogin ? "Sign In" : "Create Account"
              }
            </Button>

            {/* Toggle */}
            <Typography variant="body2" align="center" sx={{ color: textSec, mt: 1 }}>
              {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
              <Box
                component="span"
                onClick={handleToggleMode}
                sx={{
                  color: accentCol,
                  cursor: "pointer",
                  fontWeight: 600,
                  "&:hover": { textDecoration: "underline" },
                }}
              >
                {isLogin ? "Register" : "Sign in"}
              </Box>
            </Typography>

          </Box>

          {/* Default credentials hint */}
          <Box
            sx={{
              mt: 4,
              p: 2,
              borderRadius: 2,
              bgcolor: isDark ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.03)",
              border: `1px solid ${borderCol}`,
            }}
          >
            <Typography variant="caption" display="block" sx={{ color: textSec, fontWeight: 600, mb: 0.5 }}>
              Default Admin Account
            </Typography>
            <Typography variant="caption" sx={{ color: textSec }}>
              Email: <strong>admin@acme.com</strong> &nbsp;|&nbsp; Password: <strong>admin123</strong>
            </Typography>
          </Box>

        </Box>
      </Box>
    </Box>
  );
};

export default Login;
