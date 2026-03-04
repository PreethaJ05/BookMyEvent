package com.example.eventregistrationapi.controller;

import org.springframework.web.bind.annotation.*;
import java.util.List;

import com.example.eventregistrationapi.model.Event;
import com.example.eventregistrationapi.repository.EventRepository;

@RestController
@RequestMapping("/api/events")
@CrossOrigin(origins = "http://localhost:3000")
public class EventController {

    private final EventRepository repo;

    public EventController(EventRepository repo) {
        this.repo = repo;
    }

    @PostMapping
    public Event create(@RequestBody Event event) {
        return repo.save(event);
    }

    @GetMapping
    public List<Event> getAll() {
        return repo.findAll();
    }
}