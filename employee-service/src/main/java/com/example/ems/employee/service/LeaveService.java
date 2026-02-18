package com.example.ems.employee.service;

import com.example.ems.employee.dto.LeaveRequestDTO;
import com.example.ems.employee.entity.Employee;
import com.example.ems.employee.entity.LeaveRequest;
import com.example.ems.employee.entity.LeaveStatus;
import com.example.ems.employee.repository.EmployeeRepository;
import com.example.ems.employee.repository.LeaveRequestRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class LeaveService {
    private final LeaveRequestRepository leaveRequestRepository;
    private final EmployeeRepository employeeRepository;

    public LeaveRequestDTO applyLeave(LeaveRequestDTO dto) {
        Employee employee = employeeRepository.findById(dto.getEmployeeId())
                .orElseThrow(() -> new RuntimeException("Employee not found"));

        LeaveRequest leaveRequest = new LeaveRequest();
        BeanUtils.copyProperties(dto, leaveRequest);
        leaveRequest.setEmployee(employee);
        leaveRequest.setStatus(LeaveStatus.PENDING);

        LeaveRequest saved = leaveRequestRepository.save(leaveRequest);
        
        LeaveRequestDTO response = new LeaveRequestDTO();
        BeanUtils.copyProperties(saved, response);
        response.setEmployeeId(saved.getEmployee().getId());
        return response;
    }

    public List<LeaveRequestDTO> getEmployeeLeaves(Long employeeId) {
        return leaveRequestRepository.findByEmployeeId(employeeId).stream().map(l -> {
            LeaveRequestDTO dto = new LeaveRequestDTO();
            BeanUtils.copyProperties(l, dto);
            dto.setEmployeeId(l.getEmployee().getId());
            return dto;
        }).collect(Collectors.toList());
    }
}
