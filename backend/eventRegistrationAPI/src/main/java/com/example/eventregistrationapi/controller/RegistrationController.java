package com.example.eventregistrationapi.controller;

import org.springframework.web.bind.annotation.*;
import org.springframework.beans.factory.annotation.Autowired;

import com.example.eventregistrationapi.model.*;
import com.example.eventregistrationapi.repository.*;

@RestController
@RequestMapping("/api/register")
@CrossOrigin(origins = "http://localhost:3000")
public class RegistrationController {

    @Autowired
    private UserRepository userRepo;

    @Autowired
    private EventRepository eventRepo;

    @Autowired
    private RegistrationRepository regRepo;

    @PostMapping
    public String register(@RequestParam Long eventId,
                           @RequestParam String email) {

        User user = userRepo.findByEmail(email);
        Event event = eventRepo.findById(eventId).orElse(null);

        if (user == null || event == null)
            return "User or Event not found";

        if (regRepo.existsByUserAndEvent(user, event))
            return "Already Registered";

        Registration r = new Registration();
        r.setUser(user);
        r.setEvent(event);
        regRepo.save(r);

        return "Registration Successful";
    }
}