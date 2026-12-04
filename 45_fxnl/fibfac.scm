#lang racket

(define fact
  (lambda (n)
    (if (< n 2)
        1
        (* n (fact (- n 1))))))

(define fib
  (lambda (n)
    (if (= n 0)
        0
    (if (= n 1)
        1
    (+ (fib (- n 1)) (fib (- n 2)))))))

(fact 2)
(fact 0)
(fact 2.5)
(fact 12)
(fact 128)
(fib 3)
(fib 8)
(fib 0)
(fib 14)
(fib 141)