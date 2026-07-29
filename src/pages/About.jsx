import { Container, Paper, Stack, Typography } from "@mui/material";
import Navbar from "../components/Navbar"; import Footer from "../components/Footer";
function About(){return <><Navbar/><Container maxWidth="md" sx={{py:7}}><Paper sx={{p:{xs:3,md:6}}}><Stack spacing={2}><Typography variant="h3">About Us</Typography><Typography>Ziad iPhone Store is an online store specialized in Apple products.</Typography><Typography>We provide iPhones, Apple Watches, AirPods and accessories.</Typography></Stack></Paper></Container><Footer/></>}; export default About;
