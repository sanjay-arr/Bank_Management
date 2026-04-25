package com.example.bank.Repository;

import com.example.bank.Endity.Loans;
import org.springframework.data.jpa.repository.JpaRepository;

public interface LoansRepository extends JpaRepository<Loans, Integer> {
}
