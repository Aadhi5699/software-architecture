type Payment = {
    amount: number;
};

type Refund = {
    amount: number;
};

function processPayment(p: Payment) {
    console.log("Processing payment:", p.amount);
}

const refund: Refund = { amount: 500 };

// ❌ Semantically wrong, but allowed
processPayment(refund);
