package com.automatedbanking.transaction;

import com.automatedbanking.transaction.model.Transaction;
import com.automatedbanking.transaction.repository.TransactionRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.time.Instant;

@Component
public class DataLoader implements CommandLineRunner {

    private final TransactionRepository repository;

    public DataLoader(TransactionRepository repository) {
        this.repository = repository;
    }

    @Override
    public void run(String... args) throws Exception {
        // Seed demo transactions only if repository is empty
        if (repository.count() == 0) {
            repository.save(new Transaction("deposit", 1000.0, Instant.now(), "Demo seed: initial deposit"));
            repository.save(new Transaction("withdrawal", 200.0, Instant.now(), "Demo seed: ATM withdrawal"));
        }
    }
}
