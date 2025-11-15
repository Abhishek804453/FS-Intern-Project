import React, { useState } from 'react';
import API from '../api/axios';
import { TextField, Button, Container, Typography, Box } from '@mui/material';

export default function Signup(){
  const [form, setForm] = useState({ name:'', email:'', address:'', password:'' });
  const [msg, setMsg] = useState('');
  async function submit(e){
    e.preventDefault();
    try {
      await API.post('/auth/signup', form);
      alert('Signup success. Login now.');
      window.location = '/login';
    } catch (err) {
      setMsg(err.response?.data?.message || err.message);
    }
  }
  return (
    <Container maxWidth="sm">
      <Box sx={{ mt:8 }}>
        <Typography variant="h5">Signup</Typography>
        <form onSubmit={submit}>
          <TextField label="Full Name (20-60 chars)" fullWidth margin="normal" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />
          <TextField label="Email" fullWidth margin="normal" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
          <TextField label="Address" fullWidth margin="normal" value={form.address} onChange={e=>setForm({...form,address:e.target.value})} />
          <TextField label="Password" type="password" fullWidth margin="normal" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} />
          <Button type="submit" variant="contained" sx={{ mt:2 }}>Signup</Button>
        </form>
        {msg && <Typography color="error" sx={{ mt:2 }}>{msg}</Typography>}
      </Box>
    </Container>
  );
}
