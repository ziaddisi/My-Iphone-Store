import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { Alert, Box, Button, Container, Paper, Stack, TextField, Typography } from "@mui/material";
import { loginUser } from "../api/authApi";
import { useAuth } from "../context/AuthContext";
import { getApiErrorMessage } from "../utils/apiError";

function Login() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  if (isAuthenticated) return <Navigate to="/" replace />;
  const handleChange = (e) => setForm((c) => ({ ...c, [e.target.name]: e.target.value }));
  const handleSubmit = async (e) => {
    e.preventDefault(); setError("");
    if (!form.email.trim() || !form.password) return setError("Please enter your email and password.");
    try { setIsSubmitting(true); const data = await loginUser({ email: form.email.trim(), password: form.password }); login(data, form.email.trim()); navigate(location.state?.from?.pathname || "/", { replace: true }); }
    catch (requestError) { setError(getApiErrorMessage(requestError, "Login failed. Please check your details.")); }
    finally { setIsSubmitting(false); }
  };
  const sessionExpired = new URLSearchParams(location.search).get("reason") === "session-expired";
  return <Container maxWidth="sm" sx={{ py: 7 }}><Paper sx={{ p: { xs: 3, sm: 5 } }}><Typography variant="h4" mb={3}>Login</Typography><Stack spacing={2} component="form" onSubmit={handleSubmit} noValidate>
    {sessionExpired && <Alert severity="warning">Your session expired. Please log in again.</Alert>}{error && <Alert severity="error">{error}</Alert>}
    <TextField label="Email" name="email" type="email" autoComplete="email" value={form.email} onChange={handleChange} fullWidth />
    <TextField label="Password" name="password" type="password" autoComplete="current-password" value={form.password} onChange={handleChange} fullWidth />
    <Button type="submit" variant="contained" size="large" disabled={isSubmitting}>{isSubmitting ? "Logging in..." : "Login"}</Button>
  </Stack><Box mt={2} display="flex" justifyContent="space-between"><Button component={Link} to="/forgot-password">Forgot password?</Button><Button component={Link} to="/register">Create account</Button></Box></Paper></Container>;
}
export default Login;
