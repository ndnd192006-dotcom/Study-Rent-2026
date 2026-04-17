function rentItem(item) {
    document.getElementById("popupText").innerText =
        "✅ You requested: " + item;
    document.getElementById("popup").style.display = "flex";
}

function closePopup() {
    document.getElementById("popup").style.display = "none";
}

function saveInfo() {
    alert("✔ Your info saved successfully!");
}