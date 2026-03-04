package com.example.eventregistrationapi.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.eventregistrationapi.model.Registration;
import com.example.eventregistrationapi.model.User;
import com.example.eventregistrationapi.model.Event;

public interface RegistrationRepository extends JpaRepository<Registration, Long> {
    boolean existsByUserAndEvent(User user, Event event);
}