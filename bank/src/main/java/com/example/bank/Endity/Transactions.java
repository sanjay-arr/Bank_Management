//create the transactions entity class to do all the necessary operations for the transactions table in the database

package com.example.bank.Endity;
import com.fasterxml.jackson.annotation.JsonAlias;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "transactions")
public class Transactions {
    @Id
    @Column(name = "transaction_id")
    @JsonAlias("transaction_id")
    private long transactionId;
    @Column(name = "account_number")
    @JsonAlias("account_number")
    private long accountNumber;
    @Column(name = "transaction_type")
    @JsonAlias("transaction_type")
    private String transactionType;
    private double amount;

    public long getTransactionId() {
        return transactionId;
    }

    public void setTransactionId(long transactionId) {
        this.transactionId = transactionId;
    }

    public long getAccountNumber() {
        return accountNumber;
    }

    public void setAccountNumber(long accountNumber) {
        this.accountNumber = accountNumber;
    }

    public String getTransactionType() {
        return transactionType;
    }

    public void setTransactionType(String transactionType) {
        this.transactionType = transactionType;
    }

    public double getAmount() {
        return amount;
    }

    public void setAmount(double amount) {
        this.amount = amount;
    }
}