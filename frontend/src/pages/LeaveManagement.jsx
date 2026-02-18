import React, { useState, useEffect } from 'react';
import {
    Box, Button, Container, Dialog, DialogActions, DialogContent,
    DialogTitle, Paper, Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, TextField, Typography, MenuItem, Select, FormControl, InputLabel
} from '@mui/material';
import api from '../services/api';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useAuth } from '../context/AuthContext';

const LeaveManagement = () => {
    const { currentUser } = useAuth();
    const [leaves, setLeaves] = useState([]);
    const [open, setOpen] = useState(false);

    // In real app, fetch employee ID linked to current user
    // For demo, we might need to look it up or assume functionality
    const [employeeId, setEmployeeId] = useState(null);

    useEffect(() => {
        // Retrieve Employee ID for Current User (Mock or API call)
        const fetchEmpId = async () => {
            try {
                // Assuming we have an endpoint that finds employee by user ID
                // Or we stored it in local storage. 
                // For now, simpler: getAll leaves if Admin, or own leaves if Employee.
                // Let's assume user has employeeId in their profile or we fetch it.
                const res = await api.get(`/employees/user/${currentUser.id}`);
                setEmployeeId(res.data.id);
                fetchLeaves(res.data.id);
            } catch (e) {
                console.log("Not an employee yet?");
            }
        };
        fetchEmpId();
    }, [currentUser]);

    const fetchLeaves = async (empId) => {
        if (!empId) return;
        try {
            const response = await api.get(`/leaves/employee/${empId}`);
            setLeaves(response.data);
        } catch (error) {
            console.error('Failed to fetch leaves', error);
        }
    };

    const formik = useFormik({
        initialValues: {
            leaveType: 'SICK',
            startDate: '',
            endDate: '',
            reason: '',
        },
        validationSchema: Yup.object({
            startDate: Yup.date().required('Required'),
            endDate: Yup.date().required('Required'),
            reason: Yup.string().required('Required'),
        }),
        onSubmit: async (values) => {
            try {
                await api.post('/leaves', {
                    ...values,
                    employeeId: employeeId
                });
                fetchLeaves(employeeId);
                setOpen(false);
                formik.resetForm();
            } catch (error) {
                console.error('Failed to apply leave', error);
            }
        },
    });

    return (
        <Container maxWidth="lg">
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                <Typography variant="h4">Leave Management</Typography>
                <Button variant="contained" onClick={() => setOpen(true)} disabled={!employeeId}>
                    Apply Leave
                </Button>
            </Box>

            <TableContainer component={Paper}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Type</TableCell>
                            <TableCell>Start Date</TableCell>
                            <TableCell>End Date</TableCell>
                            <TableCell>Reason</TableCell>
                            <TableCell>Status</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {leaves.map((leave) => (
                            <TableRow key={leave.id}>
                                <TableCell>{leave.leaveType}</TableCell>
                                <TableCell>{leave.startDate}</TableCell>
                                <TableCell>{leave.endDate}</TableCell>
                                <TableCell>{leave.reason}</TableCell>
                                <TableCell>{leave.status}</TableCell>
                            </TableRow>
                        ))}
                        {leaves.length === 0 && (
                            <TableRow><TableCell colSpan={5} align="center">No leave requests found</TableCell></TableRow>
                        )}
                    </TableBody>
                </Table>
            </TableContainer>

            <Dialog open={open} onClose={() => setOpen(false)}>
                <DialogTitle>Apply for Leave</DialogTitle>
                <DialogContent>
                    <Box component="form" sx={{ mt: 1, minWidth: 400 }}>
                        <FormControl fullWidth margin="normal">
                            <InputLabel>Type</InputLabel>
                            <Select
                                name="leaveType"
                                value={formik.values.leaveType}
                                label="Type"
                                onChange={formik.handleChange}
                            >
                                <MenuItem value="SICK">Sick</MenuItem>
                                <MenuItem value="CASUAL">Casual</MenuItem>
                                <MenuItem value="ANNUAL">Annual</MenuItem>
                            </Select>
                        </FormControl>
                        <TextField
                            fullWidth margin="normal" label="Start Date" type="date" name="startDate"
                            InputLabelProps={{ shrink: true }}
                            value={formik.values.startDate} onChange={formik.handleChange}
                        />
                        <TextField
                            fullWidth margin="normal" label="End Date" type="date" name="endDate"
                            InputLabelProps={{ shrink: true }}
                            value={formik.values.endDate} onChange={formik.handleChange}
                        />
                        <TextField
                            fullWidth margin="normal" label="Reason" multiline rows={3} name="reason"
                            value={formik.values.reason} onChange={formik.handleChange}
                        />
                    </Box>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpen(false)}>Cancel</Button>
                    <Button onClick={formik.handleSubmit} variant="contained">Apply</Button>
                </DialogActions>
            </Dialog>
        </Container>
    );
};

export default LeaveManagement;
