
// ========================================
// VELCHESS — Main Application
// Version 1.0
// ========================================

document.addEventListener("DOMContentLoaded", () => {

  const pages = document.querySelectorAll(".page");
  const navItems = document.querySelectorAll(".nav-item");
  const breadcrumb = document.getElementById("breadcrumb");
  const sidebar = document.getElementById("sidebar");
  const menuToggle = document.getElementById("menuToggle");

  // PAGE NAVIGATION
  function navigateTo(pageName) {
    const selectedPage = document.getElementById(pageName);

    if (!selectedPage) return;

    pages.forEach(page => page.classList.remove("active"));
    selectedPage.classList.add("active");

    navItems.forEach(item => {
      item.classList.toggle(
        "active",
        item.dataset.page === pageName
      );
    });

    const activeItem = document.querySelector(
      `.nav-item[data-page="${pageName}"]`
    );

    breadcrumb.textContent =
      activeItem?.textContent.trim() ||
      (pageName === "home" ? "Dashboard" : pageName);

    sidebar.classList.remove("open");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  // SIDEBAR NAVIGATION
  navItems.forEach(item => {
    item.addEventListener("click", () => {
      navigateTo(item.dataset.page);
    });
  });

  // BUTTONS WITH DATA-PAGE
  document.querySelectorAll("[data-page]").forEach(button => {
    button.addEventListener("click", event => {
      const page = button.dataset.page;

      if (page) {
        event.preventDefault();
        navigateTo(page);
      }
    });
  });

  // MOBILE SIDEBAR
  menuToggle.addEventListener("click", () => {
    sidebar.classList.toggle("open");
  });

  document.addEventListener("click", event => {
    if (
      window.innerWidth <= 760 &&
      sidebar.classList.contains("open") &&
      !sidebar.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      sidebar.classList.remove("open");
    }
  });

  // DATE
  const today = document.getElementById("today");

  today.textContent = new Date().toLocaleDateString(
    "en-US",
    {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric"
    }
  );

 
// VELCHESS ACCOUNT AUTHENTICATION

const modal = document.getElementById("accountModal");
const modalTitle = document.getElementById("modalTitle");
const modalSubtitle = document.getElementById("modalSubtitle");
const loginButton = document.getElementById("loginButton");
const registerButton = document.getElementById("registerButton");
const profileLogin = document.getElementById("profileLogin");
const modalClose = document.getElementById("modalClose");

const accountForm = document.getElementById("accountForm");
const usernameGroup = document.getElementById("usernameGroup");
const usernameInput = document.getElementById("username");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const authSubmit = document.getElementById("authSubmit");
const authMessage = document.getElementById("authMessage");
const authSwitch = document.getElementById("authSwitch");
const authSwitchText = document.getElementById("authSwitchText");

let authMode = "login";

function openModal(type) {
    authMode = type;

    const registering = type === "register";

    modalTitle.textContent = registering
        ? "Create your account."
        : "Welcome back.";

    modalSubtitle.textContent = registering
        ? "Join the VELCHESS community."
        : "Login to your VELCHESS account.";

    usernameGroup.hidden = !registering;
    usernameInput.required = registering;

    authSubmit.textContent = registering
        ? "Create Account"
        : "Login";

    authSwitchText.textContent = registering
        ? "Already have an account?"
        : "New to VELCHESS?";

    authSwitch.textContent = registering
        ? "Login"
        : "Create an account";

    authMessage.textContent =
        "Your account is protected by Supabase authentication.";

    modal.classList.add("open");
}

function closeModal() {
    modal.classList.remove("open");
}

loginButton.addEventListener("click", () => openModal("login"));
registerButton.addEventListener("click", () => openModal("register"));
profileLogin.addEventListener("click", () => openModal("login"));

modalClose.addEventListener("click", closeModal);

authSwitch.addEventListener("click", () => {
    openModal(authMode === "login" ? "register" : "login");
});

accountForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = emailInput.value.trim();
    const password = passwordInput.value;
    const username = usernameInput.value.trim();

    authSubmit.disabled = true;
    authSubmit.textContent = "Please wait...";

    try {
        if (authMode === "register") {
            if (!/^[a-zA-Z0-9_]{3,20}$/.test(username)) {
                throw new Error(
                    "Username must be 3–20 characters using letters, numbers or underscores."
                );
            }

            const { data, error } =
                await window.velchessSupabase.auth.signUp({
                    email,
                    password,
                    options: {
                        data: {
                            username: username
                        }
                    }
                });

            if (error) throw error;

            authMessage.textContent = data.session
                ? "Account created successfully!"
                : "Account created! Check your email to confirm registration.";

            if (data.session) {
                window.velchessUser = data.user;
                setTimeout(closeModal, 1200);
            }

        } else {
            const { data, error } =
                await window.velchessSupabase.auth.signInWithPassword({
                    email,
                    password
                });

            if (error) throw error;

            window.velchessUser = data.user;

            authMessage.textContent = "Login successful!";
            setTimeout(closeModal, 1000);
        }

    } catch (error) {
        authMessage.textContent = error.message;
    } finally {
        authSubmit.disabled = false;
        authSubmit.textContent =
            authMode === "register" ? "Create Account" : "Login";
    }
});

console.log("VELCHESS authentication interface initialized.");

  function closeModal() {
    modal.classList.remove("open");
  }

  loginButton.addEventListener("click", () => {
    openModal("login");
  });

  registerButton.addEventListener("click", () => {
    openModal("register");
  });

  profileLogin.addEventListener("click", () => {
    openModal("login");
  });

  modalClose.addEventListener("click", closeModal);

  modal.addEventListener("click", event => {
    if (event.target === modal) {
      closeModal();
    }
  });

  // DEMO FORM ONLY — NO ACCOUNT IS CREATED
 
  // ESCAPE KEY
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeModal();
      sidebar.classList.remove("open");
    }
  });

  console.log("VELCHESS v1.0 initialized successfully.");

// ===================================
// VELCHESS MODERATOR MANAGEMENT
// DEMO VERSION — LOCAL ONLY
// ===================================

const demoUsers = [
  { username: "KinFounder", elo: 1500, role: "Founder" },
  { username: "KnightMaster", elo: 1350, role: "Member" },
  { username: "ChessKing", elo: 1280, role: "Moderator" },
  { username: "RapidPlayer", elo: 1100, role: "Member" },
  { username: "CheckmatePro", elo: 1600, role: "Member" }
];

const userList = document.getElementById("moderatorUserList");
const userSearch = document.getElementById("moderatorSearch");

function renderModeratorUsers(search = "") {

  if (!userList) return;

  userList.innerHTML = "";

  const filteredUsers = demoUsers.filter(user =>
    user.username.toLowerCase().includes(search.toLowerCase())
  );

  if (filteredUsers.length === 0) {
    userList.textContent = "No users found.";
    return;
  }

  filteredUsers.forEach(user => {

    const row = document.createElement("div");
    row.className = "moderator-user";

    const player = document.createElement("strong");
    player.textContent = user.username;

    const elo = document.createElement("span");
    elo.textContent = user.elo + " ELO";

    const role = document.createElement("span");

    if (user.role === "Moderator") {
      role.innerHTML = '<span class="moderator-badge">⬡ MOD</span>';
    } else if (user.role === "Founder") {
      role.textContent = "♔ Founder";
    } else {
      role.textContent = "Member";
    }

    const action = document.createElement("div");

    if (user.role === "Founder") {
      action.textContent = "Protected";
    } else {
      const button = document.createElement("button");

      button.textContent =
        user.role === "Moderator" ? "Remove Mod" : "Promote";

      button.addEventListener("click", () => {

        if (user.role === "Moderator") {
          user.role = "Member";
        } else {
          user.role = "Moderator";
        }

        renderModeratorUsers(userSearch.value);

      });

      action.appendChild(button);
    }

    row.append(player, elo, role, action);
    userList.appendChild(row);

  });
}

// SEARCH USERS
if (userSearch) {
  userSearch.addEventListener("input", () => {
    renderModeratorUsers(userSearch.value);
  });
}

// INITIAL RENDER
renderModeratorUsers();


});
