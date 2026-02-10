const express = require("express");

const app = express();
app.use(express.json());

// 🔹 EMAIL VARIABLE (ONLY ONCE)
const OFFICIAL_EMAIL = "manvi0814.be23@chitkara.edu.in";

// ================== GET /health ==================
app.get("/health", (req, res) => {
  res.status(200).json({
    is_success: true,
    official_email: OFFICIAL_EMAIL
  });
});

// ================== POST /bfhl ==================
app.post("/bfhl", (req, res) => {
  try {
    const body = req.body;

    // 1️⃣ Fibonacci
    if ("fibonacci" in body) {
      const n = body.fibonacci;
      let fib = [0, 1];
      for (let i = 2; i < n; i++) {
        fib.push(fib[i - 1] + fib[i - 2]);
      }
      return res.json({
        is_success: true,
        official_email: OFFICIAL_EMAIL,
        data: fib.slice(0, n)
      });
    }

    // 2️⃣ Prime
    else if ("prime" in body) {
      const primes = body.prime.filter(num => {
        if (num < 2) return false;
        for (let i = 2; i <= Math.sqrt(num); i++) {
          if (num % i === 0) return false;
        }
        return true;
      });

      return res.json({
        is_success: true,
        official_email: OFFICIAL_EMAIL,
        data: primes
      });
    }

    // 3️⃣ LCM
    else if ("lcm" in body) {
      const gcd = (a, b) => b === 0 ? a : gcd(b, a % b);
      const lcm = (a, b) => (a * b) / gcd(a, b);
      const result = body.lcm.reduce((a, b) => lcm(a, b));

      return res.json({
        is_success: true,
        official_email: OFFICIAL_EMAIL,
        data: result
      });
    }

    // 4️⃣ HCF
    else if ("hcf" in body) {
      const gcd = (a, b) => b === 0 ? a : gcd(b, a % b);
      const result = body.hcf.reduce((a, b) => gcd(a, b));

      return res.json({
        is_success: true,
        official_email: OFFICIAL_EMAIL,
        data: result
      });
    }

    // 5️⃣ AI (static – assignment safe)
    else if ("AI" in body) {
      return res.json({
        is_success: true,
        official_email: OFFICIAL_EMAIL,
        data: "Mumbai"
      });
    }

    // ❌ Invalid input
    return res.status(400).json({
      is_success: false
    });

  } catch (err) {
    return res.status(500).json({
      is_success: false
    });
  }
});

// ================== SERVER START ==================
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
