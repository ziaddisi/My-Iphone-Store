import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Alert, Button, Container, Paper, Stack, TextField, Typography } from "@mui/material";
import { registerUser } from "../api/authApi";
import { getApiErrorMessage } from "../utils/apiError";
const initialForm = { email: "", password: "", confirmPassword: "", userName: "", fullName: "", phoneNumber: "" };
function Register() {
  const navigate = useNavigate(); const [form, setForm] = useState(initialForm); const [error, setError] = useState(""); const [isSubmitting, setIsSubmitting] = useState(false);
  const handleChange = (e) => setForm((c) => ({ ...c, [e.target.name]: e.target.value }));
  const handleSubmit = async (e) => { e.preventDefault(); setError(""); if (Object.values(form).some((v) => !v.trim())) return setError("Please fill in all fields."); if (form.password.length < 8) return setError("Password must be at least 8 characters."); if (form.password !== form.confirmPassword) return setError("Password confirmation does not match."); try { setIsSubmitting(true); await registerUser({ ...form, email: form.email.trim(), userName: form.userName.trim(), fullName: form.fullName.trim(), phoneNumber: form.phoneNumber.trim() }); navigate("/login", { replace: true, state: { registered: true } }); } catch (err) { setError(getApiErrorMessage(err, "Registration failed.")); } finally { setIsSubmitting(false); } };
  const fields = [["email","Email","email","email"],["userName","Username","text","username"],["fullName","Full name","text","name"],["phoneNumber","Phone number","tel","tel"],["password","Password","password","new-password"],["confirmPassword","Confirm password","password","new-password"]];
  return <Container maxWidth="sm" sx={{ py: 7 }}><Paper sx={{ p: { xs: 3, sm: 5 } }}><Typography variant="h4" mb={3}>Create account</Typography><Stack spacing={2} component="form" onSubmit={handleSubmit} noValidate>{error && <Alert severity="error">{error}</Alert>}{fields.map(([name,label,type,autoComplete]) => <TextField key={name} name={name} label={label} type={type} autoComplete={autoComplete} value={form[name]} onChange={handleChange} fullWidth />)}<Button type="submit" variant="contained" color="success" size="large" disabled={isSubmitting}>{isSubmitting ? "Creating account..." : "Register"}</Button></Stack><Typography mt={2}>Already registered? <Link to="/login">Login</Link></Typography></Paper></Container>;
}
export default Register;
