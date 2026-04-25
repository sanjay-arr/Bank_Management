package com.example.bank.Repository;

import com.example.bank.Endity.User;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<User, Integer> {
}
