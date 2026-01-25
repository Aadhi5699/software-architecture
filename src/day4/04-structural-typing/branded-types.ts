type Payment = {
    amount: number;
    _brand: "Payment";
};

type Refund = {
    amount: number;
    _brand: "Refund";
};

function processPayment(p: Payment) {
    console.log("Processing payment:", p.amount);
}

const payment: Payment = {
    amount: 1000,
    _brand: "Payment"
};

// ❌ Now rejected by the type system
// processPayment({ amount: 500, _brand: "Refund" });
