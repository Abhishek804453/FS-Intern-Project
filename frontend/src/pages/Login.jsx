import React, { useState } from 'react';
import API from '../api/axios';
import { TextField, Button, Container, Typography, Box } from '@mui/material';

export default function Login(){
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');
  async function submit(e){
    e.preventDefault();
    try{
      const r = await API.post('/auth/login', { email, password });
      localStorage.setItem('token', r.data.token);
      localStorage.setItem('role', r.data.role);
      window.location = r.data.role === 'ADMIN' ? '/admin' : r.data.role === 'OWNER' ? '/owner' : '/stores';
    } catch (err) {
      setMsg(err.response?.data?.message || err.message);
    }
  }
  return (
    <Container maxWidth="sm">
      <Box sx={{ mt:8 }}>
        <Typography variant="h5">Login</Typography>
        <form onSubmit={submit}>
          <TextField label="Email" fullWidth margin="normal" value={email} onChange={e=>setEmail(e.target.value)} />
          <TextField label="Password" type="password" fullWidth margin="normal" value={password} onChange={e=>setPassword(e.target.value)} />
          <Button type="submit" variant="contained" sx={{ mt:2 }}>Login</Button>
        </form>
        {msg && <Typography color="error" sx={{ mt:2 }}>{msg}</Typography>}
        <Typography sx={{ mt:2 }}><a href="/signup">Signup</a></Typography>
      </Box>
    </Container>
  );
}
