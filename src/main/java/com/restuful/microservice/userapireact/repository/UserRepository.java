package com.restuful.microservice.userapireact.repository;

import com.restuful.microservice.userapireact.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
}
