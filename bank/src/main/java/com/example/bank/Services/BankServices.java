//create services class to do all the necessary operations for the accounts, transactions, loans and branch tables in the database4

package com.example.bank.Services;
import com.example.bank.Endity.Accounts;
import com.example.bank.Endity.Branch;
import com.example.bank.Endity.Loans;
import com.example.bank.Endity.Transactions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.example.bank.Repository.AccountsRepository;
import com.example.bank.Repository.BranchRepository;
import com.example.bank.Repository.LoansRepository;
import com.example.bank.Repository.TransactionsRepository;
import java.util.List;
@Service
public class BankServices {
    @Autowired
    private AccountsRepository accountsRepository;
    @Autowired
    private BranchRepository branchRepository;
    @Autowired
    private LoansRepository loansRepository;
    @Autowired
    private TransactionsRepository transactionsRepository;

    //accounts related operations
    public Accounts createAccount(Accounts account) {
        return accountsRepository.save(account);
    }

    public List<Accounts> getAllAccounts() {
        return accountsRepository.findAll();
    }

    public Accounts getAccountById(long accountNumber) {
        return accountsRepository.findById(accountNumber).orElse(null);
    }   
}