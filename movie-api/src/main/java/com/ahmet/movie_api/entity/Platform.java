package com.ahmet.movie_api.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "platforms")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Platform {

    @Id
    private Long id;

    private String name;

    @Column(name = "logo_url")
    private String logoUrl;
}
