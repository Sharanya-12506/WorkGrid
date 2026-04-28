package com.pka.demo.repository;

import com.pka.demo.model.Project;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface ProjectRepository extends JpaRepository<Project, Long> {
    Page<Project> findByTitleContainingIgnoreCase(String title, Pageable pageable);
}
