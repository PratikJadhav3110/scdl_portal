package com.scdl.scdl_portal.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class ContactMessage {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String firstName;
    private String lastName;
    private String phone;
    private String emailId;

    @Column(length = 1000)
    private String message;
}
