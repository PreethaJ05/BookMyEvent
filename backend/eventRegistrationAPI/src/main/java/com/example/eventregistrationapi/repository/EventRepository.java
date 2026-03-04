package com.example.eventregistrationapi.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.eventregistrationapi.model.Event;

public interface EventRepository extends JpaRepository<Event, Long> {
}