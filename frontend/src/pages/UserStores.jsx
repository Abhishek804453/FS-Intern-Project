import React, { useEffect, useState } from 'react';
import API from '../api/axios';
import { Container, Typography, Table, TableBody, TableCell, TableHead, TableRow, Button, TextField, Box } from '@mui/material';

export default function UserStores(){
  const [stores, setStores] = useState([]);
  const [msg, setMsg] = useState('');
  const [q, setQ] = useState({ name:'', address:'' });
  useEffect(()=>{ load(); },[]);
  async function load(params){
    try{
      const r = await API.get('/stores', { params: params || q });
      setStores(r.data);
    } catch (err) {
      setMsg(err.message);
    }
  }
  async function submitRating(storeId, value){
    try{
      await API.post('/ratings', { store_id: storeId, rating: value });
      load();
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  }
  async function updateRating(storeId, value){
    try {
      await API.put('/ratings/' + storeId, { rating: value });
      load();
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  }
  return (
    <Container sx={{ mt:4 }}>
      <Typography variant="h5">Stores</Typography>
      <Box sx={{ mt:2, mb:2 }}>
        <TextField label="Search Name" value={q.name} onChange={e=>setQ({...q, name:e.target.value})} sx={{ mr:1 }} />
        <TextField label="Search Address" value={q.address} onChange={e=>setQ({...q, address:e.target.value})} sx={{ mr:1 }} />
        <Button variant="outlined" onClick={()=>load(q)}>Search</Button>
      </Box>
      <Table>
        <TableHead>
          <TableRow><TableCell>Name</TableCell><TableCell>Address</TableCell><TableCell>Average</TableCell><TableCell>Your Rating</TableCell><TableCell>Action</TableCell></TableRow>
        </TableHead>
        <TableBody>
          {stores.map(s=>(
            <TableRow key={s.id}>
              <TableCell>{s.name}</TableCell>
              <TableCell>{s.address}</TableCell>
              <TableCell>{s.average_rating ?? '-'}</TableCell>
              <TableCell>{s.user_rating ?? '-'}</TableCell>
              <TableCell>
                {s.user_rating ? (
                  <>
                    <Button onClick={()=>updateRating(s.id, Math.max(1, s.user_rating-1))}>-</Button>
                    <Button onClick={()=>updateRating(s.id, Math.min(5, s.user_rating+1))}>+</Button>
                  </>
                ) : (
                  <>
                    {[1,2,3,4,5].map(v=>(<Button key={v} onClick={()=>submitRating(s.id,v)}>{v}</Button>))}
                  </>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {msg && <Typography color="error">{msg}</Typography>}
    </Container>
  );
}
