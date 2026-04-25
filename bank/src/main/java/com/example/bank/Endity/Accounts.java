//create the code for the accounts entity class to do all the necessary operations for the accounts table in the database

package com.example.bank.Endity;
import com.fasterxml.jackson.annotation.JsonAlias;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "accounts")
public class Accounts {
    @Id
    @Column(name = "account_number")
    @JsonAlias("account_number")
    private long accountNumber;
    @Column(name = "account_holder_name")
    @JsonAlias("account_holder_name")
    private String accountHolderName;
    @Column(name = "account_type")
    @JsonAlias("account_type")
    private String accountType;
    private double balance;

    public long getAccountNumber() {
        return accountNumber;
    }

    public void setAccountNumber(long accountNumber) {
        this.accountNumber = accountNumber;
    }

    public String getAccountHolderName() {
        return accountHolderName;
    }

    public void setAccountHolderName(String accountHolderName) {
        this.accountHolderName = accountHolderName;
    }

    public String getAccountType() {
        return accountType;
    }

    public void setAccountType(String accountType) {
        this.accountType = accountType;
    }

    public double getBalance() {
        return balance;
    }

    public void setBalance(double balance) {
        this.balance = balance;
    }
}