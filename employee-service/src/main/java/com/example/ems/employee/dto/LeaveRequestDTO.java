package com.example.ems.employee.dto;

import com.example.ems.employee.entity.LeaveStatus;
import com.example.ems.employee.entity.LeaveType;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDate;

@Data
public class LeaveRequestDTO {
    private Long id;
    private Long employeeId;
    
    @NotNull
    private LeaveType leaveType;
    
    @NotNull
    private LocalDate startDate;
    
    @NotNull
    private LocalDate endDate;
    
    private String reason;
    private LeaveStatus status;
    private String rejectionReason;
}
