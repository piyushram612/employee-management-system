import React from 'react';
import { Grid, Paper, Typography } from '@mui/material';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
    const { currentUser } = useAuth();

    return (
        <Grid container spacing={3}>
            <Grid item xs={12}>
                <Typography variant="h4" gutterBottom>
                    Welcome, {currentUser?.username}!
                </Typography>
            </Grid>

            <Grid item xs={12} md={4}>
                <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column', height: 140 }}>
                    <Typography component="h2" variant="h6" color="primary" gutterBottom>
                        Total Employees
                    </Typography>
                    <Typography component="p" variant="h3">
                        24
                    </Typography>
                    <Typography color="text.secondary" sx={{ flex: 1 }}>
                        Active now
                    </Typography>
                </Paper>
            </Grid>

            <Grid item xs={12} md={4}>
                <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column', height: 140 }}>
                    <Typography component="h2" variant="h6" color="primary" gutterBottom>
                        On Leave Today
                    </Typography>
                    <Typography component="p" variant="h3">
                        3
                    </Typography>
                    <Typography color="text.secondary" sx={{ flex: 1 }}>
                        View details
                    </Typography>
                </Paper>
            </Grid>

            <Grid item xs={12} md={4}>
                <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column', height: 140 }}>
                    <Typography component="h2" variant="h6" color="primary" gutterBottom>
                        Pending Requests
                    </Typography>
                    <Typography component="p" variant="h3">
                        5
                    </Typography>
                    <Typography color="text.secondary" sx={{ flex: 1 }}>
                        Action needed
                    </Typography>
                </Paper>
            </Grid>
        </Grid>
    );
};

export default Dashboard;
