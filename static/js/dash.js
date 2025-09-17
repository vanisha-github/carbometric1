const ctx = document.getElementById('emissionChart').getContext('2d');
const emissionChart = new Chart(ctx, {
  type: 'line',
  data: {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Transport',
        data: [0.9, 0.85, 0.8, 0.88, 0.87, 0.85],
        borderColor: '#ff4e4e',
        backgroundColor: 'transparent',
        tension: 0.4
      },
      {
        label: 'Electricity',
        data: [0.8, 0.75, 0.72, 0.7, 0.74, 0.73],
        borderColor: '#f1c40f',
        backgroundColor: 'transparent',
        tension: 0.4
      },
      {
        label: 'Food',
        data: [0.7, 0.68, 0.65, 0.5, 0.55, 0.6],
        borderColor: '#ff9f43',
        backgroundColor: 'transparent',
        tension: 0.4
      },
      {
        label: 'E-commerce',
        data: [0.4, 0.35, 0.3, 0.3, 0.3, 0.3],
        borderColor: '#2ecc71',
        backgroundColor: 'transparent',
        tension: 0.4
      }
    ]
  },
  options: {
    responsive: true,
    plugins: {
      legend: {
        labels: { color: '#fff' }
      }
    },
    scales: {
      x: {
        ticks: { color: '#ccc' }
      },
      y: {
        ticks: { color: '#ccc' }
      }
    }
  }
});
const pieCtx = document.getElementById('pieChart').getContext('2d');
const pieChart = new Chart(pieCtx, {
  type: 'pie',
  data: {
    labels: ['Transport', 'Electricity', 'Food', 'E-commerce'],
    datasets: [{
      label: 'Emissions Share',
      data: [33, 29, 25, 13],
      backgroundColor: ['#ff4e4e', '#f1c40f', '#ff9f43', '#2ecc71'],
      borderWidth: 1
    }]
  },
  options: {
    plugins: {
      legend: {
        labels: {
          color: '#fff'
        }
      }
    }
  }
});
const barCtx = document.getElementById('barChart').getContext('2d');
const barChart = new Chart(barCtx, {
  type: 'bar',
  data: {
    labels: ['Transport', 'Electricity', 'Food', 'E-commerce'],
    datasets: [{
      label: 'Current Emissions (tons)',
      data: [0.8, 0.7, 0.6, 0.3],
      backgroundColor: ['#ff4e4e', '#f1c40f', '#ff9f43', '#2ecc71']
    }]
  },
  options: {
    plugins: {
      legend: { display: false }
    },
    scales: {
      x: {
        ticks: { color: '#fff' }
      },
      y: {
        ticks: { color: '#fff' }
      }
    }
  }
});
  document.addEventListener("DOMContentLoaded", function () {
    const earnBtn = document.getElementById("earn-btn");
    const pointsSpan = document.querySelector("#wallet-points span");
    const activityList = document.getElementById("activity-list");

    let points = parseInt(pointsSpan.textContent);

    earnBtn.addEventListener("click", function () {
      points += 10;
      pointsSpan.textContent = points;

      const newActivity = document.createElement("li");
      newActivity.textContent = "Earned 10 Carbon Points";
      activityList.insertBefore(newActivity, activityList.firstChild);
    });
  });

  
  const logBtn = document.getElementById("log-activity-btn");
  const modal = document.getElementById("activity-modal");
  const submitActivity = document.getElementById("submit-activity");
  const activityType = document.getElementById("activity-type");
  const pointsDisplay = document.querySelector("#wallet-points span");
  const activityList = document.getElementById("activity-list");

  let points = parseInt(pointsDisplay.textContent);

  logBtn.onclick = () => modal.classList.remove("hidden");
  submitActivity.onclick = () => {
    const selected = activityType.value;
    let activityText = "";
    let pointsEarned = 0;

    if (selected === "cycled") {
      activityText = "Cycled to work";
      pointsEarned = 15;
    } else if (selected === "public_transport") {
      activityText = "Used public transport";
      pointsEarned = 10;
    } else if (selected === "recycled") {
      activityText = "Recycled items";
      pointsEarned = 5;
    } else if (selected === "planted_tree") {
      activityText = "Planted a tree";
      pointsEarned = 25;
    }

    const li = document.createElement("li");
    li.textContent = `${activityText} (+${pointsEarned} pts)`;
    activityList.prepend(li);

    points += pointsEarned;
    pointsDisplay.textContent = points;

    modal.classList.add("hidden");
  };
  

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
