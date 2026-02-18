import React, { useState, useEffect } from 'react';
import {
    Box, Button, Container, Paper, Table, TableBody, TableCell,
    TableContainer, TableHead, TableRow, Typography, Alert
} from '@mui/material';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const Attendance = () => {
    const { currentUser } = useAuth();
    const [attendance, setAttendance] = useState([]);
    const [employeeId, setEmployeeId] = useState(null);
    const [message, setMessage] = useState('');

    useEffect(() => {
        const fetchEmpId = async () => {
            try {
                const res = await api.get(`/employees/user/${currentUser.id}`);
                setEmployeeId(res.data.id);
                fetchHistory(res.data.id);
            } catch (e) {
                console.log("Not an employee yet?");
            }
        };
        fetchEmpId();
    }, [currentUser]);

    const fetchHistory = async (empId) => {
        if (!empId) return;
        try {
            const response = await api.get(`/attendance/employee/${empId}`);
            setAttendance(response.data);
        } catch (error) {
            console.error('Failed to fetch attendance', error);
        }
    };

    const handleCheckIn = async () => {
        try {
            await api.post(`/attendance/check-in/${employeeId}`);
            setMessage('Checked in successfully!');
            fetchHistory(employeeId);
        } catch (error) {
            setMessage(error.response?.data?.message || 'Check-in failed');
        }
    };

    const handleCheckOut = async () => {
        try {
            await api.post(`/attendance/check-out/${employeeId}`);
            setMessage('Checked out successfully!');
            fetchHistory(employeeId);
        } catch (error) {
            setMessage(error.response?.data?.message || 'Check-out failed');
        }
    };

    return (
        <Container maxWidth="lg">
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                <Typography variant="h4">Attendance</Typography>
                <Box>
                    <Button variant="contained" color="success" onClick={handleCheckIn} sx={{ mr: 2 }} disabled={!employeeId}>
                        Check In
                    </Button>
                    <Button variant="contained" color="warning" onClick={handleCheckOut} disabled={!employeeId}>
                        Check Out
                    </Button>
                </Box>
            </Box>

            {message && <Alert severity="info" sx={{ mb: 2 }}>{message}</Alert>}

            <TableContainer component={Paper}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Date</TableCell>
                            <TableCell>Check In</TableCell>
                            <TableCell>Check Out</TableCell>
                            <TableCell>Status</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {attendance.map((record) => (
                            <TableRow key={record.id}>
                                <TableCell>{record.date}</TableCell>
                                <TableCell>{record.checkInTime ? new Date(record.checkInTime).toLocaleTimeString() : '-'}</TableCell>
                                <TableCell>{record.checkOutTime ? new Date(record.checkOutTime).toLocaleTimeString() : '-'}</TableCell>
                                <TableCell>{record.status}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Container>
    );
};

export default Attendance;
