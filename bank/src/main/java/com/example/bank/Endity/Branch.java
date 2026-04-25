//create the branch entity class to do all the necessary operations for the branch table in the database

package com.example.bank.Endity;
import com.fasterxml.jackson.annotation.JsonAlias;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
@Entity
public class Branch {
    @Id
    @JsonAlias("branch_id")
    private int branchId;
    @JsonAlias("branch_name")
    private String branchName;
    @JsonAlias("branch_location")
    private String branchLocation;

    public int getBranchId() {
        return branchId;
    }

    public void setBranchId(int branchId) {
        this.branchId = branchId;
    }

    public String getBranchName() {
        return branchName;
    }

    public void setBranchName(String branchName) {
        this.branchName = branchName;
    }

    public String getBranchLocation() {
        return branchLocation;
    }

    public void setBranchLocation(String branchLocation) {
        this.branchLocation = branchLocation;
    }
}