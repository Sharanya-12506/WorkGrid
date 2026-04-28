package com.pka.demo.service;

import com.pka.demo.exception.ResourceNotFoundException;
import com.pka.demo.model.Project;
import com.pka.demo.repository.ProjectRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class ProjectService {

    private final ProjectRepository projectRepository;

    public ProjectService(ProjectRepository projectRepository) {
        this.projectRepository = projectRepository;
    }

    public Project createProject(Project project) {
        return projectRepository.save(project);
    }

    public Page<Project> getAllProjects(String title, Pageable pageable) {
        if (title != null && !title.isBlank()) {
            return projectRepository.findByTitleContainingIgnoreCase(title, pageable);
        }
        return projectRepository.findAll(pageable);
    }

    public Project getProjectById(Long id) {
        return projectRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Project not found with id: " + id));
    }
}
