import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { AppBar, Box, Button, Container, Drawer, IconButton, Stack, Toolbar, Typography } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import { useAuth } from "../context/AuthContext";
import useUiStore from "../store/uiStore";

function Navbar(){
 const {token,logout,user}=useAuth(); const {t}=useTranslation(); const {language,setLanguage,theme,toggleTheme}=useUiStore(); const [open,setOpen]=useState(false);
 const links=[['/',t('home')],['/categories',t('categories')],['/products',t('products')],['/cart',t('cart')],['/about',t('about')],...(!token?[['/login',t('login')],['/register',t('register')]]:[['/profile',t('profile')],['/orders',t('orders')],['/admin',t('admin')]])];
 const menu=<Stack direction={{xs:'column',md:'row'}} spacing={1} alignItems={{xs:'stretch',md:'center'}}>{links.map(([to,label])=><Button key={to} component={NavLink} to={to} onClick={()=>setOpen(false)} sx={{color:'inherit','&.active':{bgcolor:'action.selected'}}}>{label}</Button>)}{token&&<Typography variant="body2" color="text.secondary">👤 {user?.name||user?.email||t('customer')}</Typography>}<Button variant="outlined" onClick={()=>setLanguage(language==='en'?'ar':'en')}>{t('language')}</Button><Button variant="outlined" onClick={toggleTheme}>{theme==='light'?`🌙 ${t('themeDark')}`:`☀️ ${t('themeLight')}`}</Button>{token&&<Button color="error" variant="outlined" onClick={logout}>{t('logout')}</Button>}</Stack>;
 return <AppBar position="sticky" color="inherit" elevation={1}><Container maxWidth="xl"><Toolbar disableGutters sx={{gap:2}}><Typography component={NavLink} to="/" variant="h6" sx={{textDecoration:'none',color:'inherit',fontWeight:800,flexGrow:{xs:1,md:0}}}>🍏 {t('brand')}</Typography><Box sx={{display:{xs:'none',md:'block'},flexGrow:1,ml:2}}>{menu}</Box><IconButton sx={{display:{md:'none'}}} onClick={()=>setOpen(true)}><MenuIcon/></IconButton></Toolbar></Container><Drawer anchor={language==='ar'?'right':'left'} open={open} onClose={()=>setOpen(false)}><Box sx={{width:290,p:2}}><Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}><Typography variant="h6">{t('brand')}</Typography><IconButton onClick={()=>setOpen(false)}><CloseIcon/></IconButton></Stack>{menu}</Box></Drawer></AppBar>;
}
export default Navbar;
