package com.automatedbanking.transaction.controller;

import com.automatedbanking.transaction.model.Transaction;
import com.automatedbanking.transaction.repository.TransactionRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.Instant;
import java.util.List;

@RestController
@RequestMapping("/api/transactions")
public class TransactionController {

    private final TransactionRepository repository;

    public TransactionController(TransactionRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<Transaction> all() {
        return repository.findAll();
    }

    @PostMapping
    public ResponseEntity<Transaction> create(@RequestBody Transaction tx) {
        if (tx.getTimestamp() == null) tx.setTimestamp(Instant.now());
        Transaction saved = repository.save(tx);
        return ResponseEntity.ok(saved);
    }
}
