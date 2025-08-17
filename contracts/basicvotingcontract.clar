(define-data-var votes-for uint u0)
(define-data-var votes-against uint u0)

(define-public (vote-yes)
  (begin
    (var-set votes-for (+ (var-get votes-for) u1))
    (ok true)
  )
)
(define-public (vote-no)
  (begin
    (var-set votes-against (+ (var-get votes-against) u1))
    (ok true)
  )
)
(define-read-only (show-votes)
    (begin
        (ok (tuple (yes-votes (var-get votes-for)) (no-votes (var-get votes-against))))
    )
)