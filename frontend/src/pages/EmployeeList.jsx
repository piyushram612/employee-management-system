import React, { useState, useEffect } from 'react';
import {
    Box, Button, Container, Dialog, DialogActions, DialogContent,
    DialogTitle, Paper, Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, TextField, Typography, IconButton
} from '@mui/material';
import { Add as AddIcon, Edit as EditIcon, Delete as DeleteIcon } from '@mui/icons-material';
import api from '../services/api';
import { useFormik } from 'formik';
import * as Yup from 'yup';

const EmployeeList = () => {
    const [employees, setEmployees] = useState([]);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        fetchEmployees();
    }, []);

    const fetchEmployees = async () => {
        try {
            const response = await api.get('/employees');
            setEmployees(response.data);
        } catch (error) {
            console.error('Failed to fetch employees', error);
        }
    };

    const formik = useFormik({
        initialValues: {
            firstName: '',
            lastName: '',
            email: '',
            department: '',
            designation: '',
            userId: 0 // In a real app, you'd select from available users or create one
        },
        validationSchema: Yup.object({
            firstName: Yup.string().required('Required'),
            lastName: Yup.string().required('Required'),
            email: Yup.string().email('Invalid email').required('Required'),
            department: Yup.string().required('Required'),
            designation: Yup.string().required('Required'),
        }),
        onSubmit: async (values) => {
            try {
                // Mocking userId assignment since we don't have a user selector in this simple UI
                // In reality, you'd create an auth user first or select one.
                const payload = { ...values, userId: Math.floor(Math.random() * 1000) };
                await api.post('/employees', payload);
                fetchEmployees();
                setOpen(false);
                formik.resetForm();
            } catch (error) {
                console.error('Failed to create employee', error);
            }
        },
    });

    return (
        <Container maxWidth="lg">
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                <Typography variant="h4">Employee Management</Typography>
                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={() => setOpen(true)}
                >
                    Add Employee
                </Button>
            </Box>

            <TableContainer component={Paper}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>ID</TableCell>
                            <TableCell>Name</TableCell>
                            <TableCell>Department</TableCell>
                            <TableCell>Designation</TableCell>
                            <TableCell>Email</TableCell>
                            <TableCell>Status</TableCell>
                            <TableCell align="right">Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {employees.map((employee) => (
                            <TableRow key={employee.id}>
                                <TableCell>{employee.id}</TableCell>
                                <TableCell>{employee.firstName} {employee.lastName}</TableCell>
                                <TableCell>{employee.department}</TableCell>
                                <TableCell>{employee.designation}</TableCell>
                                <TableCell>{employee.email}</TableCell>
                                <TableCell>{employee.status}</TableCell>
                                <TableCell align="right">
                                    <IconButton size="small"><EditIcon /></IconButton>
                                    <IconButton size="small" color="error"><DeleteIcon /></IconButton>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>

            <Dialog open={open} onClose={() => setOpen(false)}>
                <DialogTitle>Add New Employee</DialogTitle>
                <DialogContent>
                    <Box component="form" onSubmit={formik.handleSubmit} sx={{ mt: 1 }}>
                        <TextField
                            fullWidth margin="normal" label="First Name" name="firstName"
                            value={formik.values.firstName} onChange={formik.handleChange}
                            error={Boolean(formik.errors.firstName)} helperText={formik.errors.firstName}
                        />
                        <TextField
                            fullWidth margin="normal" label="Last Name" name="lastName"
                            value={formik.values.lastName} onChange={formik.handleChange}
                            error={Boolean(formik.errors.lastName)} helperText={formik.errors.lastName}
                        />
                        <TextField
                            fullWidth margin="normal" label="Email" name="email"
                            value={formik.values.email} onChange={formik.handleChange}
                            error={Boolean(formik.errors.email)} helperText={formik.errors.email}
                        />
                        <TextField
                            fullWidth margin="normal" label="Department" name="department"
                            value={formik.values.department} onChange={formik.handleChange}
                            error={Boolean(formik.errors.department)} helperText={formik.errors.department}
                        />
                        <TextField
                            fullWidth margin="normal" label="Designation" name="designation"
                            value={formik.values.designation} onChange={formik.handleChange}
                            error={Boolean(formik.errors.designation)} helperText={formik.errors.designation}
                        />
                    </Box>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpen(false)}>Cancel</Button>
                    <Button onClick={formik.handleSubmit} variant="contained">Create</Button>
                </DialogActions>
            </Dialog>
        </Container>
    );
};

export default EmployeeList;
