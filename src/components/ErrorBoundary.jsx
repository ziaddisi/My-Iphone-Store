import { Component } from "react";
import { Alert, Button, Container, Stack, Typography } from "@mui/material";
class ErrorBoundary extends Component {
  constructor(props){ super(props); this.state={hasError:false}; }
  static getDerivedStateFromError(){ return {hasError:true}; }
  componentDidCatch(error,info){ console.error("Unhandled application error",error,info); }
  render(){ if(this.state.hasError){ return <Container maxWidth="sm" sx={{py:8}}><Stack spacing={3} alignItems="center"><Typography variant="h4">Something went wrong</Typography><Alert severity="error" sx={{width:"100%"}}>Refresh the page and try again.</Alert><Button variant="contained" onClick={()=>window.location.reload()}>Reload</Button></Stack></Container>; } return this.props.children; }
}
export default ErrorBoundary;
