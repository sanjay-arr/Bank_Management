//create the loans entity class to do all the necessary operations for the loans table in the database

package com.example.bank.Endity;
import com.fasterxml.jackson.annotation.JsonAlias;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
@Entity
public class Loans {
    @Id
    @JsonAlias("loan_id")
    private int loanId;
    @JsonAlias("loan_type")
    private String loanType;
    @JsonAlias("loan_amount")
    private double loanAmount;
    @JsonAlias("interest_rate")
    private double interestRate;

    public int getLoanId() {
        return loanId;
    }

    public void setLoanId(int loanId) {
        this.loanId = loanId;
    }

    public String getLoanType() {
        return loanType;
    }

    public void setLoanType(String loanType) {
        this.loanType = loanType;
    }

    public double getLoanAmount() {
        return loanAmount;
    }

    public void setLoanAmount(double loanAmount) {
        this.loanAmount = loanAmount;
    }

    public double getInterestRate() {
        return interestRate;
    }

    public void setInterestRate(double interestRate) {
        this.interestRate = interestRate;
    }
}