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
// Initialize the wallet and activity data
  let walletPoints = 0;

  // Function to add activity
  function addActivity() {
    const dropdown = document.getElementById('activity-dropdown');
    const selectedActivity = dropdown.value;
    const activityList = document.getElementById('activity-list');

    if (!selectedActivity) return;

    let points = 0;
    switch (selectedActivity) {
      case 'Used Bicycle':
        points = 15; break;
      case 'Planted Tree':
        points = 20; break;
      case 'Avoided Plastic':
        points = 10; break;
      case 'Carpool Ride':
        points = 12; break;
      default:
        points = 0;
    }

    // Add activity to recent activity list
    const listItem = document.createElement('li');
    listItem.textContent = `${selectedActivity} (+${points} pts)`;
    activityList.appendChild(listItem);

    // Update wallet points
    walletPoints += points;
    document.querySelector('#wallet-points span').textContent = walletPoints;

    // Reset dropdown
    dropdown.selectedIndex = 0;
  }
