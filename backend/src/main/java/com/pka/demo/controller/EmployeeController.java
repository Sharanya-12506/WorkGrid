package com.pka.demo.controller;

import com.pka.demo.dto.AssignRequest;
import com.pka.demo.model.Employee;
import com.pka.demo.model.Project;
import com.pka.demo.service.EmployeeService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:4200")
public class EmployeeController {

    private final EmployeeService employeeService;

    public EmployeeController(EmployeeService employeeService) {
        this.employeeService = employeeService;
    }

    // POST /api/employees – create a new employee
    @PostMapping("/employees")
    public ResponseEntity<Employee> createEmployee(@Valid @RequestBody Employee employee) {
        Employee created = employeeService.createEmployee(employee);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    // GET /api/employees – list all employees (paginated, filterable by name)
    @GetMapping("/employees")
    public ResponseEntity<Page<Employee>> getAllEmployees(
            @RequestParam(required = false) String name,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "id") String sortBy) {
        Page<Employee> employees = employeeService.getAllEmployees(name, PageRequest.of(page, size, Sort.by(sortBy)));
        return ResponseEntity.ok(employees);
    }

    // GET /api/employees/{id} – get employee by id
    @GetMapping("/employees/{id}")
    public ResponseEntity<Employee> getEmployeeById(@PathVariable Long id) {
        return ResponseEntity.ok(employeeService.getEmployeeById(id));
    }

    // GET /api/employees/{id}/projects – get all projects for an employee
    @GetMapping("/employees/{id}/projects")
    public ResponseEntity<List<Project>> getProjectsForEmployee(@PathVariable Long id) {
        return ResponseEntity.ok(employeeService.getProjectsForEmployee(id));
    }

    // POST /api/assign – assign an employee to a project
    @PostMapping("/assign")
    public ResponseEntity<String> assignEmployeeToProject(@Valid @RequestBody AssignRequest request) {
        employeeService.assignEmployeeToProject(request.getEmployeeId(), request.getProjectId());
        return ResponseEntity.ok("Employee successfully assigned to project.");
    }
}
