import { AppBar, Badge, Box, Button, Toolbar, Typography } from '@mui/material';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import { NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const navItems = [
  { label: 'Главная', to: '/', end: true },
  { label: 'Каталог', to: '/catalog' },
  { label: 'Заявка', to: '/order' }
];

export default function Header() {
  const { totalCount } = useCart();

  return (
    <AppBar position="sticky" elevation={0} color="transparent" className="site-appbar">
      <Toolbar className="site-toolbar">
        <Box component={NavLink} to="/" className="brand-link" aria-label="New-Balance — главная">
          <span className="brand-mark">N</span>
          <Box>
            <Typography variant="h6" component="span" className="brand-name">New-Balance</Typography>
            <Typography variant="caption" component="span" className="brand-caption">TECH STORE / STUDY PROJECT</Typography>
          </Box>
        </Box>

        <Box component="nav" aria-label="Основная навигация" className="main-nav">
          {navItems.map((item) => (
            <Button
              key={item.to}
              component={NavLink}
              to={item.to}
              end={item.end}
              color="inherit"
              className="nav-button"
            >
              {item.label}
            </Button>
          ))}
          <Button
            component={NavLink}
            to="/cart"
            color="inherit"
            className="nav-button cart-nav-button"
            startIcon={
              <Badge badgeContent={totalCount} color="primary" max={99}>
                <ShoppingCartOutlinedIcon />
              </Badge>
            }
          >
            Корзина
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
