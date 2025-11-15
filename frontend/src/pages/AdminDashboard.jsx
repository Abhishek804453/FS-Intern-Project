import React, { useEffect, useState } from 'react';
import API from '../api/axios';
import { Container, Typography, Box, Button, TextField, Table, TableHead, TableRow, TableCell, TableBody } from '@mui/material';

export default function AdminDashboard(){
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [filters, setFilters] = useState({ name:'', email:'', address:'', role:'' });
  useEffect(()=>{ loadStats(); loadUsers(); },[]);
  async function loadStats(){ const r = await API.get('/admin/stats'); setStats(r.data); }
  async function loadUsers(){ const r = await API.get('/admin/users', { params: filters }); setUsers(r.data); }
  return (
    <Container sx={{ mt:4 }}>
      <Typography variant="h5">Admin Dashboard</Typography>
      {stats && <Box sx={{ mt:2 }}><div>Total Users: {stats.total_users}</div><div>Total Stores: {stats.total_stores}</div><div>Total Ratings: {stats.total_ratings}</div></Box>}
      <Box sx={{ mt:3 }}>
        <Typography variant="h6">Users</Typography>
        <Box sx={{ my:1 }}>
          <TextField label="Name" value={filters.name} onChange={e=>setFilters({...filters, name:e.target.value})} sx={{ mr:1 }} />
          <TextField label="Email" value={filters.email} onChange={e=>setFilters({...filters, email:e.target.value})} sx={{ mr:1 }} />
          <TextField label="Address" value={filters.address} onChange={e=>setFilters({...filters, address:e.target.value})} sx={{ mr:1 }} />
          <TextField label="Role" value={filters.role} onChange={e=>setFilters({...filters, role:e.target.value})} sx={{ mr:1 }} />
          <Button variant="outlined" onClick={loadUsers}>Filter</Button>
        </Box>
        <Table>
          <TableHead><TableRow><TableCell>Name</TableCell><TableCell>Email</TableCell><TableCell>Address</TableCell><TableCell>Role</TableCell></TableRow></TableHead>
          <TableBody>{users.map(u=>(<TableRow key={u.id}><TableCell>{u.name}</TableCell><TableCell>{u.email}</TableCell><TableCell>{u.address}</TableCell><TableCell>{u.role}</TableCell></TableRow>))}</TableBody>
        </Table>
      </Box>
    </Container>
  );
}
