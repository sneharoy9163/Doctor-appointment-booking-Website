document.addEventListener("DOMContentLoaded", function () {
    // Retrieve token data from localStorage
    const tokenDataRaw = localStorage.getItem("tokenData");
    if (!tokenDataRaw) {
        document.getElementById("details").style.display = "none";
        document.getElementById("tokenNum").textContent = "--";
        document.getElementById("appDate").textContent = "--";
        document.getElementById("noData").style.display = "block";
        return;
    }

    const data = JSON.parse(tokenDataRaw);

    // Fill token ID and appointment date
    document.getElementById("tokenNum").textContent = data.tokenID;
    document.getElementById("appDate").textContent = data.date;
    // Build details section
    let detailsHTML = `
        <div class="data-item"><strong>Name:</strong> ${data.fullName}</div>
        <div class="data-item"><strong>Age:</strong> ${data.age}</div>
        <div class="data-item"><strong>Gender:</strong> ${data.gender}</div>
        <div class="data-item"><strong>Phone:</strong> ${data.phone}</div>
        <div class="data-item"><strong>Doctor Type:</strong> ${data.doctor}</div>
    `;

    if (data.guardian) {
        detailsHTML += `<div class="data-item"><strong>Guardian:</strong> ${data.guardian}</div>`;
    }

    document.getElementById("details").innerHTML = detailsHTML;
    // Clear storage so token is not reused
      localStorage.removeItem("tokenData");
});