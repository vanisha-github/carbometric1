document.addEventListener("DOMContentLoaded", function () {
  const redeemBtn = document.getElementById("redeem-btn");
  const walletBalanceSpan = document.querySelector("#wallet-balance span");

  let carbonPoints = 150; // Replace with actual logic from your backend if needed

  redeemBtn.addEventListener("click", function () {
    if (carbonPoints >= 50) {
      carbonPoints -= 50;
      walletBalanceSpan.textContent = carbonPoints;
      alert("You redeemed 50 points successfully!");
    } else {
      alert("Not enough points to redeem!");
    }
  });
});