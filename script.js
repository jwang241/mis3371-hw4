document.addEventListener("DOMContentLoaded", function () {
  loadStates();
  checkCookie();
  setupAutoSave();
});

async function loadStates() {
  try {
    const response = await fetch("states.json");

    if (!response.ok) {
      throw new Error("Could not load states file.");
    }

    const states = await response.json();
    const stateSelect = document.getElementById("state");

    states.forEach(function (state) {
      const option = document.createElement("option");
      option.value = state.abbreviation;
      option.textContent = state.name;
      stateSelect.appendChild(option);
    });
  } catch (error) {
    console.error("Fetch error:", error);
  }
}

function setCookie(name, value, hours) {
  const date = new Date();
  date.setTime(date.getTime() + hours * 60 * 60 * 1000);

  document.cookie =
    name + "=" + encodeURIComponent(value) +
    "; expires=" + date.toUTCString() +
    "; path=/";
}

function getCookie(name) {
  const cookieName = name + "=";
  const cookies = document.cookie.split(";");

  for (let cookie of cookies) {
    cookie = cookie.trim();

    if (cookie.indexOf(cookieName) === 0) {
      return decodeURIComponent(cookie.substring(cookieName.length));
    }
  }

  return "";
}

function deleteCookie(name) {
  document.cookie =
    name + "=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/";
}

function checkCookie() {
  const firstName = getCookie("firstName");
  const welcomeMessage = document.getElementById("welcomeMessage");
  const newUserBtn = document.getElementById("newUserBtn");

  if (firstName !== "") {
    welcomeMessage.textContent = "Welcome back, " + firstName + "!";
    document.getElementById("firstName").value = firstName;
    newUserBtn.style.display = "inline-block";
    loadSavedData();
  } else {
    welcomeMessage.textContent = "Welcome New User!";
    newUserBtn.style.display = "none";
  }
}

function saveForm() {
  const rememberMe = document.getElementById("rememberMe").checked;
  const firstName = document.getElementById("firstName").value.trim();

  if (rememberMe && firstName !== "") {
    setCookie("firstName", firstName, 48);
    saveAllLocalStorage();
    alert("Your information has been saved.");
  } else {
    deleteCookie("firstName");
    localStorage.clear();
    alert("Remember Me is off. Saved data was cleared.");
  }

  checkCookie();
}

function setupAutoSave() {
  const fields = [
    "lastName",
    "email",
    "phone",
    "address",
    "state",
    "reason"
  ];

  fields.forEach(function (fieldId) {
    const field = document.getElementById(fieldId);

    field.addEventListener("blur", function () {
      if (document.getElementById("rememberMe").checked) {
        localStorage.setItem(fieldId, field.value);
      }
    });
  });
}

function saveAllLocalStorage() {
  const fields = [
    "lastName",
    "email",
    "phone",
    "address",
    "state",
    "reason"
  ];

  fields.forEach(function (fieldId) {
    const field = document.getElementById(fieldId);
    localStorage.setItem(fieldId, field.value);
  });
}

function loadSavedData() {
  const fields = [
    "lastName",
    "email",
    "phone",
    "address",
    "state",
    "reason"
  ];

  fields.forEach(function (fieldId) {
    const savedValue = localStorage.getItem(fieldId);

    if (savedValue !== null) {
      document.getElementById(fieldId).value = savedValue;
    }
  });
}

function startNewUser() {
  deleteCookie("firstName");
  localStorage.clear();
  document.getElementById("patientForm").reset();
  location.reload();
}

function clearFormData() {
  deleteCookie("firstName");
  localStorage.clear();
}