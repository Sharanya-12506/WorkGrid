package com.pka.demo.service;

import com.pka.demo.exception.BadRequestException;
import com.pka.demo.exception.ResourceNotFoundException;
import com.pka.demo.model.Employee;
import com.pka.demo.model.Project;
import com.pka.demo.repository.EmployeeRepository;
import com.pka.demo.repository.ProjectRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class EmployeeService {

    private final EmployeeRepository employeeRepository;
    private final ProjectRepository projectRepository;

    public EmployeeService(EmployeeRepository employeeRepository, ProjectRepository projectRepository) {
        this.employeeRepository = employeeRepository;
        this.projectRepository = projectRepository;
    }

    public Employee createEmployee(Employee employee) {
        if (employeeRepository.existsByEmail(employee.getEmail())) {
            throw new BadRequestException("An employee with email '" + employee.getEmail() + "' already exists.");
        }
        return employeeRepository.save(employee);
    }

    public Page<Employee> getAllEmployees(String name, Pageable pageable) {
        if (name != null && !name.isBlank()) {
            return employeeRepository.findByNameContainingIgnoreCase(name, pageable);
        }
        return employeeRepository.findAll(pageable);
    }

    public Employee getEmployeeById(Long id) {
        return employeeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Employee not found with id: " + id));
    }

    public List<Project> getProjectsForEmployee(Long employeeId) {
        Employee employee = getEmployeeById(employeeId);
        return employee.getProjects().stream().toList();
    }

    public void assignEmployeeToProject(Long employeeId, Long projectId) {
        Employee employee = employeeRepository.findById(employeeId)
                .orElseThrow(() -> new ResourceNotFoundException("Employee not found with id: " + employeeId));
        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new ResourceNotFoundException("Project not found with id: " + projectId));

        if (employee.getProjects().contains(project)) {
            throw new BadRequestException("Employee is already assigned to this project.");
        }
        employee.getProjects().add(project);
        employeeRepository.save(employee);
    }
}
