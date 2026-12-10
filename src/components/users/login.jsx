import React, { Component } from 'react';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import CssBaseline from '@mui/material/CssBaseline';
import Avatar from '@mui/material/Avatar';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import Grid from '@mui/material/Grid';
import Link from '@mui/material/Link';

export const Login = props => {

  
  let { 
    email , 
    password , 
    handleInputChange,
    handleInputSubmit,
    rememberMe
  } = props

  return (
    <Container component="main" maxWidth="xs">
    <CssBaseline />
    <div style={{ marginTop: 64, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <Avatar sx={{ m: 1, bgcolor: 'secondary.main' }}>
        <LockOutlinedIcon/>
      </Avatar>
    
    <Typography component="h1" variant="h5">
      Sign in
    </Typography>
    <form style={{ width: '100%', marginTop: 8 }} noValidate onSubmit={handleInputSubmit} >
        <TextField
          variant="outlined"
          margin="normal"
          required
          fullWidth
          id="email"
          name="email"
          autoComplete="email"
          value = { email }
          label = "Email"
          onChange = { handleInputChange }
          
          autoFocus
        />
        <TextField
          variant="outlined"
          margin="normal"
          required
          fullWidth
          id="password"
          name="password"
          type="password"
          value = { password }
          label="Password"
          onChange = { handleInputChange }
          
          autoComplete="current-password"
        />
        <FormControlLabel
            control={<Checkbox value="remember" color="primary"checked={rememberMe} onChange={handleInputChange} />}
            label="Remember me"
          />
      <Button 
        variant="contained"
        color="primary"
        fullWidth
        type="submit"
        sx={{ mt: 3, mb: 2 }}
      >
        Login
      </Button>
      <Grid container>
        <Grid size="grow">
          <Link href="#" variant="body2">
            Forgot password?
          </Link>
        </Grid>
        <Grid>
          <Link href="#" variant="body2">
            {"Don't have an account? Sign Up"}
          </Link>
        </Grid>
      </Grid>
    </form>
    </div>
  </Container>
  )

}



export class LoginForm extends Component {
  render() {    
    let { 
      email , 
      email_v, 
      password_v, 
      password , 
      handleInputChange,
      handleInputSubmit,
      rememberMe
    } = this.props
    return (
      < LoginForm
      email={email}
      email_v={email_v}
      password_v={password_v} 
      password={password}
      handleInputChange={handleInputChange}
      handleInputSubmit={handleInputSubmit}
      rememberMe={rememberMe}
      />
    );
  }
}

export default Login;
