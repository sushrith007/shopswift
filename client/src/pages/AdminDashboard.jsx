import { useState, useEffect } from 'react';
import { Container, Tabs, Tab, Box, Typography } from '@mui/material';
import AdminProductsTable from '../sections/admin/AdminProductsTable';
import AdminOrdersTable from '../sections/admin/AdminOrdersTable';
import AdminUsersTable from '../sections/admin/AdminUsersTable';

function a11yProps(index) {
  return {
    id: `tab-${index}`,
    'aria-controls': `panel-${index}`,
  };
}

export default function AdminDashboard() {
  const [tab, setTab] = useState(() => {
    // Restore last opened tab from localStorage
    const saved = localStorage.getItem('adminDashboardTab');
    return saved ? Number(saved) : 0;
  });

  useEffect(() => {
    localStorage.setItem('adminDashboardTab', tab);
  }, [tab]);

  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h4" sx={{ fontWeight: 800, mb: 2 }}>
        Admin Dashboard
      </Typography>

      <Tabs
        value={tab}
        onChange={(_, v) => setTab(v)}
        aria-label="Admin tabs"
        sx={{
          mb: 3,
          borderBottom: 1,
          borderColor: 'divider',
          flexWrap: 'wrap',
        }}
      >
        <Tab label="Products" {...a11yProps(0)} />
        <Tab label="Orders" {...a11yProps(1)} />
        <Tab label="Users" {...a11yProps(2)} />
      </Tabs>

      <Box
        role="tabpanel"
        id="panel-0"
        aria-labelledby="tab-0"
        hidden={tab !== 0}
      >
        {tab === 0 && <AdminProductsTable />}
      </Box>

      <Box
        role="tabpanel"
        id="panel-1"
        aria-labelledby="tab-1"
        hidden={tab !== 1}
      >
        {tab === 1 && <AdminOrdersTable />}
      </Box>

      <Box
        role="tabpanel"
        id="panel-2"
        aria-labelledby="tab-2"
        hidden={tab !== 2}
      >
        {tab === 2 && <AdminUsersTable />}
      </Box>
    </Container>
  );
}
