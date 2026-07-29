import { Button, Container, Paper, Stack, Typography } from "@mui/material"; import CheckCircleIcon from "@mui/icons-material/CheckCircle"; import { Link, useSearchParams } from "react-router-dom"; import Navbar from "../components/Navbar"; import Footer from "../components/Footer";
function Success(){const [params]=useSearchParams();
    const orderId=params.get('orderId');return <><Navbar/>
    <Container maxWidth="sm" sx={{py:8}}
    ><Paper sx={{p:6,textAlign:'center'}}>
        <Stack spacing={2} alignItems="center">
            <CheckCircleIcon color="success" sx={{fontSize:72}}/>
            <Typography variant="h3">Order confirmed</Typography>
            {orderId&&<Typography color="text.secondary">Order #{orderId}</Typography>}
            <Stack direction={{xs:'column',sm:'row'}} spacing={2}>
                <Button component={Link} to="/orders" variant="contained">View my orders</Button>
                <Button component={Link} to="/products" variant="contained">
                Continue shopping
                </Button>
                </Stack></Stack></Paper></Container><Footer/></>}; 
                export default Success;
