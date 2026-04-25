//create the controller code to perform all the basic crud related operations for the accounts, branch, loans and transactions tables in the database
//generate the full code for the controller class to perform all the necessary operations for the accounts, branch, loans and transactions tables in the database

package com.example.bank.Controller;
import com.example.bank.Endity.Accounts;
import com.example.bank.Endity.Branch;
import com.example.bank.Endity.Loans;
import com.example.bank.Endity.Transactions;
import com.example.bank.Endity.User;
import com.example.bank.Repository.AccountsRepository;
import com.example.bank.Repository.BranchRepository;
import com.example.bank.Repository.LoansRepository;
import com.example.bank.Repository.TransactionsRepository;
import com.example.bank.Repository.UserRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/bank")
@CrossOrigin(origins = "*")
public class BankController {
    @Autowired
    private AccountsRepository accountsRepository;
    @Autowired
    private BranchRepository branchRepository;
    @Autowired
    private LoansRepository loansRepository;
    @Autowired
    private TransactionsRepository transactionsRepository;
    @Autowired
    private UserRepository userRepository;

    // accounts related operations
    @PostMapping("/accounts")
    public Accounts createAccount(@RequestBody Accounts account) {
        return accountsRepository.save(account);
    }

    @GetMapping("/accounts")
    public List<Accounts> getAllAccounts() {
        return accountsRepository.findAll();
    }

    @GetMapping("/accounts/{accountNumber}")
    public Accounts getAccountById(@PathVariable long accountNumber) {
        return accountsRepository.findById(accountNumber).orElse(null);
    }

    @PutMapping("/accounts/{accountNumber}")
    public ResponseEntity<String> updateAccount(@PathVariable long accountNumber, @RequestBody Accounts account) {
        Accounts existingAccount = accountsRepository.findById(accountNumber).orElse(null);
        if (existingAccount != null) {
            existingAccount.setAccountHolderName(account.getAccountHolderName());
            existingAccount.setAccountType(account.getAccountType());
            existingAccount.setBalance(account.getBalance());
            accountsRepository.save(existingAccount);
            return ResponseEntity.ok("Updated successfully");
        }
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Account not found");
    }

    @PutMapping("/account/{accountNumber}")
    public ResponseEntity<String> updateAccountSingular(@PathVariable long accountNumber, @RequestBody Accounts account) {
        return updateAccount(accountNumber, account);
    }

    @DeleteMapping("/accounts/{accountNumber}")
    public ResponseEntity<String> deleteAccount(@PathVariable long accountNumber) {
        if (accountsRepository.existsById(accountNumber)) {
            accountsRepository.deleteById(accountNumber);
            return ResponseEntity.ok("Deleted successfully");
        }
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Account not found");
    }

    @DeleteMapping("/account/{accountNumber}")
    public ResponseEntity<String> deleteAccountSingular(@PathVariable long accountNumber) {
        return deleteAccount(accountNumber);
    }

    // branch related operations
    @PostMapping("/branches")
    public Branch createBranch(@RequestBody Branch branch) {
        return branchRepository.save(branch);
    }

    @PostMapping("/branch")
    public Branch createBranchSingular(@RequestBody Branch branch) {
        return branchRepository.save(branch);
    }

    @GetMapping("/branches")
    public List<Branch> getAllBranches() {
        return branchRepository.findAll();
    }

    @GetMapping("/branch")
    public List<Branch> getAllBranchesSingular() {
        return branchRepository.findAll();
    }

    @GetMapping("/branches/{branchId}")
    public Branch getBranchById(@PathVariable int branchId) {
        return branchRepository.findById(branchId).orElse(null);
    }

    @GetMapping("/branch/{branchId}")
    public Branch getBranchByIdSingular(@PathVariable int branchId) {
        return branchRepository.findById(branchId).orElse(null);
    }

    @PutMapping("/branches/{branchId}")
    public ResponseEntity<String> updateBranch(@PathVariable int branchId, @RequestBody Branch branch) {
        Branch existingBranch = branchRepository.findById(branchId).orElse(null);
        if (existingBranch != null) {
            existingBranch.setBranchName(branch.getBranchName());
            existingBranch.setBranchLocation(branch.getBranchLocation());
            branchRepository.save(existingBranch);
            return ResponseEntity.ok("Updated successfully");
        }
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Branch not found");
    }

    @PutMapping("/branch/{branchId}")
    public ResponseEntity<String> updateBranchSingular(@PathVariable int branchId, @RequestBody Branch branch) {
        return updateBranch(branchId, branch);
    }

    @DeleteMapping("/branches/{branchId}")
    public ResponseEntity<String> deleteBranch(@PathVariable int branchId) {
        if (branchRepository.existsById(branchId)) {
            branchRepository.deleteById(branchId);
            return ResponseEntity.ok("Deleted successfully");
        }
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Branch not found");
    }

    @DeleteMapping("/branch/{branchId}")
    public ResponseEntity<String> deleteBranchSingular(@PathVariable int branchId) {
        return deleteBranch(branchId);
    }

    // loans related operations
    @PostMapping("/loans")
    public Loans createLoan(@RequestBody Loans loan) {
        return loansRepository.save(loan);
    }

    @GetMapping("/loans")
    public List<Loans> getAllLoans() {
        return loansRepository.findAll();
    }

    @GetMapping("/loans/{loanId}")
    public Loans getLoanById(@PathVariable int loanId) {
        return loansRepository.findById(loanId).orElse(null);
    }

    @PutMapping("/loans/{loanId}")
    public ResponseEntity<String> updateLoan(@PathVariable int loanId, @RequestBody Loans loan) {
        Loans existingLoan = loansRepository.findById(loanId).orElse(null);
        if (existingLoan != null) {
            existingLoan.setLoanType(loan.getLoanType());
            existingLoan.setLoanAmount(loan.getLoanAmount());
            existingLoan.setInterestRate(loan.getInterestRate());
            loansRepository.save(existingLoan);
            return ResponseEntity.ok("Updated successfully");
        }
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Loan not found");
    }

    @PutMapping("/loan/{loanId}")
    public ResponseEntity<String> updateLoanSingular(@PathVariable int loanId, @RequestBody Loans loan) {
        return updateLoan(loanId, loan);
    }

    @DeleteMapping("/loans/{loanId}")
    public ResponseEntity<String> deleteLoan(@PathVariable int loanId) {
        if (loansRepository.existsById(loanId)) {
            loansRepository.deleteById(loanId);
            return ResponseEntity.ok("Deleted successfully");
        }
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Loan not found");
    }

    @DeleteMapping("/loan/{loanId}")
    public ResponseEntity<String> deleteLoanSingular(@PathVariable int loanId) {
        return deleteLoan(loanId);
    }

    // transactions related operations
    @PostMapping("/transactions")
    public Transactions createTransaction(@RequestBody Transactions transaction) {
        return transactionsRepository.save(transaction);
    }

    @GetMapping("/transactions")
    public List<Transactions> getAllTransactions() {
        return transactionsRepository.findAll();
    }

    @GetMapping("/transactions/{transactionId}")
    public Transactions getTransactionById(@PathVariable long transactionId) {
        return transactionsRepository.findById(transactionId).orElse(null);
    }

    @PutMapping("/transactions/{transactionId}")
    public ResponseEntity<String> updateTransaction(@PathVariable long transactionId, @RequestBody Transactions transaction) {
        Transactions existingTransaction = transactionsRepository.findById(transactionId).orElse(null);
        if (existingTransaction != null) {
            existingTransaction.setAccountNumber(transaction.getAccountNumber());
            existingTransaction.setTransactionType(transaction.getTransactionType());
            existingTransaction.setAmount(transaction.getAmount());
            transactionsRepository.save(existingTransaction);
            return ResponseEntity.ok("Updated successfully");
        }
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Transaction not found");
    }

    @PutMapping("/transaction/{transactionId}")
    public ResponseEntity<String> updateTransactionSingular(@PathVariable long transactionId, @RequestBody Transactions transaction) {
        return updateTransaction(transactionId, transaction);
    }

    @DeleteMapping("/transactions/{transactionId}")
    public ResponseEntity<String> deleteTransaction(@PathVariable long transactionId) {
        if (transactionsRepository.existsById(transactionId)) {
            transactionsRepository.deleteById(transactionId);
            return ResponseEntity.ok("Deleted successfully");
        }
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Transaction not found");
    }

    @DeleteMapping("/transaction/{transactionId}")
    public ResponseEntity<String> deleteTransactionSingular(@PathVariable long transactionId) {
        return deleteTransaction(transactionId);
    }

    // user related operations
    @PostMapping("/users")
    public User createUser(@RequestBody User user) {
        return userRepository.save(user);
    }

    @PostMapping("/user")
    public User createUserSingular(@RequestBody User user) {
        return userRepository.save(user);
    }

    @GetMapping("/users")
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    @GetMapping("/user")
    public List<User> getAllUsersSingular() {
        return userRepository.findAll();
    }

    @GetMapping("/users/{userId}")
    public User getUserById(@PathVariable int userId) {
        return userRepository.findById(userId).orElse(null);
    }

    @GetMapping("/user/{userId}")
    public User getUserByIdSingular(@PathVariable int userId) {
        return userRepository.findById(userId).orElse(null);
    }

    @PutMapping("/users/{userId}")
    public ResponseEntity<String> updateUser(@PathVariable int userId, @RequestBody User user) {
        User existingUser = userRepository.findById(userId).orElse(null);
        if (existingUser != null) {
            existingUser.setUsername(user.getUsername());
            existingUser.setPassword(user.getPassword());
            existingUser.setRole(user.getRole());
            userRepository.save(existingUser);
            return ResponseEntity.ok("Updated successfully");
        }
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body("User not found");
    }

    @PutMapping("/user/{userId}")
    public ResponseEntity<String> updateUserSingular(@PathVariable int userId, @RequestBody User user) {
        return updateUser(userId, user);
    }

    @DeleteMapping("/users/{userId}")
    public ResponseEntity<String> deleteUser(@PathVariable int userId) {
        if (userRepository.existsById(userId)) {
            userRepository.deleteById(userId);
            return ResponseEntity.ok("Deleted successfully");
        }
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body("User not found");
    }

    @DeleteMapping("/user/{userId}")
    public ResponseEntity<String> deleteUserSingular(@PathVariable int userId) {
        return deleteUser(userId);
    }
}
