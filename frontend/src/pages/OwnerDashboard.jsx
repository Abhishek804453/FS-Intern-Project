import React, { useEffect, useState } from 'react';
import API from '../api/axios';
import { Container, Typography, List, ListItem } from '@mui/material';

export default function OwnerDashboard(){
  const [data, setData] = useState(null);
  useEffect(()=>{ load(); },[]);
  async function load(){
    try{ const r = await API.get('/ratings/owner/store'); setData(r.data); } catch(e){ console.error(e); }
  }
  return (
    <Container sx={{ mt:4 }}>
      <Typography variant="h5">Owner Dashboard</Typography>
      {data ? (
        <div>
          <Typography variant="h6">{data.store.name}</Typography>
          <div>Average rating: {data.average ?? 'N/A'}</div>
          <List>
            {data.ratings.map(rt=>(<ListItem key={rt.id}>{rt.user?.name ?? rt.user_id}: {rt.rating}</ListItem>))}
          </List>
        </div>
      ) : <div>Loading...</div>}
    </Container>
  );
}
