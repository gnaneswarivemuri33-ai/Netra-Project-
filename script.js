

const rovers = [
  { id: "R-01", zone: "Library", status: "Online", battery: 92, temperature: 32, sonar: 120, speed: 1.2, distance: 2.4 },
  { id: "R-02", zone: "Admin block", status: "Online", battery: 67, temperature: 32, sonar: 110, speed: 1.2, distance: 1.8 },
  { id: "R-03", zone: "R&D block", status: "Online", battery: 57, temperature: 32, sonar: 98, speed: 1.2, distance: 4.4 },
  { id: "R-04", zone: "Hostel Gate", status: "Online", battery: 89, temperature: 32, sonar: 78, speed: 1.2, distance: 5.4 },
  { id: "R-05", zone: "Food court", status: "Online", battery: 56, temperature: 32, sonar: 56, speed: 1.2, distance: 6.4 },
  { id: "R-06", zone: "Sports arena", status: "Offline", battery: 78, temperature: 32, sonar: 89, speed: 0, distance: 7.4 }
];

let selectedRover = rovers[0];
let historyData = [];

// Display rover fleet
function renderFleet() {
  const body = document.getElementById("fleet-body");
  if (!body) return;

  const searchInput = document.getElementById("rover-search");
  const search = searchInput
    ? searchInput.value.trim().toLowerCase()
    : "";

  body.innerHTML = "";

  const filteredRovers = rovers.filter(rover =>
    rover.id.toLowerCase().includes(search) ||
    rover.zone.toLowerCase().includes(search)
  );

  if (filteredRovers.length === 0) {
    body.innerHTML = `
      <tr>
        <td colspan="8">No matching rovers found.</td>
      </tr>
    `;
    return;
  }

  filteredRovers.forEach(rover => {
    const row = document.createElement("tr");

    if (rover.id === selectedRover.id) {
      row.classList.add("selected");
    }

    row.innerHTML = `
      <td>${rover.id}</td>
      <td>${rover.zone}</td>
      <td class="${rover.status === "Online" ? "status-online" : "status-offline"}">${rover.status}</td>
      <td>${rover.battery}%</td>
      <td>${rover.temperature}°C</td>
      <td>${rover.sonar} cm</td>
      <td>${rover.speed.toFixed(1)} m/s</td>
      <td>${rover.distance.toFixed(1)} km</td>
    `;

    row.addEventListener("click", () => {
      selectedRover = rover;
      renderFleet();
      updateRoverDetails();
    });

    body.appendChild(row);
  });
}

// Update dashboard statistics
function updateDashboard() {
  const online = rovers.filter(
    rover => rover.status === "Online"
  ).length;

  const averageBattery = rovers.reduce(
    (sum, rover) => sum + rover.battery, 0
  ) / rovers.length;

  const totalDistance = rovers.reduce(
    (sum, rover) => sum + rover.distance, 0
  );

  const onlineElement = document.getElementById("online-count");
  const batteryElement = document.getElementById("average-battery");
  const distanceElement = document.getElementById("total-distance");

  if (onlineElement) {
    onlineElement.textContent = `${online}/${rovers.length}`;
  }

  if (batteryElement) {
    batteryElement.textContent = `${averageBattery.toFixed(0)}%`;
  }

  if (distanceElement) {
    distanceElement.textContent = `${totalDistance.toFixed(1)} km`;
  }

  renderFleet();
}

// Update selected rover information
function updateRoverDetails() {
  const details = document.getElementById("rover-details");
  if (!details || !selectedRover) return;

  details.innerHTML = `
    <h3>${selectedRover.id}</h3>
    <p>Zone: ${selectedRover.zone}</p>
    <p>Status: ${selectedRover.status}</p>
    <p>Battery: ${selectedRover.battery}%</p>
    <p>Temperature: ${selectedRover.temperature}°C</p>
    <p>Sonar: ${selectedRover.sonar} cm</p>
    <p>Speed: ${selectedRover.speed.toFixed(1)} m/s</p>
    <p>Distance: ${selectedRover.distance.toFixed(1)} km</p>
  `;
}

// Update live clock
function updateClock() {
  const clock = document.getElementById("clock");

  if (clock) {
    clock.textContent = new Date().toLocaleTimeString();
  }
}

// Initialize dashboard
document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("rover-search");

  if (searchInput) {
    searchInput.addEventListener("input", renderFleet);
  }

  updateDashboard();
  updateRoverDetails();
  updateClock();

  setInterval(updateClock, 1000);
});
