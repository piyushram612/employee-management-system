package com.example.ems.employee.service;

import com.example.ems.employee.dto.AttendanceDTO;
import com.example.ems.employee.entity.Attendance;
import com.example.ems.employee.entity.AttendanceStatus;
import com.example.ems.employee.entity.Employee;
import com.example.ems.employee.repository.AttendanceRepository;
import com.example.ems.employee.repository.EmployeeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AttendanceService {
    private final AttendanceRepository attendanceRepository;
    private final EmployeeRepository employeeRepository;

    public AttendanceDTO checkIn(Long employeeId) {
        Employee employee = employeeRepository.findById(employeeId)
                .orElseThrow(() -> new RuntimeException("Employee not found"));

        if (attendanceRepository.findByEmployeeIdAndDate(employeeId, LocalDate.now()).isPresent()) {
            throw new RuntimeException("Already checked in for today");
        }

        Attendance attendance = new Attendance();
        attendance.setEmployee(employee);
        attendance.setDate(LocalDate.now());
        attendance.setCheckInTime(LocalDateTime.now());
        attendance.setStatus(AttendanceStatus.PRESENT);

        Attendance saved = attendanceRepository.save(attendance);
        return mapToDTO(saved);
    }

    public AttendanceDTO checkOut(Long employeeId) {
        Attendance attendance = attendanceRepository.findByEmployeeIdAndDate(employeeId, LocalDate.now())
                .orElseThrow(() -> new RuntimeException("No check-in record found for today"));

        attendance.setCheckOutTime(LocalDateTime.now());
        Attendance saved = attendanceRepository.save(attendance);
        return mapToDTO(saved);
    }
    
    public List<AttendanceDTO> getAttendanceHistory(Long employeeId) {
        return attendanceRepository.findByEmployeeId(employeeId).stream()
            .map(this::mapToDTO)
            .collect(Collectors.toList());
    }

    private AttendanceDTO mapToDTO(Attendance attendance) {
        AttendanceDTO dto = new AttendanceDTO();
        BeanUtils.copyProperties(attendance, dto);
        dto.setEmployeeId(attendance.getEmployee().getId());
        return dto;
    }
}
