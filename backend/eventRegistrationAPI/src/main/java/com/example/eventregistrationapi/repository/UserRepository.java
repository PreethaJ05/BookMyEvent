package com.example.eventregistrationapi.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.eventregistrationapi.model.User;

public interface UserRepository extends JpaRepository<User, Long> {
    User findByEmail(String email);
}