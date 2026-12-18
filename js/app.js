
// =========================================
// NordWest Business School LMS
// Shared JavaScript
// =========================================


// 1. Fictional demonstration accounts

const demoUsers = [

    {
        id: "NBS-2026-001",
        name: "Sophie Becker",
        role: "student",
        email: "sophie.becker@nordwest.example",
        password: "Student123!",
        dashboard:
            "Role-based dashboards/student-dashboard.html"
    },

    {
        id: "NBS-L001",
        name: "Anna Müller",
        role: "lecturer",
        email: "anna.muller@nordwest.example",
        password: "Lecturer123!",
        dashboard:
            "Role-based dashboards/lecturer-dashboard.html"
    },

    {
        id: "NBS-E001",
        name: "Markus Schneider",
        role: "exam",
        email: "markus.schneider@nordwest.example",
        password: "Exam123!",
        dashboard:
            "Administration/exam-office.html"
    },

    {
        id: "NBS-A001",
        name: "Julia Weber",
        role: "academic",
        email: "julia.weber@nordwest.example",
        password: "Academic123!",
        dashboard:
            "Administration/administration.html"
    },

    {
        id: "NBS-IT001",
        name: "Daniel Wagner",
        role: "it",
        email: "daniel.wagner@nordwest.example",
        password: "ITAdmin123!",
        dashboard:
            "Administration/it-admin.html"
    }

];


// 2. Initialise the login page

document.addEventListener(
    "DOMContentLoaded",
    function () {

        const loginForm =
            document.getElementById("loginForm");

        if (loginForm) {
            initialiseLogin();
        }

    }
);


// 3. Login page functionality

function initialiseLogin() {

    const loginForm =
        document.getElementById("loginForm");

    const emailInput =
        document.getElementById("email");

    const passwordInput =
        document.getElementById("password");

    const togglePassword =
        document.getElementById("togglePassword");

    const demoRole =
        document.getElementById("demoRole");

    const loginMessage =
        document.getElementById("loginMessage");


    // Show or hide the password

    togglePassword.addEventListener(
        "click",
        function () {

            const isHidden =
                passwordInput.type === "password";

            passwordInput.type =
                isHidden ? "text" : "password";

            togglePassword.textContent =
                isHidden ? "Hide" : "Show";

            togglePassword.setAttribute(
                "aria-pressed",
                String(isHidden)
            );

        }
    );


    // Automatically fill demonstration credentials

    demoRole.addEventListener(
        "change",
        function () {

            const selectedRole = demoRole.value;

            const selectedUser = demoUsers.find(
                function (user) {
                    return user.role === selectedRole;
                }
            );

            if (selectedUser) {

                emailInput.value = selectedUser.email;

                passwordInput.value =
                    selectedUser.password;

            } else {

                emailInput.value = "";
                passwordInput.value = "";

            }

            loginMessage.hidden = true;

        }
    );


    // Remove old error messages when editing

    loginForm.addEventListener(
        "input",
        function () {

            loginMessage.hidden = true;

        }
    );


    // Validate demonstration login

    loginForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();

            const email =
                emailInput.value.trim().toLowerCase();

            const password =
                passwordInput.value;

            const matchedUser = demoUsers.find(
                function (user) {

                    return user.email === email &&
                           user.password === password;

                }
            );


            // Incorrect login details

            if (!matchedUser) {

                loginMessage.textContent =
                    "Incorrect email address or password. " +
                    "Please check your demonstration credentials.";

                loginMessage.hidden = false;

                return;

            }


            // Store the demonstration session

            const currentUser = {

                id: matchedUser.id,
                name: matchedUser.name,
                role: matchedUser.role,
                email: matchedUser.email

            };

            try {

                sessionStorage.setItem(
                    "nordwestUser",
                    JSON.stringify(currentUser)
                );

            } catch (error) {

                loginMessage.textContent =
                    "The browser could not save the demo session. " +
                    "Please open the LMS using a local web server.";

                loginMessage.hidden = false;

                return;

            }


            // Redirect to the correct dashboard

            window.location.href =
                matchedUser.dashboard;

        }
    );

}


// 4. Retrieve the current demonstration user

function getCurrentUser() {

    try {

        const storedUser =
            sessionStorage.getItem("nordwestUser");

        return storedUser
            ? JSON.parse(storedUser)
            : null;

    } catch (error) {

        return null;

    }

}


// 5. Sign out of the demonstration portal

function logout() {

    sessionStorage.removeItem("nordwestUser");

    window.location.href = "../index.html";

}

// =========================================
// 6. Shared portal functionality
// =========================================

document.addEventListener(
    "DOMContentLoaded",
    function () {

        const requiredRole = document.body.dataset.role;

        if (!requiredRole) {
            return;
        }

        const currentUser = getCurrentUser();

        // Check the demonstration session

       if (!currentUser ||
    !requiredRole.split(",").map(
        role => role.trim()
    ).includes(currentUser.role)) {

    window.location.replace("../index.html");

    return;

}

        // Display the current user's name

        document.querySelectorAll(
            "[data-user-name]"
        ).forEach(function (element) {

            element.textContent = currentUser.name;

        });

        // Enable sign-out buttons

        document.querySelectorAll(
            "[data-logout]"
        ).forEach(function (button) {

            button.addEventListener("click", logout);

        });

        // Initialise student dashboard

        if (document.getElementById("firstName")) {

            initialiseStudentDashboard(currentUser);

        }

    }
);


// =========================================
// 7. Student dashboard
// =========================================

function initialiseStudentDashboard(currentUser) {

    const firstName =
        currentUser.name.split(" ")[0];

    document.getElementById("firstName").textContent =
        firstName;

    // Display the current date in German local time

    const today = new Date();

    const formattedDate = today.toLocaleDateString(
        "en-GB",
        {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
            timeZone: "Europe/Berlin"
        }
    );

    document.getElementById(
        "dashboardDate"
    ).textContent = formattedDate;

}

// =========================================
// 8. Lecturer dashboard
// =========================================

document.addEventListener(
    "DOMContentLoaded",
    function () {

        const lecturerFirstName =
            document.getElementById("lecturerFirstName");

        if (!lecturerFirstName) {
            return;
        }

        const currentUser = getCurrentUser();

        if (!currentUser ||
            currentUser.role !== "lecturer") {

            return;

        }

        initialiseLecturerDashboard(currentUser);

    }
);


function initialiseLecturerDashboard(currentUser) {

    // Display the lecturer's first name

    const firstName =
        currentUser.name.split(" ")[0];

    document.getElementById(
        "lecturerFirstName"
    ).textContent = firstName;


    // Display the date in German local time

    const today = new Date();

    const formattedDate = today.toLocaleDateString(
        "en-GB",
        {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
            timeZone: "Europe/Berlin"
        }
    );

    document.getElementById(
        "lecturerDashboardDate"
    ).textContent = formattedDate;

}

// =========================================
// 9. Student profile functionality
// =========================================

document.addEventListener(
    "DOMContentLoaded",
    function () {

        const profileForm =
            document.getElementById("studentProfileForm");

        if (!profileForm) {
            return;
        }

        const currentUser = getCurrentUser();

        if (!currentUser ||
            currentUser.role !== "student") {

            return;

        }

        initialiseStudentProfile(currentUser);

    }
);


function initialiseStudentProfile(currentUser) {

    const profileForm =
        document.getElementById("studentProfileForm");

    const personalEmail =
        document.getElementById("personalEmail");

    const phoneNumber =
        document.getElementById("phoneNumber");

    const studentCity =
        document.getElementById("studentCity");

    const studentCountry =
        document.getElementById("studentCountry");

    const profileMessage =
        document.getElementById("profileMessage");

    const cancelButton =
        document.getElementById("cancelProfileChanges");


    // Display official student information

    document.getElementById(
        "profileStudentNumber"
    ).textContent = currentUser.id;

    document.getElementById(
        "profileStudentId"
    ).textContent = currentUser.id;

    document.getElementById(
        "profileUniversityEmail"
    ).textContent = currentUser.email;


    // Use a separate storage record for each student

    const storageKey =
        "nordwestProfile_" + currentUser.id;


    // Fictional default contact details

    const defaultProfile = {

        personalEmail: "sophie.becker@example.com",
        phoneNumber: "+49 000 000000",
        city: "Hamburg",
        country: "Germany"

    };


    // Retrieve previously saved contact details

    function loadProfile() {

        try {

            const storedProfile =
                localStorage.getItem(storageKey);

            return storedProfile
                ? {
                    ...defaultProfile,
                    ...JSON.parse(storedProfile)
                }
                : { ...defaultProfile };

        } catch (error) {

            return { ...defaultProfile };

        }

    }


    let savedProfile = loadProfile();


    // Display the saved contact details

    function displayProfile(profile) {

        personalEmail.value =
            profile.personalEmail;

        phoneNumber.value =
            profile.phoneNumber;

        studentCity.value =
            profile.city;

        studentCountry.value =
            profile.country;

    }


    displayProfile(savedProfile);


    // Display feedback messages

    function showProfileMessage(message, type) {

        profileMessage.textContent = message;

        profileMessage.className =
            "feedback-message " + type;

        profileMessage.hidden = false;

    }


    // Validate and save profile changes

    profileForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();

            const updatedProfile = {

                personalEmail:
                    personalEmail.value.trim(),

                phoneNumber:
                    phoneNumber.value.trim(),

                city:
                    studentCity.value.trim(),

                country:
                    studentCountry.value.trim()

            };


            // Check required information

            if (!updatedProfile.personalEmail ||
                !updatedProfile.phoneNumber ||
                !updatedProfile.city ||
                !updatedProfile.country) {

                showProfileMessage(
                    "Please complete all required fields.",
                    "error"
                );

                return;

            }


            // Validate telephone number format

            const phonePattern =
                /^\+?[0-9\s()-]{7,25}$/;

            const phoneDigits =
                updatedProfile.phoneNumber.replace(
                    /\D/g,
                    ""
                );

            if (!phonePattern.test(
                    updatedProfile.phoneNumber
                ) ||
                phoneDigits.length < 7 ||
                phoneDigits.length > 15) {

                showProfileMessage(
                    "Please enter a valid telephone number.",
                    "error"
                );

                return;

            }


            // Save fictional profile information

            try {

                localStorage.setItem(
                    storageKey,
                    JSON.stringify(updatedProfile)
                );

                savedProfile = {
                    ...updatedProfile
                };

                displayProfile(savedProfile);

                showProfileMessage(
                    "Your contact details have been saved successfully.",
                    "success"
                );

            } catch (error) {

                showProfileMessage(
                    "Your changes could not be saved. " +
                    "Please check your browser storage settings.",
                    "error"
                );

            }

        }
    );


    // Cancel unsaved changes

    cancelButton.addEventListener(
        "click",
        function () {

            displayProfile(savedProfile);

            showProfileMessage(
                "Unsaved changes have been discarded.",
                "success"
            );

        }
    );


    // Hide previous feedback when editing

    profileForm.addEventListener(
        "input",
        function () {

            profileMessage.hidden = true;

        }
    );

}

// =========================================
// 10. Notification centre
// =========================================

document.addEventListener(
    "DOMContentLoaded",
    function () {

        const notificationList =
            document.getElementById("notificationList");

        if (!notificationList) {
            return;
        }

        const currentUser = getCurrentUser();

        if (!currentUser ||
            !["student", "lecturer"].includes(currentUser.role)) {

            return;

        }

        initialiseNotifications(currentUser);

    }
);


// Configure role-specific navigation

function configureNotificationNavigation(currentUser) {

    const isStudent = currentUser.role === "student";

    const roleName = isStudent
        ? "Student"
        : "Lecturer";

    const dashboardPath = isStudent
        ? "../Role-based dashboards/student-dashboard.html"
        : "../Role-based dashboards/lecturer-dashboard.html";


    document.getElementById(
        "notificationPortalRole"
    ).textContent = roleName + " portal";

    document.getElementById(
        "notificationAccountRole"
    ).textContent = roleName;

    document.getElementById(
        "notificationDashboardLink"
    ).href = dashboardPath;


    const initials = currentUser.name
        .split(" ")
        .map(function (name) {
            return name.charAt(0);
        })
        .join("")
        .substring(0, 2);

    document.getElementById(
        "notificationAvatar"
    ).textContent = initials;


    const navigation = document.getElementById(
        "notificationNavigation"
    );


    // Student navigation

    const studentLinks = [

        ["Dashboard", dashboardPath],

        ["meetMyStudent", null],

        ["My profile", "student-profile.html"],
        ["Notifications", "notifications.html"],
        ["Student support", "support.html"],

        ["teachMyStudent", null],

        ["My courses", "../teachMyStudent/courses.html"],
        ["Learning materials", "../teachMyStudent/materials.html"],
        ["Assignments", "../teachMyStudent/assignments.html"],
        ["Online classes", "../teachMyStudent/online-classes.html"],

        ["testMyStudent", null],

        ["Exam registration", "../testMyStudent/exam-registration.html"],
        ["Examination portal", "../testMyStudent/examination.html"],

        ["gradeMyStudent", null],

        ["My results", "../gradeMyStudent/results.html"]

    ];


    // Lecturer navigation

    const lecturerLinks = [

        ["Dashboard", dashboardPath],

        ["meetMyStudent", null],

        ["Notifications", "notifications.html"],
        ["Academic support", "support.html"],

        ["teachMyStudent", null],

        ["Course management", "../teachMyStudent/manage-courses.html"],
        ["Learning materials", "../teachMyStudent/materials.html"],
        ["Manage assignments", "../teachMyStudent/manage-assignments.html"],
        ["Online classes", "../teachMyStudent/online-classes.html"],

        ["testMyStudent", null],

        ["Manage examinations", "../testMyStudent/manage-exams.html"],

        ["gradeMyStudent", null],

        ["Mark submissions", "../gradeMyStudent/marking.html"],
        ["Manage grades", "../gradeMyStudent/manage-grades.html"]

    ];


    const selectedLinks = isStudent
        ? studentLinks
        : lecturerLinks;


    navigation.replaceChildren();

    selectedLinks.forEach(function (item) {

        if (!item[1]) {

            const heading = document.createElement("p");

            heading.className = "nav-heading";
            heading.textContent = item[0];

            navigation.appendChild(heading);

        } else {

            const link = document.createElement("a");

            link.textContent = item[0];
            link.href = item[1];

            if (item[0] === "Notifications") {

                link.className = "active";

                link.setAttribute(
                    "aria-current",
                    "page"
                );

            }

            navigation.appendChild(link);

        }

    });

}


// Fictional notification records

function getDemoNotifications(role) {

    const studentNotifications = [

        {
            id: "SN001",
            category: "general",
            title: "Welcome to NordWest",
            message:
                "Your academic portal is ready to explore. " +
                "Review your student profile and academic information.",
            date: "9 December 2026",
            link: "student-profile.html",
            linkText: "View my profile"
        },

        {
            id: "SN002",
            category: "coursework",
            title: "Upcoming assignment",
            message:
                "Your BUS101 Management Case Study is due " +
                "on 15 January 2027.",
            date: "9 December 2026",
            link: "../teachMyStudent/assignments.html",
            linkText: "View assignment"
        },

        {
            id: "SN003",
            category: "examination",
            title: "Examination registration",
            message:
                "Complete your required coursework before " +
                "registering for the Business Management Exam.",
            date: "9 December 2026",
            link: "../testMyStudent/exam-registration.html",
            linkText: "Check examination eligibility"
        }

    ];


    const lecturerNotifications = [

        {
            id: "LN001",
            category: "general",
            title: "Welcome to the lecturer portal",
            message:
                "Your teaching dashboard is available. " +
                "Review your assigned courses and teaching activities.",
            date: "9 December 2026",
            link: "../Role-based dashboards/lecturer-dashboard.html",
            linkText: "View lecturer dashboard"
        },

        {
            id: "LN002",
            category: "coursework",
            title: "Submission awaiting review",
            message:
                "One demonstration student submission " +
                "is awaiting academic assessment.",
            date: "9 December 2026",
            link: "../gradeMyStudent/marking.html",
            linkText: "Review submissions"
        },

        {
            id: "LN003",
            category: "examination",
            title: "Examination preparation",
            message:
                "Review the Business Management Exam " +
                "questions and assessment settings.",
            date: "9 December 2026",
            link: "../testMyStudent/manage-exams.html",
            linkText: "Manage examinations"
        },

        {
            id: "LN004",
            category: "online",
            title: "Upcoming online class",
            message:
                "The Digital Strategy Seminar is scheduled " +
                "for 12 January 2027.",
            date: "9 December 2026",
            link: "../teachMyStudent/online-classes.html",
            linkText: "View teaching schedule"
        }

    ];


    return role === "student"
        ? studentNotifications
        : lecturerNotifications;

}


// Initialise notification functionality

function initialiseNotifications(currentUser) {

    configureNotificationNavigation(currentUser);


    const notifications =
        getDemoNotifications(currentUser.role);

    const storageKey =
        "nordwestNotifications_" + currentUser.id;


    const notificationList =
        document.getElementById("notificationList");

    const categoryFilter =
        document.getElementById("notificationCategory");

    const statusFilter =
        document.getElementById("notificationStatus");

    const markAllButton =
        document.getElementById("markAllNotificationsRead");

    const emptyState =
        document.getElementById("notificationEmptyState");

    const feedback =
        document.getElementById("notificationFeedback");

    const resetFilters =
        document.getElementById("resetNotificationFilters");


    const categoryNames = {

        general: "General",
        coursework: "Coursework",
        examination: "Examinations",
        results: "Results",
        online: "Online classes"

    };


    const categorySymbols = {

        general: "G",
        coursework: "C",
        examination: "E",
        results: "R",
        online: "O"

    };


    // Retrieve saved read notification IDs

    let readIds = [];

    try {

        const storedReadIds = JSON.parse(
            localStorage.getItem(storageKey) || "[]"
        );

        if (Array.isArray(storedReadIds)) {

            readIds = storedReadIds.filter(
                function (id) {

                    return notifications.some(
                        function (notification) {
                            return notification.id === id;
                        }
                    );

                }
            );

        }

    } catch (error) {

        readIds = [];

    }


    // Display feedback

    function showNotificationFeedback(message, type) {

        feedback.textContent = message;

        feedback.className =
            "feedback-message " + type;

        feedback.hidden = false;

    }


    // Save read status

    function saveReadStatus(updatedIds) {

        try {

            localStorage.setItem(
                storageKey,
                JSON.stringify(updatedIds)
            );

            readIds = updatedIds;

            return true;

        } catch (error) {

            showNotificationFeedback(
                "Notification status could not be saved.",
                "error"
            );

            return false;

        }

    }


    // Update notification counters

    function updateNotificationCounts() {

        const total = notifications.length;

        const read = notifications.filter(
            function (notification) {
                return readIds.includes(notification.id);
            }
        ).length;

        const unread = total - read;


        document.getElementById(
            "totalNotifications"
        ).textContent = total;

        document.getElementById(
            "unreadNotifications"
        ).textContent = unread;

        document.getElementById(
            "readNotifications"
        ).textContent = read;


        markAllButton.disabled = unread === 0;

    }


    // Create an individual notification card

    function createNotificationCard(notification) {

        const isRead =
            readIds.includes(notification.id);


        const article =
            document.createElement("article");

        article.className = isRead
            ? "notification-record"
            : "notification-record unread";


        const symbol =
            document.createElement("div");

        symbol.className = "notification-symbol";

        symbol.textContent =
            categorySymbols[notification.category];

        symbol.setAttribute("aria-hidden", "true");


        const body =
            document.createElement("div");

        body.className = "notification-body";


        const meta =
            document.createElement("div");

        meta.className = "notification-meta";


        const category =
            document.createElement("span");

        category.className = "notification-category";

        category.textContent =
            categoryNames[notification.category];


        const date =
            document.createElement("span");

        date.textContent = notification.date;


        const status =
            document.createElement("span");

        status.className = isRead
            ? "read-indicator"
            : "unread-indicator";

        status.textContent = isRead
            ? "Read"
            : "Unread";


        meta.append(category, date, status);


        const title =
            document.createElement("h3");

        title.textContent = notification.title;


        const message =
            document.createElement("p");

        message.textContent = notification.message;


        const actions =
            document.createElement("div");

        actions.className = "notification-actions";


        const readButton =
            document.createElement("button");

        readButton.type = "button";

        readButton.className = "outline-button";

        readButton.textContent = isRead
            ? "Mark as unread"
            : "Mark as read";

        readButton.setAttribute(
            "aria-label",
            readButton.textContent + ": " + notification.title
        );


        readButton.addEventListener(
            "click",
            function () {

                const updatedIds = isRead
                    ? readIds.filter(
                        function (id) {
                            return id !== notification.id;
                        }
                    )
                    : [...readIds, notification.id];


                if (saveReadStatus(updatedIds)) {

                    renderNotifications();

                    showNotificationFeedback(
                        isRead
                            ? "Notification marked as unread."
                            : "Notification marked as read.",
                        "success"
                    );

                    statusFilter.focus();

                }

            }
        );


        const link =
            document.createElement("a");

        link.className = "text-link";

        link.href = notification.link;

        link.textContent =
            notification.linkText + " →";


        actions.append(readButton, link);

        body.append(meta, title, message, actions);

        article.append(symbol, body);


        return article;

    }


    // Filter and display notifications

    function renderNotifications() {

        const selectedCategory = categoryFilter.value;

        const selectedStatus = statusFilter.value;


        const filteredNotifications =
            notifications.filter(function (notification) {

                const isRead =
                    readIds.includes(notification.id);


                const matchesCategory =
                    selectedCategory === "all" ||
                    notification.category === selectedCategory;


                const matchesStatus =
                    selectedStatus === "all" ||
                    (selectedStatus === "read" && isRead) ||
                    (selectedStatus === "unread" && !isRead);


                return matchesCategory && matchesStatus;

            });


        notificationList.replaceChildren();


        filteredNotifications.forEach(
            function (notification) {

                notificationList.appendChild(
                    createNotificationCard(notification)
                );

            }
        );


        emptyState.hidden =
            filteredNotifications.length !== 0;


        document.getElementById(
            "notificationResultCount"
        ).textContent =
            "Showing " +
            filteredNotifications.length +
            " of " +
            notifications.length +
            " notifications.";


        updateNotificationCounts();

    }


    // Category filtering

    categoryFilter.addEventListener(
        "change",
        function () {

            feedback.hidden = true;

            renderNotifications();

        }
    );


    // Read and unread filtering

    statusFilter.addEventListener(
        "change",
        function () {

            feedback.hidden = true;

            renderNotifications();

        }
    );


    // Mark all notifications as read

    markAllButton.addEventListener(
        "click",
        function () {

            const updatedIds =
                notifications.map(function (notification) {
                    return notification.id;
                });


            if (saveReadStatus(updatedIds)) {

                renderNotifications();

                showNotificationFeedback(
                    "All notifications have been marked as read.",
                    "success"
                );

                statusFilter.focus();

            }

        }
    );


    // Reset notification filters

    resetFilters.addEventListener(
        "click",
        function () {

            categoryFilter.value = "all";

            statusFilter.value = "all";

            feedback.hidden = true;

            renderNotifications();

            categoryFilter.focus();

        }
    );


    // Display notifications when the page loads

    renderNotifications();

}

// =========================================
// 11. Academic and student support
// =========================================

document.addEventListener(
    "DOMContentLoaded",
    function () {

        const supportForm =
            document.getElementById("supportRequestForm");

        if (!supportForm) {
            return;
        }

        const currentUser = getCurrentUser();

        if (!currentUser ||
            !["student", "lecturer"].includes(currentUser.role)) {

            return;

        }

        initialiseSupport(currentUser);

    }
);


function initialiseSupport(currentUser) {

    // Reuse existing role-specific navigation

    configureNotificationNavigation(currentUser);


    // Highlight the correct navigation item

    document.querySelectorAll(
        "#notificationNavigation a"
    ).forEach(function (link) {

        link.classList.remove("active");

        link.removeAttribute("aria-current");

        if (link.getAttribute("href") === "support.html") {

            link.classList.add("active");

            link.setAttribute("aria-current", "page");

        }

    });


    // Display the appropriate support page title

    const isStudent = currentUser.role === "student";

    document.getElementById(
        "supportPageTitle"
    ).textContent = isStudent
        ? "Student support"
        : "Academic support";


    // Display role-specific frequently asked questions

    document.querySelectorAll(
        "[data-support-role]"
    ).forEach(function (item) {

        item.hidden =
            item.dataset.supportRole !== currentUser.role;

    });


    // Retrieve form elements

    const supportForm =
        document.getElementById("supportRequestForm");

    const categoryInput =
        document.getElementById("supportCategory");

    const emailInput =
        document.getElementById("supportEmail");

    const subjectInput =
        document.getElementById("supportSubject");

    const descriptionInput =
        document.getElementById("supportDescription");

    const feedback =
        document.getElementById("supportFeedback");

    const requestList =
        document.getElementById("supportRequestList");

    const emptyState =
        document.getElementById("supportEmptyState");


    // Display the current user's university email

    emailInput.value = currentUser.email;

    emailInput.defaultValue = currentUser.email;


    // Support department names

    const departmentNames = {

        academic: "Academic administration",

        examination: "Examination office",

        technical: "IT and technical support",

        library: "Library and learning resources"

    };


    // Separate support records for each user

    const storageKey =
        "nordwestSupport_" + currentUser.id;


    let supportRequests = [];


    // Retrieve previously submitted requests

    try {

        const savedRequests = JSON.parse(
            localStorage.getItem(storageKey) || "[]"
        );

        if (Array.isArray(savedRequests)) {

            supportRequests = savedRequests;

        }

    } catch (error) {

        supportRequests = [];

    }


    // Display feedback messages

    function showSupportFeedback(message, type) {

        feedback.textContent = message;

        feedback.className =
            "feedback-message " + type;

        feedback.hidden = false;

    }


    // Select a department from the service cards

    document.querySelectorAll(
        "[data-support-category]"
    ).forEach(function (button) {

        button.addEventListener(
            "click",
            function () {

                categoryInput.value =
                    button.dataset.supportCategory;

                feedback.hidden = true;

                document.getElementById(
                    "supportRequestSection"
                ).scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

                subjectInput.focus({
                    preventScroll: true
                });

            }
        );

    });


    // Display submitted support requests

    function renderSupportRequests() {

        requestList.replaceChildren();

        emptyState.hidden =
            supportRequests.length > 0;


        supportRequests.forEach(function (request) {

            const article =
                document.createElement("article");

            article.className = "support-request";


            const header =
                document.createElement("div");

            header.className = "support-request-header";


            const reference =
                document.createElement("span");

            reference.className = "support-reference";

            reference.textContent = request.reference;


            const status =
                document.createElement("span");

            status.className = "status-label submitted";

            status.textContent = "Submitted (demo)";


            header.append(reference, status);


            const title =
                document.createElement("h3");

            title.textContent = request.subject;


            const description =
                document.createElement("p");

            description.textContent =
                request.description;


            const metadata =
                document.createElement("div");

            metadata.className = "support-request-meta";


            const department =
                document.createElement("span");

            department.textContent =
                "Department: " +
                departmentNames[request.category];


            const date =
                document.createElement("span");

            date.textContent =
                "Submitted: " + request.date;


            metadata.append(department, date);


            article.append(
                header,
                title,
                description,
                metadata
            );

            requestList.appendChild(article);

        });

    }


    // Submit a new support request

    supportForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            const category = categoryInput.value;

            const subject =
                subjectInput.value.trim();

            const description =
                descriptionInput.value.trim();


            // Validate the selected department

            if (!Object.hasOwn(
                    departmentNames,
                    category
                )) {

                showSupportFeedback(
                    "Please select a support department.",
                    "error"
                );

                return;

            }


            // Validate the subject

            if (subject.length < 5 ||
                subject.length > 100) {

                showSupportFeedback(
                    "Please enter a subject between " +
                    "5 and 100 characters.",
                    "error"
                );

                return;

            }


            // Validate the description

            if (description.length < 10 ||
                description.length > 1000) {

                showSupportFeedback(
                    "Please enter a description between " +
                    "10 and 1,000 characters.",
                    "error"
                );

                return;

            }


            // Generate a demonstration reference number

            const reference =
                "NBS-SUP-" +
                currentUser.id +
                "-" +
                String(
                    supportRequests.length + 1
                ).padStart(3, "0");


            const submissionDate =
                new Date().toLocaleString(
                    "en-GB",
                    {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                        timeZone: "Europe/Berlin"
                    }
                );


            const newRequest = {

                reference: reference,

                category: category,

                subject: subject,

                description: description,

                date: submissionDate

            };


            const updatedRequests = [

                newRequest,

                ...supportRequests

            ];


            // Save the request locally

            try {

                localStorage.setItem(
                    storageKey,
                    JSON.stringify(updatedRequests)
                );

                supportRequests = updatedRequests;

            } catch (error) {

                showSupportFeedback(
                    "Your request could not be saved. " +
                    "Please check your browser storage settings.",
                    "error"
                );

                return;

            }


            // Reset the form and update request history

            supportForm.reset();

            renderSupportRequests();


            showSupportFeedback(
                "Your demonstration support request has " +
                "been saved successfully. Reference: " +
                reference,
                "success"
            );

        }
    );


    // Clear previous feedback when editing

    supportForm.addEventListener(
        "input",
        function () {

            feedback.hidden = true;

        }
    );


    // Clear feedback when resetting the form

    supportForm.addEventListener(
        "reset",
        function () {

            feedback.hidden = true;

        }
    );


    // Display saved requests when the page loads

    renderSupportRequests();

}


// =========================================
// 12. Shared course records and student courses
// =========================================


// Fictional course records

const defaultCourses = [

    {
        id: "BUS101",

        name: "Business Management",

        description:
            "An introduction to management principles, " +
            "organisational structures and business operations.",

        lecturerId: "NBS-L001",

        lecturer: "Prof. Anna Müller",

        semester: 1,

        credits: 5,

        enrolledStudents: ["NBS-2026-001"],

        coursework: [
            {
                id: "BUS101-CW01",
                title: "Management principles quiz",
                completed: true
            },
            {
                id: "BUS101-CW02",
                title: "Management Case Study",
                completed: false
            }
        ]
    },

    {
        id: "DIG102",

        name: "Digital Transformation",

        description:
            "Explore digital business models, emerging " +
            "technologies and organisational transformation.",

        lecturerId: "NBS-L001",

        lecturer: "Prof. Anna Müller",

        semester: 1,

        credits: 5,

        enrolledStudents: ["NBS-2026-001"],

        coursework: [
            {
                id: "DIG102-CW01",
                title: "Digital strategy activity",
                completed: true
            },
            {
                id: "DIG102-CW02",
                title: "Digital transformation quiz",
                completed: true
            }
        ]
    },

    {
        id: "FIN103",

        name: "Financial Management",

        description:
            "Develop an understanding of financial planning, " +
            "budgeting and business investment decisions.",

        lecturerId: "NBS-L001",

        lecturer: "Prof. Anna Müller",

        semester: 1,

        credits: 5,

        enrolledStudents: [],

        coursework: [
            {
                id: "FIN103-CW01",
                title: "Financial planning activity",
                completed: false
            },
            {
                id: "FIN103-CW02",
                title: "Budgeting assessment",
                completed: false
            }
        ]
    }

];


// Retrieve shared course information

function getCourses() {

    try {

        const storedCourses = JSON.parse(
            localStorage.getItem("nordwestCourses") || "null"
        );

        if (Array.isArray(storedCourses)) {

            return storedCourses;

        }

    } catch (error) {

        console.warn("Unable to retrieve saved courses.");

    }

    return JSON.parse(JSON.stringify(defaultCourses));

}


// Retrieve courses assigned to a student

function getStudentCourses(studentId) {

    return getCourses().filter(function (course) {

        return course.enrolledStudents.includes(studentId);

    });

}


// Calculate coursework progress

function getCourseProgress(course) {

    const total = course.coursework.length;

    const completed = course.coursework.filter(
        function (item) {

            return item.completed === true;

        }
    ).length;


    return {

        total: total,

        completed: completed,

        percentage: total > 0
            ? Math.round((completed / total) * 100)
            : 0,

        isComplete: total > 0 && completed === total

    };

}


// Initialise the student courses page

document.addEventListener(
    "DOMContentLoaded",
    function () {

        if (!document.getElementById("courseList")) {

            return;

        }

        const currentUser = getCurrentUser();

        if (!currentUser ||
            currentUser.role !== "student") {

            return;

        }

        initialiseStudentCourses(currentUser);

    }
);


function initialiseStudentCourses(currentUser) {

    const courses = getCourses();

    const enrolledCourses =
        getStudentCourses(currentUser.id);


    const courseList =
        document.getElementById("courseList");

    const searchInput =
        document.getElementById("courseSearch");

    const courseFilter =
        document.getElementById("courseFilter");

    const emptyState =
        document.getElementById("courseEmptyState");


    // Display course statistics

    const completedCourses = enrolledCourses.filter(
        function (course) {

            return getCourseProgress(course).isComplete;

        }
    ).length;


    document.getElementById(
        "enrolledCourseCount"
    ).textContent = enrolledCourses.length;

    document.getElementById(
        "completedCourseCount"
    ).textContent = completedCourses;

    document.getElementById(
        "outstandingCourseCount"
    ).textContent =
        enrolledCourses.length - completedCourses;


    // Create a course card

    function createCourseCard(course) {

        const isEnrolled =
            course.enrolledStudents.includes(currentUser.id);

        const progress = getCourseProgress(course);


        const article =
            document.createElement("article");

        article.className = isEnrolled
            ? "course-card"
            : "course-card restricted-course";


        // Course heading

        const header =
            document.createElement("div");

        header.className = "course-card-header";


        const code =
            document.createElement("span");

        code.className = "course-code";

        code.textContent = course.id;


        const title =
            document.createElement("h3");

        title.textContent = course.name;


        const lecturer =
            document.createElement("p");

        lecturer.textContent = course.lecturer;


        header.append(code, title, lecturer);


        // Course information

        const body =
            document.createElement("div");

        body.className = "course-card-body";


        const description =
            document.createElement("p");

        description.className = "course-description";

        description.textContent = course.description;


        const details =
            document.createElement("dl");

        details.className = "details-list";


        const courseDetails = [

            ["Semester", course.semester],

            ["Credits", course.credits + " ECTS"],

            [
                "Enrolment status",
                isEnrolled ? "Enrolled" : "Not enrolled"
            ]

        ];


        courseDetails.forEach(function (item) {

            const row =
                document.createElement("div");

            row.className = "detail-row";


            const label =
                document.createElement("dt");

            label.textContent = item[0];


            const value =
                document.createElement("dd");

            value.textContent = item[1];


            row.append(label, value);

            details.appendChild(row);

        });


        body.append(description, details);


        // Display restricted course information

        if (!isEnrolled) {

            const notice =
                document.createElement("p");

            notice.className = "course-access-notice";

            notice.textContent =
                "You are not enrolled in this course. " +
                "Learning resources are unavailable. " +
                "Contact academic administration for assistance.";


            const supportLink =
                document.createElement("a");

            supportLink.className = "text-link";

            supportLink.href = "../meetMyStudent/support.html";

            supportLink.textContent = "Contact support →";


            body.append(notice, supportLink);

            article.append(header, body);

            return article;

        }


        // Coursework completion status

        const status =
            document.createElement("span");

        status.className = progress.isComplete
            ? "status-label completed"
            : "status-label pending";

        status.textContent = progress.isComplete
            ? "Coursework completed"
            : "Coursework outstanding";


        const statusContainer =
            document.createElement("p");

        statusContainer.appendChild(status);


        // Coursework progress bar

        const progressHeading =
            document.createElement("div");

        progressHeading.className =
            "course-progress-heading";


        const progressLabel =
            document.createElement("span");

        progressLabel.textContent =
            "Coursework progress";


        const percentage =
            document.createElement("span");

        percentage.textContent =
            progress.percentage + "%";


        progressHeading.append(
            progressLabel,
            percentage
        );


        const progressBar =
            document.createElement("progress");

        progressBar.className = "course-progress";

        progressBar.max = 100;

        progressBar.value = progress.percentage;

        progressBar.setAttribute(
            "aria-label",
            course.name + " coursework progress"
        );


        const progressNote =
            document.createElement("p");

        progressNote.className = "course-progress-note";

        progressNote.textContent =
            progress.completed +
            " of " +
            progress.total +
            " coursework requirements completed.";


        // Course-specific navigation

        const actions =
            document.createElement("div");

        actions.className = "course-actions";


        const courseLinks = [

            [
                "Learning materials",
                "materials.html",
                "service-button"
            ],

            [
                "Assignments",
                "assignments.html",
                "outline-button"
            ],

            [
                "Online classes",
                "online-classes.html",
                "outline-button"
            ]

        ];


        courseLinks.forEach(function (item) {

            const link =
                document.createElement("a");

            link.textContent = item[0];

            link.href =
                item[1] +
                "?course=" +
                encodeURIComponent(course.id);

            link.className = item[2];

            actions.appendChild(link);

        });


        body.append(
            statusContainer,
            progressHeading,
            progressBar,
            progressNote,
            actions
        );


        article.append(header, body);

        return article;

    }


    // Search and filter courses

    function renderCourses() {

        const searchTerm =
            searchInput.value.trim().toLowerCase();

        const selectedFilter =
            courseFilter.value;


        const filteredCourses = courses.filter(
            function (course) {

                const isEnrolled =
                    course.enrolledStudents.includes(
                        currentUser.id
                    );

                const progress =
                    getCourseProgress(course);


                const matchesSearch =
                    course.name.toLowerCase().includes(searchTerm) ||
                    course.id.toLowerCase().includes(searchTerm);


                let matchesFilter = false;


                if (selectedFilter === "catalogue") {

                    matchesFilter = true;

                } else if (selectedFilter === "all") {

                    matchesFilter = isEnrolled;

                } else if (selectedFilter === "completed") {

                    matchesFilter =
                        isEnrolled && progress.isComplete;

                } else if (selectedFilter === "outstanding") {

                    matchesFilter =
                        isEnrolled && !progress.isComplete;

                }


                return matchesSearch && matchesFilter;

            }
        );


        courseList.replaceChildren();


        filteredCourses.forEach(function (course) {

            courseList.appendChild(
                createCourseCard(course)
            );

        });


        emptyState.hidden =
            filteredCourses.length !== 0;


        document.getElementById(
            "courseResultCount"
        ).textContent =
            "Showing " +
            filteredCourses.length +
            " course(s).";

    }


    // Search functionality

    searchInput.addEventListener(
        "input",
        renderCourses
    );


    // Course status filtering

    courseFilter.addEventListener(
        "change",
        renderCourses
    );


    // Reset search and filters

    document.getElementById(
        "clearCourseFilters"
    ).addEventListener(
        "click",
        function () {

            searchInput.value = "";

            courseFilter.value = "all";

            renderCourses();

            searchInput.focus();

        }
    );


    // Display courses on page load

    renderCourses();

}

// =========================================
// 13. Learning materials
// =========================================


// Fictional learning resources

const defaultLearningMaterials = [

    {
        id: "MAT001",
        courseId: "BUS101",
        title: "Introduction to Management",
        type: "PDF",
        description:
            "An introduction to the four fundamental " +
            "functions of management.",
        lecturerId: "NBS-L001",
        lecturer: "Prof. Anna Müller",
        date: "09 Dec 2026",
        filename: "introduction-to-management.txt",
        content:
            "Introduction to Management\n\n" +
            "Management involves planning, organising, " +
            "leading and controlling organisational resources.\n\n" +
            "1. Planning: Establishing objectives and determining " +
            "how to achieve them.\n\n" +
            "2. Organising: Allocating resources and responsibilities.\n\n" +
            "3. Leading: Guiding and motivating employees.\n\n" +
            "4. Controlling: Monitoring performance and taking " +
            "corrective action."
    },

    {
        id: "MAT002",
        courseId: "BUS101",
        title: "Organisational Structures",
        type: "PowerPoint",
        description:
            "Lecture presentation covering functional, " +
            "divisional and matrix organisational structures.",
        lecturerId: "NBS-L001",
        lecturer: "Prof. Anna Müller",
        date: "09 Dec 2026",
        filename: "organisational-structures.txt",
        content:
            "Organisational Structures\n\n" +
            "Functional structure: Employees are grouped " +
            "according to their specialised functions.\n\n" +
            "Divisional structure: Teams are organised around " +
            "products, regions or markets.\n\n" +
            "Matrix structure: Employees may report to both " +
            "functional and project managers."
    },

    {
        id: "MAT003",
        courseId: "BUS101",
        title: "Management Case Study Guidelines",
        type: "Word",
        description:
            "Instructions and academic guidance for the " +
            "Management Case Study assignment.",
        lecturerId: "NBS-L001",
        lecturer: "Prof. Anna Müller",
        date: "10 Dec 2026",
        filename: "management-case-study-guidelines.txt",
        content:
            "Management Case Study Guidelines\n\n" +
            "Explain the four management functions using " +
            "a business example.\n\n" +
            "Include an introduction, discussion and conclusion.\n\n" +
            "Support your discussion with appropriate " +
            "academic references.\n\n" +
            "Submission deadline: 15 January 2027."
    },

    {
        id: "MAT004",
        courseId: "DIG102",
        title: "Fundamentals of Digital Transformation",
        type: "PDF",
        description:
            "An overview of digital technologies and " +
            "organisational transformation.",
        lecturerId: "NBS-L001",
        lecturer: "Prof. Anna Müller",
        date: "09 Dec 2026",
        filename: "digital-transformation.txt",
        content:
            "Fundamentals of Digital Transformation\n\n" +
            "Digital transformation involves using digital " +
            "technologies to improve business processes, " +
            "customer experiences and organisational performance.\n\n" +
            "Successful transformation requires technology, " +
            "leadership, employee development and strategic planning."
    },

    {
        id: "MAT005",
        courseId: "DIG102",
        title: "Digital Business Models",
        type: "Text",
        description:
            "Reading material exploring digital platforms, " +
            "subscription models and electronic commerce.",
        lecturerId: "NBS-L001",
        lecturer: "Prof. Anna Müller",
        date: "10 Dec 2026",
        filename: "digital-business-models.txt",
        content:
            "Digital Business Models\n\n" +
            "Subscription model: Customers pay recurring fees " +
            "for continued access to a service.\n\n" +
            "Platform model: A digital platform connects " +
            "different groups of users.\n\n" +
            "Electronic commerce: Products and services " +
            "are purchased through digital channels."
    },

    {
        id: "MAT006",
        courseId: "FIN103",
        title: "Introduction to Financial Planning",
        type: "PDF",
        description:
            "Foundational concepts in budgeting " +
            "and financial decision-making.",
        lecturerId: "NBS-L001",
        lecturer: "Prof. Anna Müller",
        date: "10 Dec 2026",
        filename: "financial-planning.txt",
        content:
            "Introduction to Financial Planning\n\n" +
            "Financial planning involves identifying financial " +
            "objectives, preparing budgets and allocating resources."
    }

];


// Retrieve shared learning material records

function getLearningMaterials() {

    try {

        const savedMaterials = JSON.parse(
            localStorage.getItem("nordwestMaterials") || "null"
        );

        if (Array.isArray(savedMaterials)) {

            return savedMaterials;

        }

    } catch (error) {

        console.warn("Unable to retrieve learning materials.");

    }

    return JSON.parse(
        JSON.stringify(defaultLearningMaterials)
    );

}


// Save shared learning material records

function saveLearningMaterials(materials) {

    localStorage.setItem(
        "nordwestMaterials",
        JSON.stringify(materials)
    );

}


// Initialise the page

document.addEventListener(
    "DOMContentLoaded",
    function () {

        if (!document.getElementById("materialList")) {

            return;

        }

        const currentUser = getCurrentUser();

        if (!currentUser ||
            !["student", "lecturer"].includes(currentUser.role)) {

            return;

        }

        initialiseLearningMaterials(currentUser);

    }
);


function initialiseLearningMaterials(currentUser) {

    const isLecturer =
        currentUser.role === "lecturer";


    // Configure shared role-specific navigation

    configureNotificationNavigation(currentUser);


    // Correct meetMyStudent links for this folder

    document.querySelectorAll(
        "#notificationNavigation a"
    ).forEach(function (link) {

        const href = link.getAttribute("href");

        if ([
            "student-profile.html",
            "notifications.html",
            "support.html"
        ].includes(href)) {

            link.href = "../meetMyStudent/" + href;

        }

        link.classList.remove("active");

        link.removeAttribute("aria-current");

        if (link.textContent.trim() === "Learning materials") {

            link.classList.add("active");

            link.setAttribute("aria-current", "page");

        }

    });


    // Retrieve courses according to the current role

    const accessibleCourses = getCourses().filter(
        function (course) {

            if (isLecturer) {

                return course.lecturerId === currentUser.id;

            }

            return course.enrolledStudents.includes(
                currentUser.id
            );

        }
    );


    const accessibleCourseIds = accessibleCourses.map(
        function (course) {

            return course.id;

        }
    );


    let materials = getLearningMaterials();


    const materialList =
        document.getElementById("materialList");

    const searchInput =
        document.getElementById("materialSearch");

    const courseFilter =
        document.getElementById("materialCourseFilter");

    const typeFilter =
        document.getElementById("materialTypeFilter");

    const emptyState =
        document.getElementById("materialEmptyState");

    const uploadForm =
        document.getElementById("materialUploadForm");

    const uploadCourse =
        document.getElementById("uploadCourse");

    const uploadFeedback =
        document.getElementById("materialUploadFeedback");

    const actionFeedback =
        document.getElementById("materialActionFeedback");

    const preview =
        document.getElementById("materialPreview");


    // Configure role-specific content

    document.getElementById(
        "materialUploadSection"
    ).hidden = !isLecturer;


    document.getElementById(
        "materialsPageDescription"
    ).textContent = isLecturer

        ? "Upload and manage resources for your assigned courses."

        : "Access learning resources for your enrolled courses.";


    // Populate course selection fields

    courseFilter.add(
        new Option("All accessible courses", "all")
    );

    uploadCourse.add(
        new Option("Select a course", "")
    );


    accessibleCourses.forEach(function (course) {

        const label = course.id + " – " + course.name;

        courseFilter.add(
            new Option(label, course.id)
        );

        uploadCourse.add(
            new Option(label, course.id)
        );

    });


    // Apply course selection from My Courses page

    const requestedCourse = new URLSearchParams(
        window.location.search
    ).get("course");


    let restrictedCourseRequested = false;


    if (requestedCourse) {

        if (accessibleCourseIds.includes(requestedCourse)) {

            courseFilter.value = requestedCourse;

        } else {

            restrictedCourseRequested = true;

            actionFeedback.textContent =
                "You do not have access to the requested course.";

            actionFeedback.className =
                "feedback-message error";

            actionFeedback.hidden = false;

        }

    }


    // Feedback helper

    function showMaterialFeedback(element, message, type) {

        element.textContent = message;

        element.className =
            "feedback-message " + type;

        element.hidden = false;

    }


    // Check resource permissions

    function canAccessMaterial(material) {

        return accessibleCourseIds.includes(
            material.courseId
        );

    }


    // Update statistics

    function updateMaterialStatistics() {

        const availableMaterials = materials.filter(
            canAccessMaterial
        );

        const resourceTypes = new Set(
            availableMaterials.map(function (material) {

                return material.type;

            })
        );


        document.getElementById(
            "totalMaterials"
        ).textContent = availableMaterials.length;


        document.getElementById(
            "materialCourseCount"
        ).textContent = accessibleCourses.length;


        document.getElementById(
            "materialTypeCount"
        ).textContent = resourceTypes.size;

    }


    // Preview a learning resource

    function previewMaterial(material) {

        if (!canAccessMaterial(material)) {

            return;

        }


        document.getElementById(
            "previewMaterialTitle"
        ).textContent = material.title;


        document.getElementById(
            "previewMaterialMetadata"
        ).textContent =
            material.courseId + " · " +
            material.type + " · " +
            material.lecturer;


        const previewContent =
            document.getElementById(
                "previewMaterialContent"
            );


        previewContent.replaceChildren();


        if (material.content) {

            previewContent.textContent =
                material.content;

        } else if (
            material.dataUrl &&
            material.type === "PDF" &&
            material.dataUrl.startsWith(
                "data:application/pdf"
            )
        ) {

            const frame =
                document.createElement("iframe");

            frame.src = material.dataUrl;

            frame.title = material.title;

            previewContent.appendChild(frame);

        } else if (
            material.dataUrl &&
            material.type === "Video" &&
            material.dataUrl.startsWith("data:video/")
        ) {

            const video =
                document.createElement("video");

            video.src = material.dataUrl;

            video.controls = true;

            previewContent.appendChild(video);

        } else {

            previewContent.textContent =
                material.description +
                "\n\nFile: " + material.filename +
                "\n\nDownload the file to view its full contents.";

        }


        preview.hidden = false;


        preview.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }


    // Download a learning resource

    function downloadMaterial(material) {

        if (!canAccessMaterial(material)) {

            return;

        }


        const link =
            document.createElement("a");


        let temporaryUrl = null;


        if (material.dataUrl) {

            link.href = material.dataUrl;

        } else {

            const file = new Blob(
                [material.content || material.description],
                { type: "text/plain;charset=utf-8" }
            );

            temporaryUrl = URL.createObjectURL(file);

            link.href = temporaryUrl;

        }


        link.download = material.filename;

        document.body.appendChild(link);

        link.click();

        link.remove();


        if (temporaryUrl) {

            setTimeout(function () {

                URL.revokeObjectURL(temporaryUrl);

            }, 1000);

        }

    }


    // Remove learning material

    function removeMaterial(material) {

        if (!isLecturer ||
            !canAccessMaterial(material) ||
            material.lecturerId !== currentUser.id) {

            return;

        }


        const confirmed = window.confirm(
            'Remove "' + material.title + '"?'
        );


        if (!confirmed) {

            return;

        }


        const updatedMaterials = materials.filter(
            function (item) {

                return item.id !== material.id;

            }
        );


        try {

            saveLearningMaterials(updatedMaterials);

            materials = updatedMaterials;

        } catch (error) {

            showMaterialFeedback(
                actionFeedback,
                "The material could not be removed.",
                "error"
            );

            return;

        }


        preview.hidden = true;

        renderMaterials();


        showMaterialFeedback(
            actionFeedback,
            "Learning material removed successfully.",
            "success"
        );

    }


    // Create learning material card

    function createMaterialCard(material) {

        const article =
            document.createElement("article");

        article.className = "material-record";


        const fileIcon =
            document.createElement("div");

        fileIcon.className =
            "material-file-icon " +
            material.type.toLowerCase();

        fileIcon.textContent =
            material.type === "PowerPoint"
                ? "PPT"
                : material.type;

        fileIcon.setAttribute("aria-hidden", "true");


        const body =
            document.createElement("div");

        body.className = "material-record-body";


        const courseLabel =
            document.createElement("span");

        courseLabel.className = "material-course-label";

        courseLabel.textContent = material.courseId;


        const title =
            document.createElement("h3");

        title.textContent = material.title;


        const description =
            document.createElement("p");

        description.textContent = material.description;


        const metadata =
            document.createElement("div");

        metadata.className = "material-metadata";


        const metadataItems = [

            "Type: " + material.type,

            "Added: " + material.date,

            material.lecturer,

            material.dataUrl
                ? "Uploaded file"
                : "Sample content (.txt download)"

        ];


        metadataItems.forEach(function (value) {

            const item =
                document.createElement("span");

            item.textContent = value;

            metadata.appendChild(item);

        });


        const actions =
            document.createElement("div");

        actions.className = "material-actions";


        const previewButton =
            document.createElement("button");

        previewButton.type = "button";

        previewButton.className = "service-button";

        previewButton.textContent = "Preview material";

        previewButton.addEventListener(
            "click",
            function () {

                previewMaterial(material);

            }
        );


        const downloadButton =
            document.createElement("button");

        downloadButton.type = "button";

        downloadButton.className = "outline-button";

        downloadButton.textContent = "Download";

        downloadButton.addEventListener(
            "click",
            function () {

                downloadMaterial(material);

            }
        );


        actions.append(
            previewButton,
            downloadButton
        );


        // Lecturer-only removal controls

        if (isLecturer &&
            material.lecturerId === currentUser.id) {

            const removeButton =
                document.createElement("button");

            removeButton.type = "button";

            removeButton.className =
                "material-remove-button";

            removeButton.textContent = "Remove";

            removeButton.addEventListener(
                "click",
                function () {

                    removeMaterial(material);

                }
            );

            actions.appendChild(removeButton);

        }


        body.append(
            courseLabel,
            title,
            description,
            metadata,
            actions
        );


        article.append(fileIcon, body);

        return article;

    }


    // Search and filter learning materials

    function renderMaterials() {

        updateMaterialStatistics();


        const searchTerm =
            searchInput.value.trim().toLowerCase();


        const filteredMaterials = materials.filter(
            function (material) {

                if (restrictedCourseRequested ||
                    !canAccessMaterial(material)) {

                    return false;

                }


                const course = accessibleCourses.find(
                    function (item) {

                        return item.id === material.courseId;

                    }
                );


                const searchableText = [

                    material.title,

                    material.description,

                    material.courseId,

                    course ? course.name : ""

                ].join(" ").toLowerCase();


                const matchesSearch =
                    searchableText.includes(searchTerm);


                const matchesCourse =
                    courseFilter.value === "all" ||
                    courseFilter.value === material.courseId;


                const matchesType =
                    typeFilter.value === "all" ||
                    typeFilter.value === material.type;


                return matchesSearch &&
                    matchesCourse &&
                    matchesType;

            }
        );


        materialList.replaceChildren();


        filteredMaterials.forEach(function (material) {

            materialList.appendChild(
                createMaterialCard(material)
            );

        });


        emptyState.hidden =
            filteredMaterials.length !== 0;


        document.getElementById(
            "materialResultCount"
        ).textContent =
            "Showing " +
            filteredMaterials.length +
            " learning material(s).";

    }


    // Search and filter events

    searchInput.addEventListener(
        "input",
        renderMaterials
    );


    courseFilter.addEventListener(
        "change",
        function () {

            restrictedCourseRequested = false;

            actionFeedback.hidden = true;

            preview.hidden = true;

            renderMaterials();

        }
    );


    typeFilter.addEventListener(
        "change",
        renderMaterials
    );


    document.getElementById(
        "resetMaterialFilters"
    ).addEventListener(
        "click",
        function () {

            searchInput.value = "";

            courseFilter.value = "all";

            typeFilter.value = "all";

            restrictedCourseRequested = false;

            actionFeedback.hidden = true;

            renderMaterials();

        }
    );


    document.getElementById(
        "closeMaterialPreview"
    ).addEventListener(
        "click",
        function () {

            preview.hidden = true;

            document.getElementById(
                "previewMaterialContent"
            ).replaceChildren();

        }
    );


    // Lecturer file upload

    uploadForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            if (!isLecturer) {

                return;

            }


            const courseId = uploadCourse.value;

            const type = document.getElementById(
                "uploadMaterialType"
            ).value;

            const title = document.getElementById(
                "uploadMaterialTitle"
            ).value.trim();

            const description = document.getElementById(
                "uploadMaterialDescription"
            ).value.trim();

            const file = document.getElementById(
                "uploadMaterialFile"
            ).files[0];

            const uploadButton = document.getElementById(
                "uploadMaterialButton"
            );


            // Validate course permissions

            if (!accessibleCourseIds.includes(courseId)) {

                showMaterialFeedback(
                    uploadFeedback,
                    "You cannot upload to this course.",
                    "error"
                );

                return;

            }


            if (!title || !description || !file) {

                showMaterialFeedback(
                    uploadFeedback,
                    "Please complete all required fields.",
                    "error"
                );

                return;

            }


            // Validate file extension

            const allowedExtensions = {

                PDF: ["pdf"],

                Word: ["doc", "docx"],

                PowerPoint: ["ppt", "pptx"],

                Video: ["mp4", "webm"],

                Text: ["txt"]

            };


            const extension =
                file.name.split(".").pop().toLowerCase();


            if (!allowedExtensions[type] ||
                !allowedExtensions[type].includes(extension)) {

                showMaterialFeedback(
                    uploadFeedback,
                    "The selected file does not match " +
                    "the chosen material type.",
                    "error"
                );

                return;

            }


            // Limit local storage usage

            if (file.size > 2 * 1024 * 1024) {

                showMaterialFeedback(
                    uploadFeedback,
                    "The file exceeds the 2 MB size limit.",
                    "error"
                );

                return;

            }


            if (file.size === 0) {

                showMaterialFeedback(
                    uploadFeedback,
                    "Please select a file that contains content.",
                    "error"
                );

                return;

            }


            uploadButton.disabled = true;

            uploadButton.textContent = "Uploading...";


            const reader = new FileReader();


            reader.onload = function () {

                const newMaterial = {

                    id: "MAT-" + Date.now(),

                    courseId: courseId,

                    title: title,

                    type: type,

                    description: description,

                    lecturerId: currentUser.id,

                    lecturer: "Prof. " + currentUser.name,

                    date: new Date().toLocaleDateString(
                        "en-GB",
                        {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                            timeZone: "Europe/Berlin"
                        }
                    ),

                    filename: file.name,

                    dataUrl: reader.result

                };


                const updatedMaterials = [

                    newMaterial,

                    ...materials

                ];


                try {

                    saveLearningMaterials(updatedMaterials);

                    materials = updatedMaterials;

                    uploadForm.reset();

                    restrictedCourseRequested = false;

                    searchInput.value = "";

                    courseFilter.value = "all";

                    typeFilter.value = "all";

                    renderMaterials();


                    showMaterialFeedback(
                        uploadFeedback,
                        "Learning material uploaded successfully.",
                        "success"
                    );

                } catch (error) {

                    showMaterialFeedback(
                        uploadFeedback,
                        "Unable to save the file. Browser storage " +
                        "may be full. Try a smaller file.",
                        "error"
                    );

                }


                uploadButton.disabled = false;

                uploadButton.textContent =
                    "Upload material";

            };


            reader.onerror = function () {

                uploadButton.disabled = false;

                uploadButton.textContent =
                    "Upload material";


                showMaterialFeedback(
                    uploadFeedback,
                    "The selected file could not be read.",
                    "error"
                );

            };


            reader.readAsDataURL(file);

        }
    );


    uploadForm.addEventListener(
        "input",
        function () {

            uploadFeedback.hidden = true;

        }
    );


    uploadForm.addEventListener(
        "reset",
        function () {

            uploadFeedback.hidden = true;

        }
    );


    // Initial page display

    renderMaterials();

}


// =========================================
// 14. Assignments and academic submissions
// =========================================


// Fictional assignment records

const defaultAssignments = [

    {
        id: "ASG001",

        courseId: "BUS101",

        courseworkId: "BUS101-CW02",

        title: "Management Case Study",

        lecturerId: "NBS-L001",

        lecturer: "Prof. Anna Müller",

        description:
            "Apply the four fundamental management " +
            "functions to a real or fictional business.",

        instructions:
            "Select a real or fictional business organisation.\n\n" +
            "1. Introduce the selected organisation.\n\n" +
            "2. Explain planning, organising, leading " +
            "and controlling.\n\n" +
            "3. Discuss how each management function " +
            "can contribute to organisational success.\n\n" +
            "4. Provide a conclusion supported by " +
            "appropriate academic references.\n\n" +
            "Recommended length: 800–1,000 words.",

        deadline: "2027-01-15T23:59:00+01:00",

        maxMarks: 100
    },

    {
        id: "ASG002",

        courseId: "DIG102",

        courseworkId: "DIG102-CW01",

        title: "Digital Strategy Activity",

        lecturerId: "NBS-L001",

        lecturer: "Prof. Anna Müller",

        description:
            "Evaluate the role of digital technologies " +
            "in organisational transformation.",

        instructions:
            "Identify an organisation that has adopted " +
            "digital technologies.\n\n" +
            "Discuss the benefits, challenges and " +
            "organisational changes associated with " +
            "its digital transformation.",

        deadline: "2026-12-10T23:59:00+01:00",

        maxMarks: 100
    },

    {
        id: "ASG003",

        courseId: "FIN103",

        courseworkId: "FIN103-CW01",

        title: "Financial Planning Activity",

        lecturerId: "NBS-L001",

        lecturer: "Prof. Anna Müller",

        description:
            "Prepare a basic financial plan for " +
            "a fictional business.",

        instructions:
            "Identify expected income, expenses " +
            "and financial objectives.\n\n" +
            "Prepare a simple business budget.",

        deadline: "2027-01-20T23:59:00+01:00",

        maxMarks: 100
    }

];


// Existing demonstration submission

const defaultSubmissions = [

    {
        id: "SUB-DEMO-001",

        assignmentId: "ASG002",

        courseId: "DIG102",

        studentId: "NBS-2026-001",

        studentName: "Sophie Becker",

        filename: "Digital_Strategy_Activity.txt",

        content:
            "Digital Strategy Activity\n\n" +
            "Digital transformation can improve " +
            "organisational efficiency through automation, " +
            "digital communication and data-driven decisions.\n\n" +
            "Organisations must also consider employee training, " +
            "information security and change management.",

        comment: "Completed digital strategy activity.",

        submittedAt: "2026-12-08T10:30:00+01:00",

        status: "reviewed",

        marks: 85,

        feedback:
            "Good understanding of digital transformation " +
            "and its organisational implications."
    }

];


// Retrieve shared assignment records

function getAssignments() {

    try {

        const saved = JSON.parse(
            localStorage.getItem("nordwestAssignments") ||
            "null"
        );

        if (Array.isArray(saved)) {

            return saved;

        }

    } catch (error) {

        console.warn("Unable to retrieve assignments.");

    }

    return JSON.parse(
        JSON.stringify(defaultAssignments)
    );

}


// Save assignment records

function saveAssignments(assignments) {

    localStorage.setItem(
        "nordwestAssignments",
        JSON.stringify(assignments)
    );

}


// Retrieve shared submission records

function getSubmissions() {

    try {

        const saved = JSON.parse(
            localStorage.getItem("nordwestSubmissions") ||
            "null"
        );

        if (Array.isArray(saved)) {

            return saved;

        }

    } catch (error) {

        console.warn("Unable to retrieve submissions.");

    }

    return JSON.parse(
        JSON.stringify(defaultSubmissions)
    );

}


// Save submission records

function saveSubmissions(submissions) {

    localStorage.setItem(
        "nordwestSubmissions",
        JSON.stringify(submissions)
    );

}


// Format academic dates using German local time

function formatAssignmentDate(value) {

    return new Date(value).toLocaleString(
        "en-GB",
        {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            timeZone: "Europe/Berlin",
            timeZoneName: "short"
        }
    );

}


// Initialise assignments page

document.addEventListener(
    "DOMContentLoaded",
    function () {

        if (!document.getElementById("assignmentList")) {

            return;

        }

        const currentUser = getCurrentUser();

        if (!currentUser ||
            currentUser.role !== "student") {

            return;

        }

        initialiseStudentAssignments(currentUser);

    }
);


function initialiseStudentAssignments(currentUser) {

    const enrolledCourses =
        getStudentCourses(currentUser.id);

    const enrolledCourseIds = enrolledCourses.map(
        function (course) {

            return course.id;

        }
    );


    const assignments = getAssignments().filter(
        function (assignment) {

            return enrolledCourseIds.includes(
                assignment.courseId
            );

        }
    );


    let submissions = getSubmissions();

    let selectedAssignment = null;

    let restrictedCourseRequested = false;


    const assignmentList =
        document.getElementById("assignmentList");

    const searchInput =
        document.getElementById("assignmentSearch");

    const courseFilter =
        document.getElementById("assignmentCourseFilter");

    const statusFilter =
        document.getElementById("assignmentStatusFilter");

    const emptyState =
        document.getElementById("assignmentEmptyState");

    const detailsPanel =
        document.getElementById("assignmentDetails");

    const submissionForm =
        document.getElementById("assignmentSubmissionForm");

    const receipt =
        document.getElementById("existingSubmission");

    const feedback =
        document.getElementById(
            "assignmentSubmissionFeedback"
        );

    const accessFeedback =
        document.getElementById(
            "assignmentAccessFeedback"
        );

    const submitButton =
        document.getElementById(
            "submitAssignmentButton"
        );


    // Populate course filters

    courseFilter.add(
        new Option("All enrolled courses", "all")
    );

    enrolledCourses.forEach(function (course) {

        courseFilter.add(
            new Option(
                course.id + " – " + course.name,
                course.id
            )
        );

    });


    // Apply course selection from My Courses

    const requestedCourse = new URLSearchParams(
        window.location.search
    ).get("course");


    if (requestedCourse) {

        if (enrolledCourseIds.includes(requestedCourse)) {

            courseFilter.value = requestedCourse;

        } else {

            restrictedCourseRequested = true;

            accessFeedback.textContent =
                "You do not have access to the requested course.";

            accessFeedback.className =
                "feedback-message error";

            accessFeedback.hidden = false;

        }

    }


    // Retrieve the current student's submission

    function findSubmission(assignmentId) {

        return submissions.find(
            function (submission) {

                return submission.assignmentId === assignmentId &&
                    submission.studentId === currentUser.id;

            }
        );

    }


    // Determine assignment status

    function getAssignmentStatus(assignment) {

        if (findSubmission(assignment.id)) {

            return "submitted";

        }

        if (Date.now() > new Date(
                assignment.deadline
            ).getTime()) {

            return "overdue";

        }

        return "pending";

    }


    const statusNames = {

        pending: "Outstanding",

        submitted: "Submitted",

        overdue: "Overdue"

    };


    // Display submission feedback

    function showFeedback(message, type) {

        feedback.textContent = message;

        feedback.className =
            "feedback-message " + type;

        feedback.hidden = false;

    }


    // Update assignment statistics

    function updateAssignmentStatistics() {

        document.getElementById(
            "totalAssignments"
        ).textContent = assignments.length;


        ["pending", "submitted", "overdue"].forEach(
            function (status) {

                const count = assignments.filter(
                    function (assignment) {

                        return getAssignmentStatus(
                            assignment
                        ) === status;

                    }
                ).length;


                document.getElementById(
                    status + "Assignments"
                ).textContent = count;

            }
        );

    }


    // Download previously submitted work

    function downloadSubmission(submission) {

        if (submission.studentId !== currentUser.id ||
            !enrolledCourseIds.includes(
                submission.courseId
            )) {

            return;

        }


        const link = document.createElement("a");

        let temporaryUrl = null;


        if (submission.dataUrl) {

            link.href = submission.dataUrl;

        } else {

            const file = new Blob(
                [submission.content || ""],
                { type: "text/plain;charset=utf-8" }
            );

            temporaryUrl = URL.createObjectURL(file);

            link.href = temporaryUrl;

        }


        link.download = submission.filename;

        document.body.appendChild(link);

        link.click();

        link.remove();


        if (temporaryUrl) {

            setTimeout(function () {

                URL.revokeObjectURL(temporaryUrl);

            }, 1000);

        }

    }


    // Display submission receipt

    function renderSubmissionReceipt(submission) {

        receipt.replaceChildren();

        const heading = document.createElement("h3");

        heading.textContent = "Submission received";

        receipt.appendChild(heading);


        const details = [

            "Reference: " + submission.id,

            "File: " + submission.filename,

            "Submitted: " +
                formatAssignmentDate(
                    submission.submittedAt
                ),

            "Status: " +
                (
                    submission.status === "reviewed"
                        ? "Reviewed by lecturer"
                        : "Awaiting lecturer review"
                ),

            "Comment: " +
                (submission.comment || "No comment provided")

        ];


        details.forEach(function (value) {

            const paragraph =
                document.createElement("p");

            paragraph.textContent = value;

            receipt.appendChild(paragraph);

        });


        const downloadButton =
            document.createElement("button");

        downloadButton.type = "button";

        downloadButton.className = "outline-button";

        downloadButton.textContent =
            "Download submitted file";

        downloadButton.addEventListener(
            "click",
            function () {

                downloadSubmission(submission);

            }
        );


        receipt.appendChild(downloadButton);

        receipt.hidden = false;

    }


    // Open assignment details

    function openAssignmentDetails(assignment) {

        if (!enrolledCourseIds.includes(
                assignment.courseId
            )) {

            return;

        }


        selectedAssignment = assignment;

        submissionForm.reset();

        feedback.hidden = true;

        receipt.hidden = true;


        document.getElementById(
            "selectedAssignmentCourse"
        ).textContent = assignment.courseId;


        document.getElementById(
            "selectedAssignmentTitle"
        ).textContent = assignment.title;


        document.getElementById(
            "selectedAssignmentDeadline"
        ).textContent =
            "Deadline: " +
            formatAssignmentDate(assignment.deadline);


        document.getElementById(
            "selectedAssignmentInstructions"
        ).textContent = assignment.instructions;


        const submission =
            findSubmission(assignment.id);

        const status =
            getAssignmentStatus(assignment);


        submissionForm.hidden =
            status !== "pending";


        if (submission) {

            renderSubmissionReceipt(submission);

        } else if (status === "overdue") {

            showFeedback(
                "The submission deadline has passed. " +
                "Contact academic administration for assistance.",
                "error"
            );

        }


        detailsPanel.hidden = false;

        detailsPanel.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }


    // Create an assignment card

    function createAssignmentCard(assignment) {

        const status =
            getAssignmentStatus(assignment);


        const article =
            document.createElement("article");

        article.className =
            "assignment-record " + status;


        const header =
            document.createElement("div");

        header.className =
            "assignment-record-header";


        const course =
            document.createElement("span");

        course.className = "material-course-label";

        course.textContent = assignment.courseId;


        const statusLabel =
            document.createElement("span");

        statusLabel.className =
            "status-label " + status;

        statusLabel.textContent =
            statusNames[status];


        header.append(course, statusLabel);


        const title =
            document.createElement("h3");

        title.textContent = assignment.title;


        const description =
            document.createElement("p");

        description.textContent =
            assignment.description;


        const metadata =
            document.createElement("div");

        metadata.className =
            "assignment-metadata";


        const metadataValues = [

            "Due: " +
                formatAssignmentDate(
                    assignment.deadline
                ),

            "Maximum marks: " + assignment.maxMarks,

            assignment.lecturer

        ];


        metadataValues.forEach(function (value) {

            const item =
                document.createElement("span");

            item.textContent = value;

            metadata.appendChild(item);

        });


        const actions =
            document.createElement("div");

        actions.className = "assignment-actions";


        const detailsButton =
            document.createElement("button");

        detailsButton.type = "button";

        detailsButton.className = "service-button";

        detailsButton.textContent =
            status === "submitted"
                ? "View submission"
                : status === "overdue"
                    ? "View assignment details"
                    : "View and submit";


        detailsButton.addEventListener(
            "click",
            function () {

                openAssignmentDetails(assignment);

            }
        );


        actions.appendChild(detailsButton);


        article.append(
            header,
            title,
            description,
            metadata,
            actions
        );


        return article;

    }


    // Search and filter assignments

    function renderAssignments() {

        updateAssignmentStatistics();


        const searchTerm =
            searchInput.value.trim().toLowerCase();


        const filtered = assignments.filter(
            function (assignment) {

                if (restrictedCourseRequested) {

                    return false;

                }


                const course = enrolledCourses.find(
                    function (item) {

                        return item.id === assignment.courseId;

                    }
                );


                const searchableText = [

                    assignment.title,

                    assignment.courseId,

                    assignment.description,

                    course ? course.name : ""

                ].join(" ").toLowerCase();


                const matchesSearch =
                    searchableText.includes(searchTerm);


                const matchesCourse =
                    courseFilter.value === "all" ||
                    courseFilter.value === assignment.courseId;


                const matchesStatus =
                    statusFilter.value === "all" ||
                    statusFilter.value ===
                        getAssignmentStatus(assignment);


                return matchesSearch &&
                    matchesCourse &&
                    matchesStatus;

            }
        );


        assignmentList.replaceChildren();


        filtered.forEach(function (assignment) {

            assignmentList.appendChild(
                createAssignmentCard(assignment)
            );

        });


        emptyState.hidden = filtered.length !== 0;


        document.getElementById(
            "assignmentResultCount"
        ).textContent =
            "Showing " +
            filtered.length +
            " assignment(s).";

    }


    // Search and filter events

    searchInput.addEventListener(
        "input",
        renderAssignments
    );


    courseFilter.addEventListener(
        "change",
        function () {

            restrictedCourseRequested = false;

            accessFeedback.hidden = true;

            detailsPanel.hidden = true;

            renderAssignments();

        }
    );


    statusFilter.addEventListener(
        "change",
        renderAssignments
    );


    document.getElementById(
        "resetAssignmentFilters"
    ).addEventListener(
        "click",
        function () {

            searchInput.value = "";

            courseFilter.value = "all";

            statusFilter.value = "all";

            restrictedCourseRequested = false;

            accessFeedback.hidden = true;

            renderAssignments();

        }
    );


    document.getElementById(
        "closeAssignmentDetails"
    ).addEventListener(
        "click",
        function () {

            detailsPanel.hidden = true;

            selectedAssignment = null;

        }
    );


    // Submit academic work

    submissionForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            const assignment = selectedAssignment;


            if (!assignment ||
                !enrolledCourseIds.includes(
                    assignment.courseId
                )) {

                showFeedback(
                    "You cannot submit work for this course.",
                    "error"
                );

                return;

            }


            submissions = getSubmissions();


            if (getAssignmentStatus(assignment) !== "pending") {

                showFeedback(
                    "This assignment is no longer open " +
                    "for submission.",
                    "error"
                );

                return;

            }


            const file = document.getElementById(
                "assignmentFile"
            ).files[0];


            const comment = document.getElementById(
                "assignmentComment"
            ).value.trim();


            const declaration = document.getElementById(
                "academicDeclaration"
            ).checked;


            if (!file || !declaration) {

                showFeedback(
                    "Select a file and confirm the declaration.",
                    "error"
                );

                return;

            }


            const extension =
                file.name.split(".").pop().toLowerCase();


            if (!["pdf", "doc", "docx", "txt"].includes(
                    extension
                )) {

                showFeedback(
                    "Unsupported file format. Select a PDF, " +
                    "Word document or text file.",
                    "error"
                );

                return;

            }


            if (file.size === 0) {

                showFeedback(
                    "The selected file is empty.",
                    "error"
                );

                return;

            }


            if (file.size > 2 * 1024 * 1024) {

                showFeedback(
                    "The file exceeds the 2 MB size limit.",
                    "error"
                );

                return;

            }


            const confirmed = window.confirm(
                "Submit this assignment? " +
                "You cannot replace the submission afterwards."
            );


            if (!confirmed) {

                return;

            }


            submitButton.disabled = true;

            submitButton.textContent = "Submitting...";


            const reader = new FileReader();


            reader.onload = function () {

                submissions = getSubmissions();


                // Recheck deadline and duplicate submission

                if (getAssignmentStatus(assignment) !== "pending") {

                    submitButton.disabled = false;

                    submitButton.textContent =
                        "Submit assignment";

                    showFeedback(
                        "This assignment is no longer open.",
                        "error"
                    );

                    return;

                }


                const newSubmission = {

                    id: "SUB-" + Date.now(),

                    assignmentId: assignment.id,

                    courseId: assignment.courseId,

                    studentId: currentUser.id,

                    studentName: currentUser.name,

                    filename: file.name,

                    dataUrl: reader.result,

                    comment: comment,

                    submittedAt: new Date().toISOString(),

                    status: "awaiting-review",

                    marks: null,

                    feedback: ""

                };


                const updatedSubmissions = [

                    newSubmission,

                    ...submissions

                ];


                try {

                    saveSubmissions(updatedSubmissions);

                    submissions = updatedSubmissions;

                    renderAssignments();


                    if (selectedAssignment &&
                        selectedAssignment.id === assignment.id) {

                        openAssignmentDetails(assignment);

                        showFeedback(
                            "Assignment submitted successfully. " +
                            "Reference: " + newSubmission.id,
                            "success"
                        );

                    }

                } catch (error) {

                    showFeedback(
                        "Your submission could not be saved. " +
                        "Browser storage may be full.",
                        "error"
                    );

                }


                submitButton.disabled = false;

                submitButton.textContent =
                    "Submit assignment";

            };


            reader.onerror = function () {

                submitButton.disabled = false;

                submitButton.textContent =
                    "Submit assignment";

                showFeedback(
                    "The selected file could not be read.",
                    "error"
                );

            };


            reader.readAsDataURL(file);

        }
    );


    // Initial display

    renderAssignments();

}

// =========================================
// 15. Online classes and Teams integration
// =========================================


// Fictional online class records

const defaultOnlineClasses = [

    {
        id: "CLS001",
        courseId: "DIG102",
        lecturerId: "NBS-L001",
        lecturer: "Prof. Anna Müller",
        title: "Digital Strategy Seminar",
        type: "Seminar",
        description:
            "Discuss digital business strategies and " +
            "the role of technology in organisational growth.",
        date: "2027-01-12",
        time: "10:00",
        duration: 60,
        meetingLink: "https://teams.microsoft.com/",
        cancelled: false
    },

    {
        id: "CLS002",
        courseId: "BUS101",
        lecturerId: "NBS-L001",
        lecturer: "Prof. Anna Müller",
        title: "Management Principles Lecture",
        type: "Lecture",
        description:
            "Review planning, organising, leading " +
            "and controlling in modern organisations.",
        date: "2027-01-08",
        time: "09:00",
        duration: 90,
        meetingLink: "https://teams.microsoft.com/",
        cancelled: false
    },

    {
        id: "CLS003",
        courseId: "BUS101",
        lecturerId: "NBS-L001",
        lecturer: "Prof. Anna Müller",
        title: "Introduction to Business Management",
        type: "Lecture",
        description:
            "An introductory session covering the " +
            "fundamentals of business management.",
        date: "2026-12-09",
        time: "10:00",
        duration: 60,
        meetingLink: "https://teams.microsoft.com/",
        cancelled: false
    },

    {
        id: "CLS004",
        courseId: "FIN103",
        lecturerId: "NBS-L001",
        lecturer: "Prof. Anna Müller",
        title: "Financial Planning Tutorial",
        type: "Tutorial",
        description:
            "Explore budgeting and financial planning " +
            "using practical business examples.",
        date: "2027-01-14",
        time: "11:00",
        duration: 60,
        meetingLink: "https://teams.microsoft.com/",
        cancelled: false
    }

];


// Retrieve shared class records

function getOnlineClasses() {

    try {

        const saved = JSON.parse(
            localStorage.getItem("nordwestOnlineClasses") ||
            "null"
        );

        if (Array.isArray(saved)) {

            return saved;

        }

    } catch (error) {

        console.warn("Unable to retrieve online classes.");

    }

    return JSON.parse(
        JSON.stringify(defaultOnlineClasses)
    );

}


// Save class records

function saveOnlineClasses(classes) {

    localStorage.setItem(
        "nordwestOnlineClasses",
        JSON.stringify(classes)
    );

}


// Convert German local date and time to a timestamp

function getBerlinClassTimestamp(date, time) {

    const target = Date.parse(
        date + "T" + time + ":00Z"
    );

    if (!Number.isFinite(target)) {

        return NaN;

    }

    let timestamp = target;

    const formatter = new Intl.DateTimeFormat(
        "en-GB",
        {
            timeZone: "Europe/Berlin",
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hourCycle: "h23"
        }
    );

    for (let attempt = 0; attempt < 3; attempt++) {

        const parts = {};

        formatter.formatToParts(
            new Date(timestamp)
        ).forEach(function (part) {

            parts[part.type] = part.value;

        });

        const localTimestamp = Date.UTC(
            Number(parts.year),
            Number(parts.month) - 1,
            Number(parts.day),
            Number(parts.hour),
            Number(parts.minute),
            Number(parts.second)
        );

        timestamp += target - localTimestamp;

    }

    const finalParts = {};

    formatter.formatToParts(
        new Date(timestamp)
    ).forEach(function (part) {

        finalParts[part.type] = part.value;

    });

    const finalDate =
        finalParts.year + "-" +
        finalParts.month + "-" +
        finalParts.day;

    const finalTime =
        finalParts.hour + ":" +
        finalParts.minute;

    if (finalDate !== date || finalTime !== time) {

        return NaN;

    }

    return timestamp;

}


// Validate external Teams links

function isValidTeamsLink(value) {

    try {

        const url = new URL(value);

        const allowedHosts = [

            "teams.microsoft.com",

            "teams.live.com",

            "teams.cloud.microsoft"

        ];

        return url.protocol === "https:" &&
            allowedHosts.includes(url.hostname) &&
            !url.username &&
            !url.password &&
            !url.port;

    } catch (error) {

        return false;

    }

}


// Determine current class status

function getOnlineClassStatus(onlineClass) {

    if (onlineClass.cancelled) {

        return "cancelled";

    }

    const start = getBerlinClassTimestamp(
        onlineClass.date,
        onlineClass.time
    );

    const end = start +
        onlineClass.duration * 60 * 1000;

    const now = Date.now();

    if (now < start) {

        return "upcoming";

    }

    if (now < end) {

        return "live";

    }

    return "past";

}


// Initialise page

document.addEventListener(
    "DOMContentLoaded",
    function () {

        if (!document.getElementById("onlineClassList")) {

            return;

        }

        const currentUser = getCurrentUser();

        if (!currentUser ||
            !["student", "lecturer"].includes(
                currentUser.role
            )) {

            return;

        }

        initialiseOnlineClasses(currentUser);

    }
);


function initialiseOnlineClasses(currentUser) {

    const isLecturer =
        currentUser.role === "lecturer";


    // Configure role-specific navigation

    configureNotificationNavigation(currentUser);

    document.querySelectorAll(
        "#notificationNavigation a"
    ).forEach(function (link) {

        const href = link.getAttribute("href");

        if ([
            "student-profile.html",
            "notifications.html",
            "support.html"
        ].includes(href)) {

            link.href = "../meetMyStudent/" + href;

        }

        link.classList.remove("active");

        link.removeAttribute("aria-current");

        if (link.textContent.trim() === "Online classes") {

            link.classList.add("active");

            link.setAttribute("aria-current", "page");

        }

    });


    // Retrieve accessible courses

    const accessibleCourses = getCourses().filter(
        function (course) {

            if (isLecturer) {

                return course.lecturerId === currentUser.id;

            }

            return course.enrolledStudents.includes(
                currentUser.id
            );

        }
    );

    const accessibleCourseIds = accessibleCourses.map(
        function (course) {

            return course.id;

        }
    );


    let classes = getOnlineClasses();

    let editingClassId = null;

    let restrictedCourseRequested = false;


    const classList =
        document.getElementById("onlineClassList");

    const searchInput =
        document.getElementById("onlineClassSearch");

    const courseFilter =
        document.getElementById("onlineClassCourseFilter");

    const statusFilter =
        document.getElementById("onlineClassStatusFilter");

    const emptyState =
        document.getElementById("onlineClassEmptyState");

    const classForm =
        document.getElementById("onlineClassForm");

    const formCourse =
        document.getElementById("classCourse");

    const formFeedback =
        document.getElementById("classFormFeedback");

    const actionFeedback =
        document.getElementById("onlineClassActionFeedback");

    const schedulingSection =
        document.getElementById("classSchedulingSection");

    const saveButton =
        document.getElementById("saveOnlineClass");


    schedulingSection.hidden = !isLecturer;

    document.getElementById(
        "onlineClassDescription"
    ).textContent = isLecturer

        ? "Schedule and manage online learning sessions."

        : "View and access your scheduled online learning sessions.";


    // Populate course fields

    courseFilter.add(
        new Option("All accessible courses", "all")
    );

    formCourse.add(
        new Option("Select a course", "")
    );

    accessibleCourses.forEach(function (course) {

        const label = course.id + " – " + course.name;

        courseFilter.add(
            new Option(label, course.id)
        );

        formCourse.add(
            new Option(label, course.id)
        );

    });


    // Handle course links from My Courses

    const requestedCourse = new URLSearchParams(
        window.location.search
    ).get("course");

    if (requestedCourse) {

        if (accessibleCourseIds.includes(requestedCourse)) {

            courseFilter.value = requestedCourse;

        } else {

            restrictedCourseRequested = true;

            showClassFeedback(
                actionFeedback,
                "You do not have access to the requested course.",
                "error"
            );

        }

    }


    const statusNames = {

        upcoming: "Upcoming",

        live: "In progress",

        past: "Past",

        cancelled: "Cancelled"

    };


    // Feedback helper

    function showClassFeedback(element, message, type) {

        element.textContent = message;

        element.className =
            "feedback-message " + type;

        element.hidden = false;

    }


    // Access permission checks

    function canAccessClass(onlineClass) {

        return accessibleCourseIds.includes(
            onlineClass.courseId
        );

    }


    function canManageClass(onlineClass) {

        return isLecturer &&
            canAccessClass(onlineClass) &&
            onlineClass.lecturerId === currentUser.id;

    }


    // Update statistics

    function updateClassStatistics() {

        const availableClasses = classes.filter(
            canAccessClass
        );

        ["upcoming", "live", "past", "cancelled"].forEach(
            function (status) {

                const count = availableClasses.filter(
                    function (onlineClass) {

                        return getOnlineClassStatus(
                            onlineClass
                        ) === status;

                    }
                ).length;

                document.getElementById(
                    status + "ClassCount"
                ).textContent = count;

            }
        );

    }


    // Format class date

    function formatOnlineClassDate(onlineClass) {

        const timestamp = getBerlinClassTimestamp(
            onlineClass.date,
            onlineClass.time
        );

        return new Date(timestamp).toLocaleString(
            "en-GB",
            {
                day: "2-digit",
                month: "short",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
                timeZone: "Europe/Berlin",
                timeZoneName: "short"
            }
        );

    }


    // Edit an existing class

    function editOnlineClass(onlineClass) {

        if (!canManageClass(onlineClass) ||
            getOnlineClassStatus(onlineClass) !== "upcoming") {

            return;

        }

        editingClassId = onlineClass.id;

        formCourse.value = onlineClass.courseId;

        document.getElementById(
            "classType"
        ).value = onlineClass.type;

        document.getElementById(
            "classTitle"
        ).value = onlineClass.title;

        document.getElementById(
            "classDescription"
        ).value = onlineClass.description;

        document.getElementById(
            "classDate"
        ).value = onlineClass.date;

        document.getElementById(
            "classTime"
        ).value = onlineClass.time;

        document.getElementById(
            "classDuration"
        ).value = onlineClass.duration;

        document.getElementById(
            "classMeetingLink"
        ).value = onlineClass.meetingLink;

        document.getElementById(
            "classFormHeading"
        ).textContent = "Edit online class";

        saveButton.textContent = "Save changes";

        formFeedback.hidden = true;

        schedulingSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }


    // Cancel an existing class

    function cancelOnlineClass(onlineClass) {

        if (!canManageClass(onlineClass) ||
            getOnlineClassStatus(onlineClass) !== "upcoming") {

            return;

        }

        const confirmed = window.confirm(
            'Cancel "' + onlineClass.title + '"?'
        );

        if (!confirmed) {

            return;

        }

        const updatedClasses = getOnlineClasses().map(
            function (item) {

                if (item.id === onlineClass.id) {

                    return {
                        ...item,
                        cancelled: true
                    };

                }

                return item;

            }
        );

        try {

            saveOnlineClasses(updatedClasses);

            classes = updatedClasses;

            if (editingClassId === onlineClass.id) {

                classForm.reset();

            }

            renderOnlineClasses();

            showClassFeedback(
                actionFeedback,
                "Online class cancelled successfully.",
                "success"
            );

        } catch (error) {

            showClassFeedback(
                actionFeedback,
                "The class could not be cancelled.",
                "error"
            );

        }

    }


    // Create an online class card

    function createOnlineClassCard(onlineClass) {

        const status =
            getOnlineClassStatus(onlineClass);

        const article =
            document.createElement("article");

        article.className =
            "online-class-record " + status;


        // Calendar date block

        const dateBlock =
            document.createElement("div");

        dateBlock.className = "online-class-date";

        const dateValue = new Date(
            onlineClass.date + "T12:00:00Z"
        );

        const day =
            document.createElement("strong");

        day.textContent = dateValue.getUTCDate();

        const month =
            document.createElement("span");

        month.textContent = dateValue.toLocaleDateString(
            "en-GB",
            {
                month: "short",
                timeZone: "UTC"
            }
        );

        dateBlock.append(day, month);


        // Class information

        const body =
            document.createElement("div");

        body.className = "online-class-body";

        const header =
            document.createElement("div");

        header.className = "online-class-header";

        const courseLabel =
            document.createElement("span");

        courseLabel.className = "material-course-label";

        courseLabel.textContent =
            onlineClass.courseId + " · " + onlineClass.type;

        const statusLabel =
            document.createElement("span");

        statusLabel.className =
            "status-label " + status;

        statusLabel.textContent = statusNames[status];

        header.append(courseLabel, statusLabel);

        const title =
            document.createElement("h3");

        title.textContent = onlineClass.title;

        const description =
            document.createElement("p");

        description.textContent = onlineClass.description;

        const metadata =
            document.createElement("div");

        metadata.className = "online-class-metadata";

        const values = [

            formatOnlineClassDate(onlineClass),

            onlineClass.duration + " minutes",

            onlineClass.lecturer

        ];

        values.forEach(function (value) {

            const item =
                document.createElement("span");

            item.textContent = value;

            metadata.appendChild(item);

        });


        // Class actions

        const actions =
            document.createElement("div");

        actions.className = "online-class-actions";


        if (["upcoming", "live"].includes(status) &&
            isValidTeamsLink(onlineClass.meetingLink)) {

            const joinLink =
                document.createElement("a");

            joinLink.className = "teams-join-button";

            joinLink.href = onlineClass.meetingLink;

            joinLink.target = "_blank";

            joinLink.rel = "noopener noreferrer";

            const isDemoLink = [
                "https://teams.microsoft.com/",
                "https://teams.microsoft.com"
            ].includes(onlineClass.meetingLink);

            joinLink.textContent = isDemoLink

                ? "Open Teams (demo) ↗"

                : "Open Teams meeting ↗";

            actions.appendChild(joinLink);

        } else {

            const notice =
                document.createElement("span");

            notice.className =
                "class-unavailable-notice";

            notice.textContent = status === "cancelled"

                ? "This session has been cancelled."

                : status === "past"

                    ? "This session has ended."

                    : "Meeting link unavailable.";

            actions.appendChild(notice);

        }


        // Lecturer management controls

        if (canManageClass(onlineClass) &&
            status === "upcoming") {

            const editButton =
                document.createElement("button");

            editButton.type = "button";

            editButton.className = "outline-button";

            editButton.textContent = "Edit class";

            editButton.addEventListener(
                "click",
                function () {

                    editOnlineClass(onlineClass);

                }
            );

            const cancelButton =
                document.createElement("button");

            cancelButton.type = "button";

            cancelButton.className =
                "material-remove-button";

            cancelButton.textContent = "Cancel class";

            cancelButton.addEventListener(
                "click",
                function () {

                    cancelOnlineClass(onlineClass);

                }
            );

            actions.append(
                editButton,
                cancelButton
            );

        }

        body.append(
            header,
            title,
            description,
            metadata,
            actions
        );

        article.append(dateBlock, body);

        return article;

    }


    // Search and filter classes

    function renderOnlineClasses() {

        updateClassStatistics();

        const searchTerm =
            searchInput.value.trim().toLowerCase();

        const filtered = classes.filter(
            function (onlineClass) {

                if (restrictedCourseRequested ||
                    !canAccessClass(onlineClass)) {

                    return false;

                }

                const course = accessibleCourses.find(
                    function (item) {

                        return item.id === onlineClass.courseId;

                    }
                );

                const searchableText = [

                    onlineClass.title,

                    onlineClass.courseId,

                    onlineClass.description,

                    onlineClass.type,

                    course ? course.name : ""

                ].join(" ").toLowerCase();

                const matchesSearch =
                    searchableText.includes(searchTerm);

                const matchesCourse =
                    courseFilter.value === "all" ||
                    courseFilter.value === onlineClass.courseId;

                const matchesStatus =
                    statusFilter.value === "all" ||
                    statusFilter.value ===
                        getOnlineClassStatus(onlineClass);

                return matchesSearch &&
                    matchesCourse &&
                    matchesStatus;

            }
        );


        // Sort by class status and date

        const statusOrder = {

            live: 0,

            upcoming: 1,

            past: 2,

            cancelled: 3

        };

        filtered.sort(function (first, second) {

            const statusDifference =
                statusOrder[getOnlineClassStatus(first)] -
                statusOrder[getOnlineClassStatus(second)];

            if (statusDifference !== 0) {

                return statusDifference;

            }

            return getBerlinClassTimestamp(
                first.date,
                first.time
            ) - getBerlinClassTimestamp(
                second.date,
                second.time
            );

        });


        classList.replaceChildren();

        filtered.forEach(function (onlineClass) {

            classList.appendChild(
                createOnlineClassCard(onlineClass)
            );

        });

        emptyState.hidden = filtered.length !== 0;

        document.getElementById(
            "onlineClassResultCount"
        ).textContent =
            "Showing " +
            filtered.length +
            " online class(es).";

    }


    // Search and filter events

    searchInput.addEventListener(
        "input",
        renderOnlineClasses
    );

    statusFilter.addEventListener(
        "change",
        renderOnlineClasses
    );

    courseFilter.addEventListener(
        "change",
        function () {

            restrictedCourseRequested = false;

            actionFeedback.hidden = true;

            renderOnlineClasses();

        }
    );

    document.getElementById(
        "resetOnlineClassFilters"
    ).addEventListener(
        "click",
        function () {

            searchInput.value = "";

            courseFilter.value = "all";

            statusFilter.value = "all";

            restrictedCourseRequested = false;

            actionFeedback.hidden = true;

            renderOnlineClasses();

        }
    );


    // Reset scheduling form

    classForm.addEventListener(
        "reset",
        function () {

            editingClassId = null;

            document.getElementById(
                "classFormHeading"
            ).textContent = "Schedule an online class";

            saveButton.textContent = "Schedule class";

            formFeedback.hidden = true;

        }
    );


    // Create or update an online class

    classForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();

            if (!isLecturer) {

                return;

            }

            const courseId = formCourse.value;

            const type = document.getElementById(
                "classType"
            ).value;

            const title = document.getElementById(
                "classTitle"
            ).value.trim();

            const description = document.getElementById(
                "classDescription"
            ).value.trim();

            const date = document.getElementById(
                "classDate"
            ).value;

            const time = document.getElementById(
                "classTime"
            ).value;

            const duration = Number(
                document.getElementById(
                    "classDuration"
                ).value
            );

            const meetingLink = document.getElementById(
                "classMeetingLink"
            ).value.trim();


            // Validate course permissions

            if (!accessibleCourseIds.includes(courseId)) {

                showClassFeedback(
                    formFeedback,
                    "You cannot schedule classes for this course.",
                    "error"
                );

                return;

            }


            // Validate required fields

            if (!title || !description || !type ||
                !date || !time || !meetingLink) {

                showClassFeedback(
                    formFeedback,
                    "Please complete all required fields.",
                    "error"
                );

                return;

            }


            // Validate class duration

            if (!Number.isInteger(duration) ||
                duration < 15 || duration > 240) {

                showClassFeedback(
                    formFeedback,
                    "Class duration must be between " +
                    "15 and 240 minutes.",
                    "error"
                );

                return;

            }


            // Validate Microsoft Teams URL

            if (!isValidTeamsLink(meetingLink)) {

                showClassFeedback(
                    formFeedback,
                    "Please enter a valid HTTPS Microsoft Teams link.",
                    "error"
                );

                return;

            }


            // Prevent scheduling in the past

            const start = getBerlinClassTimestamp(
                date,
                time
            );

            if (!Number.isFinite(start) ||
                start <= Date.now()) {

                showClassFeedback(
                    formFeedback,
                    "Please select a valid future date and time.",
                    "error"
                );

                return;

            }


            // Refresh stored records

            classes = getOnlineClasses();

            const existingClass = classes.find(
                function (item) {

                    return item.id === editingClassId;

                }
            );

            if (editingClassId &&
                (!existingClass ||
                 !canManageClass(existingClass) ||
                 getOnlineClassStatus(existingClass) !== "upcoming")) {

                showClassFeedback(
                    formFeedback,
                    "This class cannot be edited.",
                    "error"
                );

                return;

            }


            // Prevent overlapping lecturer sessions

            const end = start + duration * 60 * 1000;

            const overlappingClass = classes.find(
                function (item) {

                    if (item.cancelled ||
                        item.id === editingClassId ||
                        item.lecturerId !== currentUser.id) {

                        return false;

                    }

                    const existingStart =
                        getBerlinClassTimestamp(
                            item.date,
                            item.time
                        );

                    const existingEnd =
                        existingStart +
                        item.duration * 60 * 1000;

                    return start < existingEnd &&
                        end > existingStart;

                }
            );

            if (overlappingClass) {

                showClassFeedback(
                    formFeedback,
                    "This session overlaps with " +
                    overlappingClass.title + ".",
                    "error"
                );

                return;

            }


            // Create class record

            const wasEditing = Boolean(editingClassId);

            const newClass = {

                id: editingClassId || "CLS-" + Date.now(),

                courseId: courseId,

                lecturerId: currentUser.id,

                lecturer: "Prof. " + currentUser.name,

                title: title,

                type: type,

                description: description,

                date: date,

                time: time,

                duration: duration,

                meetingLink: meetingLink,

                cancelled: false

            };


            let updatedClasses;

            if (wasEditing) {

                updatedClasses = classes.map(
                    function (item) {

                        return item.id === editingClassId

                            ? newClass

                            : item;

                    }
                );

            } else {

                updatedClasses = [

                    newClass,

                    ...classes

                ];

            }


            try {

                saveOnlineClasses(updatedClasses);

                classes = updatedClasses;

                classForm.reset();

                searchInput.value = "";

                courseFilter.value = "all";

                statusFilter.value = "all";

                restrictedCourseRequested = false;

                renderOnlineClasses();

                showClassFeedback(
                    formFeedback,
                    wasEditing

                        ? "Online class updated successfully."

                        : "Online class scheduled successfully.",

                    "success"
                );

            } catch (error) {

                showClassFeedback(
                    formFeedback,
                    "Unable to save the online class.",
                    "error"
                );

            }

        }
    );


    // Initial display

    renderOnlineClasses();

    // Refresh time-dependent class statuses

    setInterval(function () {

        classes = getOnlineClasses();

        renderOnlineClasses();

    }, 60000);

}


// =========================================
// 16. Lecturer course management
// =========================================


// Save shared course records

function saveManagedCourses(courses) {

    localStorage.setItem(
        "nordwestCourses",
        JSON.stringify(courses)
    );

}


// Initialise lecturer course management

document.addEventListener(
    "DOMContentLoaded",
    function () {

        if (!document.getElementById("managedCourseList")) {

            return;

        }

        const currentUser = getCurrentUser();

        if (!currentUser ||
            currentUser.role !== "lecturer") {

            return;

        }

        initialiseCourseManagement(currentUser);

    }
);


function initialiseCourseManagement(currentUser) {

    let courses = getCourses();

    let editingCourseId = null;

    let selectedEnrolmentCourseId = null;


    // Retrieve fictional student accounts

    const availableStudents = demoUsers.filter(
        function (user) {

            return user.role === "student";

        }
    );


    const courseForm =
        document.getElementById("courseManagementForm");

    const courseCode =
        document.getElementById("manageCourseCode");

    const courseName =
        document.getElementById("manageCourseName");

    const courseSemester =
        document.getElementById("manageCourseSemester");

    const courseCredits =
        document.getElementById("manageCourseCredits");

    const courseDescription =
        document.getElementById("manageCourseDescription");

    const courseFeedback =
        document.getElementById("courseManagementFeedback");

    const saveButton =
        document.getElementById("saveManagedCourse");

    const courseList =
        document.getElementById("managedCourseList");

    const searchInput =
        document.getElementById("managedCourseSearch");

    const courseFilter =
        document.getElementById("managedCourseFilter");

    const emptyState =
        document.getElementById("managedCourseEmptyState");

    const enrolmentPanel =
        document.getElementById("courseEnrolmentPanel");

    const enrolmentForm =
        document.getElementById("courseEnrolmentForm");

    const studentSelect =
        document.getElementById("enrolmentStudent");

    const enrolmentFeedback =
        document.getElementById("enrolmentFeedback");

    const enrolledStudentList =
        document.getElementById("enrolledStudentList");


    // Feedback helper

    function showCourseFeedback(element, message, type) {

        element.textContent = message;

        element.className =
            "feedback-message " + type;

        element.hidden = false;

    }


    // Check lecturer permissions

    function canManageCourse(course) {

        return course &&
            course.lecturerId === currentUser.id;

    }


    // Retrieve assigned courses

    function getManagedCourses() {

        return courses.filter(canManageCourse);

    }


    // Update course statistics

    function updateCourseStatistics() {

        const managedCourses = getManagedCourses();

        const uniqueStudents = new Set();

        let totalEnrolments = 0;

        let completedCoursework = 0;


        managedCourses.forEach(function (course) {

            course.enrolledStudents.forEach(
                function (studentId) {

                    uniqueStudents.add(studentId);

                }
            );

            totalEnrolments +=
                course.enrolledStudents.length;


            const progress = getCourseProgress(course);

            if (progress.isComplete) {

                completedCoursework +=
                    course.enrolledStudents.length;

            }

        });


        document.getElementById(
            "managedCourseCount"
        ).textContent = managedCourses.length;


        document.getElementById(
            "managedStudentCount"
        ).textContent = uniqueStudents.size;


        document.getElementById(
            "managedEnrolmentCount"
        ).textContent = totalEnrolments;


        document.getElementById(
            "managedCompletionCount"
        ).textContent = completedCoursework;

    }


    // Open course editing form

    function editManagedCourse(course) {

        if (!canManageCourse(course)) {

            return;

        }


        editingCourseId = course.id;

        courseCode.value = course.id;

        // Course codes remain unchanged during editing

        courseCode.readOnly = true;

        courseName.value = course.name;

        courseSemester.value = course.semester;

        courseCredits.value = course.credits;

        courseDescription.value = course.description;


        document.getElementById(
            "courseFormHeading"
        ).textContent = "Edit course information";


        saveButton.textContent = "Save changes";

        courseFeedback.hidden = true;


        document.getElementById(
            "courseManagementSection"
        ).scrollIntoView({

            behavior: "smooth",

            block: "start"

        });

    }


    // Create a course statistic

    function createManagedCourseStat(label, value) {

        const container =
            document.createElement("div");

        container.className = "managed-course-stat";


        const labelElement =
            document.createElement("span");

        labelElement.textContent = label;


        const valueElement =
            document.createElement("strong");

        valueElement.textContent = value;


        container.append(
            labelElement,
            valueElement
        );

        return container;

    }


    // Create lecturer course card

    function createManagedCourseCard(course) {

        const article =
            document.createElement("article");

        article.className = "managed-course-card";


        const header =
            document.createElement("div");

        header.className = "managed-course-header";


        const code =
            document.createElement("span");

        code.className = "course-code";

        code.textContent = course.id;


        const title =
            document.createElement("h3");

        title.textContent = course.name;


        const lecturer =
            document.createElement("p");

        lecturer.textContent = course.lecturer;


        header.append(code, title, lecturer);


        const body =
            document.createElement("div");

        body.className = "managed-course-body";


        const description =
            document.createElement("p");

        description.className =
            "managed-course-description";

        description.textContent =
            course.description;


        const metadata =
            document.createElement("div");

        metadata.className =
            "managed-course-metadata";


        metadata.append(

            createManagedCourseStat(
                "Semester",
                course.semester
            ),

            createManagedCourseStat(
                "ECTS credits",
                course.credits
            ),

            createManagedCourseStat(
                "Enrolled students",
                course.enrolledStudents.length
            ),

            createManagedCourseStat(
                "Coursework activities",
                course.coursework.length
            )

        );


        const actions =
            document.createElement("div");

        actions.className =
            "managed-course-actions";


        // Edit course button

        const editButton =
            document.createElement("button");

        editButton.type = "button";

        editButton.className = "outline-button";

        editButton.textContent = "Edit course";


        editButton.addEventListener(
            "click",
            function () {

                editManagedCourse(course);

            }
        );


        // Manage enrolments button

        const enrolmentButton =
            document.createElement("button");

        enrolmentButton.type = "button";

        enrolmentButton.className = "service-button";

        enrolmentButton.textContent =
            "Manage enrolments";


        enrolmentButton.addEventListener(
            "click",
            function () {

                openEnrolmentPanel(course.id);

            }
        );


        // Learning materials link

        const materialsLink =
            document.createElement("a");

        materialsLink.className = "outline-button";

        materialsLink.textContent =
            "Learning materials";

        materialsLink.href =
            "materials.html?course=" +
            encodeURIComponent(course.id);


        // Assignment management link

        const assignmentsLink =
            document.createElement("a");

        assignmentsLink.className = "outline-button";

        assignmentsLink.textContent =
            "Manage assignments";

        assignmentsLink.href =
            "manage-assignments.html?course=" +
            encodeURIComponent(course.id);


        actions.append(

            editButton,

            enrolmentButton,

            materialsLink,

            assignmentsLink

        );


        body.append(
            description,
            metadata,
            actions
        );


        article.append(header, body);

        return article;

    }


    // Search and filter managed courses

    function renderManagedCourses() {

        updateCourseStatistics();


        const searchTerm =
            searchInput.value.trim().toLowerCase();


        const filtered = getManagedCourses().filter(
            function (course) {

                const searchableText = [

                    course.id,

                    course.name,

                    course.description

                ].join(" ").toLowerCase();


                const matchesSearch =
                    searchableText.includes(searchTerm);


                const matchesFilter =

                    courseFilter.value === "all" ||

                    (
                        courseFilter.value === "enrolled" &&
                        course.enrolledStudents.length > 0
                    ) ||

                    (
                        courseFilter.value === "empty" &&
                        course.enrolledStudents.length === 0
                    );


                return matchesSearch && matchesFilter;

            }
        );


        courseList.replaceChildren();


        filtered.forEach(function (course) {

            courseList.appendChild(
                createManagedCourseCard(course)
            );

        });


        emptyState.hidden = filtered.length !== 0;


        document.getElementById(
            "managedCourseResultCount"
        ).textContent =
            "Showing " +
            filtered.length +
            " assigned course(s).";

    }


    // Reset course creation form

    courseForm.addEventListener(
        "reset",
        function () {

            editingCourseId = null;

            courseCode.readOnly = false;


            document.getElementById(
                "courseFormHeading"
            ).textContent = "Create a new course";


            saveButton.textContent = "Create course";

            courseFeedback.hidden = true;

        }
    );


    // Create or update a course

    courseForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            const code =
                courseCode.value.trim().toUpperCase();

            const name =
                courseName.value.trim();

            const semester =
                Number(courseSemester.value);

            const credits =
                Number(courseCredits.value);

            const description =
                courseDescription.value.trim();


            // Validate course code

            if (!/^[A-Z]{2,5}[0-9]{3,5}$/.test(code)) {

                showCourseFeedback(

                    courseFeedback,

                    "Enter a valid course code, such as MKT104.",

                    "error"

                );

                return;

            }


            // Validate academic information

            if (!name || !description ||
                !Number.isInteger(semester) ||
                semester < 1 || semester > 6 ||
                !Number.isInteger(credits) ||
                credits < 1 || credits > 30) {

                showCourseFeedback(

                    courseFeedback,

                    "Please enter valid course information.",

                    "error"

                );

                return;

            }


            // Refresh shared records

            courses = getCourses();


            const duplicateCourse = courses.find(
                function (course) {

                    return course.id === code &&
                        course.id !== editingCourseId;

                }
            );


            if (duplicateCourse) {

                showCourseFeedback(

                    courseFeedback,

                    "This course code already exists.",

                    "error"

                );

                return;

            }


            const existingCourse = courses.find(
                function (course) {

                    return course.id === editingCourseId;

                }
            );


            if (editingCourseId &&
                (!canManageCourse(existingCourse) ||
                 code !== editingCourseId)) {

                showCourseFeedback(

                    courseFeedback,

                    "You cannot modify this course.",

                    "error"

                );

                return;

            }


            const wasEditing =
                Boolean(editingCourseId);


            // Preserve existing academic records

            const updatedCourse = {

                ...(existingCourse || {}),

                id: code,

                name: name,

                description: description,

                lecturerId: currentUser.id,

                lecturer: "Prof. " + currentUser.name,

                semester: semester,

                credits: credits,

                enrolledStudents: existingCourse

                    ? existingCourse.enrolledStudents

                    : [],

                coursework: existingCourse

                    ? existingCourse.coursework

                    : []

            };


            let updatedCourses;


            if (wasEditing) {

                updatedCourses = courses.map(
                    function (course) {

                        return course.id === editingCourseId

                            ? updatedCourse

                            : course;

                    }
                );

            } else {

                updatedCourses = [

                    ...courses,

                    updatedCourse

                ];

            }


            try {

                saveManagedCourses(updatedCourses);

                courses = updatedCourses;

                courseForm.reset();

                searchInput.value = "";

                courseFilter.value = "all";

                renderManagedCourses();


                if (selectedEnrolmentCourseId === code) {

                    renderEnrolledStudents();

                }


                showCourseFeedback(

                    courseFeedback,

                    wasEditing

                        ? "Course updated successfully."

                        : "Course created successfully.",

                    "success"

                );

            } catch (error) {

                showCourseFeedback(

                    courseFeedback,

                    "Unable to save the course information.",

                    "error"

                );

            }

        }
    );


    // Open student enrolment management

    function openEnrolmentPanel(courseId) {

        courses = getCourses();


        const course = courses.find(
            function (item) {

                return item.id === courseId;

            }
        );


        if (!canManageCourse(course)) {

            return;

        }


        selectedEnrolmentCourseId = courseId;

        enrolmentFeedback.hidden = true;

        enrolmentPanel.hidden = false;

        renderEnrolledStudents();


        enrolmentPanel.scrollIntoView({

            behavior: "smooth",

            block: "start"

        });

    }


    // Remove a student enrolment

    function removeStudentEnrolment(studentId) {

        courses = getCourses();


        const course = courses.find(
            function (item) {

                return item.id === selectedEnrolmentCourseId;

            }
        );


        if (!canManageCourse(course) ||
            !course.enrolledStudents.includes(studentId)) {

            return;

        }


        // Protect existing coursework and assessment records

        const hasCoursework = course.coursework.some(
            function (activity) {

                return activity.completed === true;

            }
        );


        const hasSubmissions = getSubmissions().some(
            function (submission) {

                return submission.courseId === course.id &&
                    submission.studentId === studentId;

            }
        );


        if (hasCoursework || hasSubmissions) {

            showCourseFeedback(

                enrolmentFeedback,

                "This enrolment contains academic records. " +
                "Contact academic administration for assistance.",

                "error"

            );

            return;

        }


        const confirmed = window.confirm(
            "Remove this student's course enrolment?"
        );


        if (!confirmed) {

            return;

        }


        const updatedCourses = courses.map(
            function (item) {

                if (item.id !== course.id) {

                    return item;

                }

                return {

                    ...item,

                    enrolledStudents:
                        item.enrolledStudents.filter(
                            function (id) {

                                return id !== studentId;

                            }
                        )

                };

            }
        );


        try {

            saveManagedCourses(updatedCourses);

            courses = updatedCourses;

            renderManagedCourses();

            renderEnrolledStudents();


            showCourseFeedback(

                enrolmentFeedback,

                "Student enrolment removed successfully.",

                "success"

            );

        } catch (error) {

            showCourseFeedback(

                enrolmentFeedback,

                "Unable to remove the student enrolment.",

                "error"

            );

        }

    }


    // Create enrolled student record

    function createEnrolledStudentCard(student, course) {

        const article =
            document.createElement("article");

        article.className = "enrolled-student-record";


        const avatar =
            document.createElement("div");

        avatar.className = "enrolled-student-avatar";

        avatar.textContent = student.name
            .split(" ")
            .map(function (name) {

                return name.charAt(0);

            })
            .join("")
            .substring(0, 2);


        const body =
            document.createElement("div");

        body.className =
            "enrolled-student-details";


        const name =
            document.createElement("h3");

        name.textContent = student.name;


        const studentNumber =
            document.createElement("p");

        studentNumber.textContent =
            "Student number: " + student.id;


        const email =
            document.createElement("p");

        email.textContent = student.email;


        const status =
            document.createElement("span");

        status.className =
            "status-label active-status";

        status.textContent = "Enrolled";


        // Display existing coursework progress

        const progress =
            getCourseProgress(course);


        const progressContainer =
            document.createElement("div");

        progressContainer.className =
            "enrolled-student-progress";


        const progressText =
            document.createElement("p");


        if (progress.total === 0) {

            progressText.textContent =
                "No coursework activities configured.";

        } else {

            progressText.textContent =

                "Coursework progress: " +

                progress.completed + "/" +

                progress.total + " completed (" +

                progress.percentage + "%)";

        }


        progressContainer.appendChild(progressText);


        if (progress.total > 0) {

            const progressBar =
                document.createElement("progress");

            progressBar.max = 100;

            progressBar.value = progress.percentage;

            progressBar.setAttribute(

                "aria-label",

                "Coursework completion"

            );

            progressContainer.appendChild(progressBar);

        }


        const actions =
            document.createElement("div");

        actions.className = "enrolment-actions";


        const removeButton =
            document.createElement("button");

        removeButton.type = "button";

        removeButton.className =
            "material-remove-button";

        removeButton.textContent =
            "Remove enrolment";


        removeButton.addEventListener(
            "click",
            function () {

                removeStudentEnrolment(student.id);

            }
        );


        actions.appendChild(removeButton);


        body.append(

            name,

            studentNumber,

            email,

            status,

            progressContainer,

            actions

        );


        article.append(avatar, body);

        return article;

    }


    // Render enrolled and available students

    function renderEnrolledStudents() {

        const course = courses.find(
            function (item) {

                return item.id === selectedEnrolmentCourseId;

            }
        );


        if (!canManageCourse(course)) {

            enrolmentPanel.hidden = true;

            return;

        }


        document.getElementById(
            "enrolmentCourseCode"
        ).textContent = course.id;


        document.getElementById(
            "enrolmentCourseName"
        ).textContent = course.name;


        studentSelect.replaceChildren();


        studentSelect.add(
            new Option("Select a student", "")
        );


        const eligibleStudents = availableStudents.filter(
            function (student) {

                return !course.enrolledStudents.includes(
                    student.id
                );

            }
        );


        eligibleStudents.forEach(function (student) {

            studentSelect.add(

                new Option(

                    student.name + " – " + student.id,

                    student.id

                )

            );

        });


        const enrolButton =
            document.getElementById("enrolStudentButton");


        enrolButton.disabled =
            eligibleStudents.length === 0;


        if (eligibleStudents.length === 0) {

            studentSelect.options[0].textContent =
                "No additional students available";

        }


        enrolledStudentList.replaceChildren();


        const enrolledStudents = availableStudents.filter(
            function (student) {

                return course.enrolledStudents.includes(
                    student.id
                );

            }
        );


        enrolledStudents.forEach(function (student) {

            enrolledStudentList.appendChild(

                createEnrolledStudentCard(student, course)

            );

        });


        document.getElementById(
            "enrolledStudentEmptyState"
        ).hidden = enrolledStudents.length !== 0;

    }


    // Enrol a student in a course

    enrolmentForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            courses = getCourses();


            const course = courses.find(
                function (item) {

                    return item.id === selectedEnrolmentCourseId;

                }
            );


            const student = availableStudents.find(
                function (item) {

                    return item.id === studentSelect.value;

                }
            );


            if (!canManageCourse(course) || !student) {

                showCourseFeedback(

                    enrolmentFeedback,

                    "Please select a valid student and course.",

                    "error"

                );

                return;

            }


            if (course.enrolledStudents.includes(student.id)) {

                showCourseFeedback(

                    enrolmentFeedback,

                    "This student is already enrolled.",

                    "error"

                );

                return;

            }


            const updatedCourses = courses.map(
                function (item) {

                    if (item.id !== course.id) {

                        return item;

                    }

                    return {

                        ...item,

                        enrolledStudents: [

                            ...item.enrolledStudents,

                            student.id

                        ]

                    };

                }
            );


            try {

                saveManagedCourses(updatedCourses);

                courses = updatedCourses;

                renderManagedCourses();

                renderEnrolledStudents();


                showCourseFeedback(

                    enrolmentFeedback,

                    student.name +
                    " enrolled successfully in " +
                    course.name + ".",

                    "success"

                );

            } catch (error) {

                showCourseFeedback(

                    enrolmentFeedback,

                    "Unable to save the student enrolment.",

                    "error"

                );

            }

        }
    );


    // Search and filter events

    searchInput.addEventListener(
        "input",
        renderManagedCourses
    );


    courseFilter.addEventListener(
        "change",
        renderManagedCourses
    );


    document.getElementById(
        "resetManagedCourseFilters"
    ).addEventListener(
        "click",
        function () {

            searchInput.value = "";

            courseFilter.value = "all";

            renderManagedCourses();

        }
    );


    document.getElementById(
        "closeEnrolmentPanel"
    ).addEventListener(
        "click",
        function () {

            enrolmentPanel.hidden = true;

            selectedEnrolmentCourseId = null;

            enrolmentFeedback.hidden = true;

        }
    );


    // Initial page display

    renderManagedCourses();

}


// =========================================
// 17. Lecturer assignment management
// =========================================


// Initialise assignment management

document.addEventListener(
    "DOMContentLoaded",
    function () {

        if (!document.getElementById("managedAssignmentList")) {

            return;

        }

        const currentUser = getCurrentUser();

        if (!currentUser ||
            currentUser.role !== "lecturer") {

            return;

        }

        initialiseAssignmentManagement(currentUser);

    }
);


function initialiseAssignmentManagement(currentUser) {

    let courses = getCourses();

    let assignments = getAssignments();

    let submissions = getSubmissions();

    let editingAssignmentId = null;

    let selectedAssignmentId = null;

    let restrictedCourseRequested = false;


    const form =
        document.getElementById("managedAssignmentForm");

    const formCourse =
        document.getElementById("managedAssignmentCourse");

    const formType =
        document.getElementById("managedAssignmentType");

    const formTitle =
        document.getElementById("managedAssignmentTitle");

    const formDescription =
        document.getElementById("managedAssignmentDescription");

    const formInstructions =
        document.getElementById("managedAssignmentInstructions");

    const formDate =
        document.getElementById("managedAssignmentDate");

    const formTime =
        document.getElementById("managedAssignmentTime");

    const formMarks =
        document.getElementById("managedAssignmentMarks");

    const formCoursework =
        document.getElementById("managedAssignmentCoursework");

    const formFeedback =
        document.getElementById("managedAssignmentFeedback");

    const saveButton =
        document.getElementById("saveManagedAssignment");

    const assignmentList =
        document.getElementById("managedAssignmentList");

    const searchInput =
        document.getElementById("managedAssignmentSearch");

    const courseFilter =
        document.getElementById("managedAssignmentCourseFilter");

    const statusFilter =
        document.getElementById("managedAssignmentStatusFilter");

    const actionFeedback =
        document.getElementById("managedAssignmentActionFeedback");

    const emptyState =
        document.getElementById("managedAssignmentEmptyState");

    const submissionsPanel =
        document.getElementById("assignmentSubmissionsPanel");


    // Refresh shared academic records

    function refreshRecords() {

        courses = getCourses();

        assignments = getAssignments();

        submissions = getSubmissions();

    }


    // Retrieve lecturer's assigned courses

    function getAssignedCourses() {

        return courses.filter(function (course) {

            return course.lecturerId === currentUser.id;

        });

    }


    // Check assignment permissions

    function canManageAssignment(assignment) {

        return assignment &&
            assignment.lecturerId === currentUser.id &&
            getAssignedCourses().some(function (course) {

                return course.id === assignment.courseId;

            });

    }


    // Retrieve lecturer assignments

    function getManagedAssignments() {

        return assignments.filter(canManageAssignment);

    }


    // Retrieve submissions for an assignment

    function getAssignmentSubmissions(assignmentId) {

        return submissions.filter(function (submission) {

            return submission.assignmentId === assignmentId;

        });

    }


    // Determine assignment status

    function getManagedAssignmentStatus(assignment) {

        return Date.now() > new Date(
            assignment.deadline
        ).getTime()

            ? "closed"

            : "open";

    }


    // Feedback helper

    function showFeedback(element, message, type) {

        element.textContent = message;

        element.className =
            "feedback-message " + type;

        element.hidden = false;

    }


    // Populate course selection fields

    formCourse.add(
        new Option("Select a course", "")
    );

    courseFilter.add(
        new Option("All assigned courses", "all")
    );


    getAssignedCourses().forEach(function (course) {

        const label = course.id + " – " + course.name;

        formCourse.add(
            new Option(label, course.id)
        );

        courseFilter.add(
            new Option(label, course.id)
        );

    });


    // Handle links from course management

    const requestedCourse = new URLSearchParams(
        window.location.search
    ).get("course");


    if (requestedCourse) {

        const allowed = getAssignedCourses().some(
            function (course) {

                return course.id === requestedCourse;

            }
        );

        if (allowed) {

            courseFilter.value = requestedCourse;

            formCourse.value = requestedCourse;

        } else {

            restrictedCourseRequested = true;

            showFeedback(

                actionFeedback,

                "You do not have access to the requested course.",

                "error"

            );

        }

    }


    // Update assignment statistics

    function updateAssignmentStatistics() {

        const managedAssignments =
            getManagedAssignments();

        const assignmentIds = managedAssignments.map(
            function (assignment) {

                return assignment.id;

            }
        );

        const managedSubmissions = submissions.filter(
            function (submission) {

                return assignmentIds.includes(
                    submission.assignmentId
                );

            }
        );


        document.getElementById(
            "managedAssignmentCount"
        ).textContent = managedAssignments.length;


        document.getElementById(
            "openAssignmentCount"
        ).textContent = managedAssignments.filter(
            function (assignment) {

                return getManagedAssignmentStatus(
                    assignment
                ) === "open";

            }
        ).length;


        document.getElementById(
            "receivedSubmissionCount"
        ).textContent = managedSubmissions.length;


        document.getElementById(
            "awaitingReviewCount"
        ).textContent = managedSubmissions.filter(
            function (submission) {

                return submission.status === "awaiting-review";

            }
        ).length;

    }


    // Create assignment statistic

    function createAssignmentStat(label, value) {

        const container =
            document.createElement("div");

        container.className =
            "managed-assignment-stat";

        const labelElement =
            document.createElement("span");

        labelElement.textContent = label;

        const valueElement =
            document.createElement("strong");

        valueElement.textContent = value;

        container.append(
            labelElement,
            valueElement
        );

        return container;

    }


    // Convert stored deadline into Berlin date/time fields

    function getBerlinDeadlineFields(deadline) {

        const formatter = new Intl.DateTimeFormat(
            "en-GB",
            {
                timeZone: "Europe/Berlin",
                year: "numeric",
                month: "2-digit",
                day: "2-digit",
                hour: "2-digit",
                minute: "2-digit",
                hourCycle: "h23"
            }
        );

        const parts = {};

        formatter.formatToParts(
            new Date(deadline)
        ).forEach(function (part) {

            parts[part.type] = part.value;

        });

        return {

            date:
                parts.year + "-" +
                parts.month + "-" +
                parts.day,

            time:
                parts.hour + ":" +
                parts.minute

        };

    }


    // Edit an existing assignment

    function editManagedAssignment(assignmentId) {

        refreshRecords();

        const assignment = assignments.find(
            function (item) {

                return item.id === assignmentId;

            }
        );

        if (!canManageAssignment(assignment)) {

            return;

        }


        if (getAssignmentSubmissions(assignmentId).length > 0) {

            showFeedback(

                actionFeedback,

                "This assignment contains student submissions " +
                "and cannot be modified.",

                "error"

            );

            return;

        }


        editingAssignmentId = assignment.id;

        formCourse.value = assignment.courseId;

        // Preserve existing course associations

        formCourse.disabled = true;

        formType.value =
            assignment.type || "Assignment";

        formTitle.value = assignment.title;

        formDescription.value = assignment.description;

        formInstructions.value = assignment.instructions;

        formMarks.value = assignment.maxMarks;

        formCoursework.checked =
            Boolean(assignment.courseworkId);


        const deadline = getBerlinDeadlineFields(
            assignment.deadline
        );

        formDate.value = deadline.date;

        formTime.value = deadline.time;


        document.getElementById(
            "managedAssignmentFormHeading"
        ).textContent = "Edit assignment";


        saveButton.textContent = "Save changes";

        formFeedback.hidden = true;


        document.getElementById(
            "assignmentManagementSection"
        ).scrollIntoView({

            behavior: "smooth",

            block: "start"

        });

    }


    // Save assignments and linked coursework records

    function persistAssignmentChanges(
        updatedAssignments,
        updatedCourses
    ) {

        const previousAssignments =
            localStorage.getItem("nordwestAssignments");

        const previousCourses =
            localStorage.getItem("nordwestCourses");

        try {

            saveAssignments(updatedAssignments);

            saveManagedCourses(updatedCourses);

        } catch (error) {

            // Attempt to restore previous records

            if (previousAssignments === null) {

                localStorage.removeItem(
                    "nordwestAssignments"
                );

            } else {

                localStorage.setItem(
                    "nordwestAssignments",
                    previousAssignments
                );

            }

            if (previousCourses === null) {

                localStorage.removeItem(
                    "nordwestCourses"
                );

            } else {

                localStorage.setItem(
                    "nordwestCourses",
                    previousCourses
                );

            }

            throw error;

        }

        assignments = updatedAssignments;

        courses = updatedCourses;

    }


    // Delete an assignment

    function deleteManagedAssignment(assignmentId) {

        refreshRecords();

        const assignment = assignments.find(
            function (item) {

                return item.id === assignmentId;

            }
        );

        if (!canManageAssignment(assignment)) {

            return;

        }


        const course = courses.find(function (item) {

            return item.id === assignment.courseId;

        });


        const completedCoursework = course.coursework.some(
            function (activity) {

                return activity.id === assignment.courseworkId &&
                    activity.completed === true;

            }
        );


        if (getAssignmentSubmissions(assignmentId).length > 0 ||
            completedCoursework) {

            showFeedback(

                actionFeedback,

                "This assignment contains academic records " +
                "and cannot be deleted.",

                "error"

            );

            return;

        }


        const confirmed = window.confirm(

            'Delete "' + assignment.title + '"?'

        );

        if (!confirmed) {

            return;

        }


        const updatedAssignments = assignments.filter(
            function (item) {

                return item.id !== assignmentId;

            }
        );


        const updatedCourses = courses.map(
            function (item) {

                if (item.id !== assignment.courseId) {

                    return item;

                }

                return {

                    ...item,

                    coursework: item.coursework.filter(
                        function (activity) {

                            return activity.id !==
                                assignment.courseworkId;

                        }
                    )

                };

            }
        );


        try {

            persistAssignmentChanges(
                updatedAssignments,
                updatedCourses
            );


            if (editingAssignmentId === assignmentId) {

                form.reset();

            }


            if (selectedAssignmentId === assignmentId) {

                submissionsPanel.hidden = true;

                selectedAssignmentId = null;

            }


            renderManagedAssignments();


            showFeedback(

                actionFeedback,

                "Assignment deleted successfully.",

                "success"

            );

        } catch (error) {

            showFeedback(

                actionFeedback,

                "Unable to delete the assignment.",

                "error"

            );

        }

    }


    // Create assignment card

    function createManagedAssignmentCard(assignment) {

        const status =
            getManagedAssignmentStatus(assignment);

        const received =
            getAssignmentSubmissions(assignment.id);

        const reviewed = received.filter(
            function (submission) {

                return submission.status === "reviewed";

            }
        ).length;


        const article =
            document.createElement("article");

        article.className =
            "managed-assignment-record " + status;


        const header =
            document.createElement("div");

        header.className =
            "managed-assignment-header";


        const courseLabel =
            document.createElement("span");

        courseLabel.className =
            "material-course-label";

        courseLabel.textContent =

            assignment.courseId + " · " +
            (assignment.type || "Assignment");


        const statusLabel =
            document.createElement("span");

        statusLabel.className =
            "status-label " + status;

        statusLabel.textContent = status === "open"

            ? "Open"

            : "Deadline passed";


        header.append(
            courseLabel,
            statusLabel
        );


        const title =
            document.createElement("h3");

        title.textContent = assignment.title;


        const description =
            document.createElement("p");

        description.className =
            "managed-assignment-description";

        description.textContent =
            assignment.description;


        article.append(
            header,
            title,
            description
        );


        if (assignment.courseworkId) {

            const courseworkLabel =
                document.createElement("span");

            courseworkLabel.className =
                "coursework-requirement-label";

            courseworkLabel.textContent =
                "Required coursework";

            article.appendChild(courseworkLabel);

        }


        const metadata =
            document.createElement("div");

        metadata.className =
            "managed-assignment-metadata";


        [

            "Deadline: " +
                formatAssignmentDate(assignment.deadline),

            "Maximum marks: " + assignment.maxMarks,

            assignment.lecturer

        ].forEach(function (value) {

            const element =
                document.createElement("span");

            element.textContent = value;

            metadata.appendChild(element);

        });


        const statistics =
            document.createElement("div");

        statistics.className =
            "managed-assignment-statistics";


        statistics.append(

            createAssignmentStat(
                "Received submissions",
                received.length
            ),

            createAssignmentStat(
                "Awaiting review",
                received.filter(function (submission) {

                    return submission.status ===
                        "awaiting-review";

                }).length
            ),

            createAssignmentStat(
                "Reviewed",
                reviewed
            )

        );


        const actions =
            document.createElement("div");

        actions.className =
            "managed-assignment-actions";


        const viewButton =
            document.createElement("button");

        viewButton.type = "button";

        viewButton.className = "service-button";

        viewButton.textContent = "View submissions";

        viewButton.addEventListener(
            "click",
            function () {

                openAssignmentSubmissions(
                    assignment.id
                );

            }
        );


        const editButton =
            document.createElement("button");

        editButton.type = "button";

        editButton.className = "outline-button";

        editButton.textContent = "Edit assignment";

        editButton.addEventListener(
            "click",
            function () {

                editManagedAssignment(assignment.id);

            }
        );


        const deleteButton =
            document.createElement("button");

        deleteButton.type = "button";

        deleteButton.className =
            "material-remove-button";

        deleteButton.textContent = "Delete assignment";

        deleteButton.addEventListener(
            "click",
            function () {

                deleteManagedAssignment(assignment.id);

            }
        );


        actions.append(
            viewButton,
            editButton,
            deleteButton
        );


        article.append(
            metadata,
            statistics,
            actions
        );

        return article;

    }


    // Search and filter assignments

    function renderManagedAssignments() {

        updateAssignmentStatistics();

        const searchTerm =
            searchInput.value.trim().toLowerCase();


        const filtered = getManagedAssignments().filter(
            function (assignment) {

                if (restrictedCourseRequested) {

                    return false;

                }

                const searchableText = [

                    assignment.title,

                    assignment.courseId,

                    assignment.description,

                    assignment.type || "Assignment"

                ].join(" ").toLowerCase();


                const matchesSearch =
                    searchableText.includes(searchTerm);


                const matchesCourse =
                    courseFilter.value === "all" ||
                    courseFilter.value === assignment.courseId;


                const matchesStatus =
                    statusFilter.value === "all" ||
                    statusFilter.value ===
                        getManagedAssignmentStatus(assignment);


                return matchesSearch &&
                    matchesCourse &&
                    matchesStatus;

            }
        );


        filtered.sort(function (first, second) {

            return new Date(first.deadline) -
                new Date(second.deadline);

        });


        assignmentList.replaceChildren();


        filtered.forEach(function (assignment) {

            assignmentList.appendChild(

                createManagedAssignmentCard(assignment)

            );

        });


        emptyState.hidden = filtered.length !== 0;


        document.getElementById(
            "managedAssignmentResultCount"
        ).textContent =

            "Showing " +
            filtered.length +
            " assignment(s).";

    }


    // Reset assignment form

    form.addEventListener(
        "reset",
        function () {

            editingAssignmentId = null;

            formCourse.disabled = false;

            document.getElementById(
                "managedAssignmentFormHeading"
            ).textContent = "Create an assignment";

            saveButton.textContent = "Create assignment";

            formFeedback.hidden = true;

        }
    );


    // Create or update an assignment

    form.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();

            refreshRecords();


            const courseId = formCourse.value;

            const type = formType.value;

            const title = formTitle.value.trim();

            const description =
                formDescription.value.trim();

            const instructions =
                formInstructions.value.trim();

            const maxMarks = Number(formMarks.value);

            const requiredCoursework =
                formCoursework.checked;


            const course = getAssignedCourses().find(
                function (item) {

                    return item.id === courseId;

                }
            );


            if (!course) {

                showFeedback(

                    formFeedback,

                    "Please select an authorised course.",

                    "error"

                );

                return;

            }


            if (!title || !description || !instructions ||
                !Number.isInteger(maxMarks) ||
                maxMarks < 1 || maxMarks > 100) {

                showFeedback(

                    formFeedback,

                    "Please complete all assessment fields correctly.",

                    "error"

                );

                return;

            }


            const deadline = getBerlinClassTimestamp(

                formDate.value,

                formTime.value

            );


            if (!Number.isFinite(deadline) ||
                deadline <= Date.now()) {

                showFeedback(

                    formFeedback,

                    "Please select a valid future submission deadline.",

                    "error"

                );

                return;

            }


            const existingAssignment = assignments.find(
                function (item) {

                    return item.id === editingAssignmentId;

                }
            );


            if (editingAssignmentId &&
                (!canManageAssignment(existingAssignment) ||
                 existingAssignment.courseId !== courseId ||
                 getAssignmentSubmissions(
                     editingAssignmentId
                 ).length > 0)) {

                showFeedback(

                    formFeedback,

                    "This assignment cannot be modified.",

                    "error"

                );

                return;

            }


            const duplicate = assignments.some(
                function (item) {

                    return item.courseId === courseId &&
                        item.id !== editingAssignmentId &&
                        item.title.toLowerCase() ===
                            title.toLowerCase();

                }
            );


            if (duplicate) {

                showFeedback(

                    formFeedback,

                    "An assignment with this title already exists " +
                    "for the selected course.",

                    "error"

                );

                return;

            }


            const previousCourseworkId =
                existingAssignment
                    ? existingAssignment.courseworkId
                    : null;


            const completedActivity = course.coursework.find(
                function (activity) {

                    return activity.id === previousCourseworkId &&
                        activity.completed === true;

                }
            );


            if (completedActivity) {

                showFeedback(

                    formFeedback,

                    "This assignment contains completed coursework " +
                    "and cannot be modified.",

                    "error"

                );

                return;

            }


            const assignmentId =
                editingAssignmentId || "ASG-" + Date.now();


            const courseworkId = requiredCoursework

                ? previousCourseworkId ||
                    courseId + "-CW-" + Date.now()

                : null;


            const updatedAssignment = {

                ...(existingAssignment || {}),

                id: assignmentId,

                courseId: courseId,

                courseworkId: courseworkId,

                lecturerId: currentUser.id,

                lecturer: "Prof. " + currentUser.name,

                title: title,

                type: type,

                description: description,

                instructions: instructions,

                deadline: new Date(deadline).toISOString(),

                maxMarks: maxMarks

            };


            const wasEditing =
                Boolean(editingAssignmentId);


            const updatedAssignments = wasEditing

                ? assignments.map(function (item) {

                    return item.id === editingAssignmentId

                        ? updatedAssignment

                        : item;

                })

                : [

                    updatedAssignment,

                    ...assignments

                ];


            // Synchronise required coursework

            const updatedCourses = courses.map(
                function (item) {

                    if (item.id !== courseId) {

                        return item;

                    }


                    const activities = item.coursework.filter(
                        function (activity) {

                            return activity.id !==
                                previousCourseworkId;

                        }
                    );


                    if (requiredCoursework) {

                        activities.push({

                            id: courseworkId,

                            title: title,

                            completed: false

                        });

                    }


                    return {

                        ...item,

                        coursework: activities

                    };

                }
            );


            try {

                persistAssignmentChanges(

                    updatedAssignments,

                    updatedCourses

                );


                form.reset();

                searchInput.value = "";

                courseFilter.value = "all";

                statusFilter.value = "all";

                restrictedCourseRequested = false;

                actionFeedback.hidden = true;


                renderManagedAssignments();


                if (selectedAssignmentId === assignmentId) {

                    openAssignmentSubmissions(assignmentId);

                }


                showFeedback(

                    formFeedback,

                    wasEditing

                        ? "Assignment updated successfully."

                        : "Assignment created successfully.",

                    "success"

                );

            } catch (error) {

                showFeedback(

                    formFeedback,

                    "Unable to save the assignment.",

                    "error"

                );

            }

        }
    );


    // Download a student submission

    function downloadLecturerSubmission(submissionId) {

        refreshRecords();

        const submission = submissions.find(
            function (item) {

                return item.id === submissionId;

            }
        );

        if (!submission) {

            return;

        }


        const assignment = assignments.find(
            function (item) {

                return item.id === submission.assignmentId;

            }
        );


        if (!canManageAssignment(assignment)) {

            return;

        }


        const link =
            document.createElement("a");

        link.download = submission.filename;


        let temporaryUrl = null;


        if (submission.dataUrl) {

            link.href = submission.dataUrl;

        } else {

            const file = new Blob(

                [submission.content || ""],

                { type: "text/plain" }

            );

            temporaryUrl = URL.createObjectURL(file);

            link.href = temporaryUrl;

        }


        document.body.appendChild(link);

        link.click();

        link.remove();


        if (temporaryUrl) {

            setTimeout(function () {

                URL.revokeObjectURL(temporaryUrl);

            }, 1000);

        }

    }


    // Create student submission card

    function createLecturerSubmissionCard(submission) {

        const article =
            document.createElement("article");

        article.className =
            "lecturer-submission-record";


        const header =
            document.createElement("div");

        header.className =
            "lecturer-submission-header";


        const studentName =
            document.createElement("h3");

        studentName.textContent =
            submission.studentName;


        const reviewed =
            submission.status === "reviewed";


        const status =
            document.createElement("span");

        status.className = reviewed

            ? "status-label reviewed"

            : "status-label awaiting-review";


        status.textContent = reviewed

            ? "Reviewed"

            : "Awaiting review";


        header.append(studentName, status);

        article.appendChild(header);


        [

            "Student number: " + submission.studentId,

            "Submission reference: " + submission.id,

            "Submitted: " +
                formatAssignmentDate(submission.submittedAt),

            "File: " + submission.filename

        ].forEach(function (value) {

            const paragraph =
                document.createElement("p");

            paragraph.textContent = value;

            article.appendChild(paragraph);

        });


        if (submission.comment) {

            const comment =
                document.createElement("div");

            comment.className =
                "lecturer-submission-comment";

            comment.textContent =

                "Student comment:\n" +

                submission.comment;

            article.appendChild(comment);

        }


        if (reviewed && submission.marks !== null) {

            const marks =
                document.createElement("p");

            marks.textContent =
                "Recorded marks: " + submission.marks;

            article.appendChild(marks);

        }


        if (reviewed && submission.feedback) {

            const feedback =
                document.createElement("p");

            feedback.textContent =

                "Lecturer feedback: " +

                submission.feedback;

            article.appendChild(feedback);

        }


        const actions =
            document.createElement("div");

        actions.className =
            "lecturer-submission-actions";


        const downloadButton =
            document.createElement("button");

        downloadButton.type = "button";

        downloadButton.className = "outline-button";

        downloadButton.textContent =
            "Download submission";

        downloadButton.addEventListener(
            "click",
            function () {

                downloadLecturerSubmission(
                    submission.id
                );

            }
        );


        const markingLink =
            document.createElement("a");

        markingLink.className = "service-button";

        markingLink.textContent = reviewed

            ? "View marking record"

            : "Review submission";


        markingLink.href =

            "../gradeMyStudent/marking.html?submission=" +

            encodeURIComponent(submission.id);


        actions.append(
            downloadButton,
            markingLink
        );


        article.appendChild(actions);

        return article;

    }


    // Open assignment submissions

    function openAssignmentSubmissions(assignmentId) {

        refreshRecords();

        const assignment = assignments.find(
            function (item) {

                return item.id === assignmentId;

            }
        );


        if (!canManageAssignment(assignment)) {

            return;

        }


        selectedAssignmentId = assignmentId;

        submissionsPanel.hidden = false;


        document.getElementById(
            "submissionPanelCourse"
        ).textContent = assignment.courseId;


        document.getElementById(
            "submissionPanelTitle"
        ).textContent = assignment.title;


        const received =
            getAssignmentSubmissions(assignmentId);


        document.getElementById(
            "submissionPanelSummary"
        ).textContent =

            received.length +

            " student submission(s) received.";


        const submissionList =
            document.getElementById(
                "lecturerSubmissionList"
            );


        submissionList.replaceChildren();


        received.forEach(function (submission) {

            submissionList.appendChild(

                createLecturerSubmissionCard(submission)

            );

        });


        document.getElementById(
            "lecturerSubmissionEmptyState"
        ).hidden = received.length !== 0;


        submissionsPanel.scrollIntoView({

            behavior: "smooth",

            block: "start"

        });

    }


    // Search and filter events

    searchInput.addEventListener(
        "input",
        renderManagedAssignments
    );


    statusFilter.addEventListener(
        "change",
        renderManagedAssignments
    );


    courseFilter.addEventListener(
        "change",
        function () {

            restrictedCourseRequested = false;

            actionFeedback.hidden = true;

            renderManagedAssignments();

        }
    );


    document.getElementById(
        "resetManagedAssignmentFilters"
    ).addEventListener(
        "click",
        function () {

            searchInput.value = "";

            courseFilter.value = "all";

            statusFilter.value = "all";

            restrictedCourseRequested = false;

            actionFeedback.hidden = true;

            renderManagedAssignments();

        }
    );


    document.getElementById(
        "closeAssignmentSubmissions"
    ).addEventListener(
        "click",
        function () {

            submissionsPanel.hidden = true;

            selectedAssignmentId = null;

        }
    );


    // Initial page display

    renderManagedAssignments();

}

// =========================================
// 18. Examination registration
// =========================================


// Fictional examination records

const defaultExams = [

    {
        id: "EXM001",
        courseId: "BUS101",
        lecturerId: "NBS-L001",
        lecturer: "Prof. Anna Müller",
        title: "Business Management Examination",
        description:
            "Assessment of management principles, " +
            "organisational structures and business operations.",
        date: "2027-02-05",
        time: "10:00",
        duration: 90,
        maxMarks: 100,
        registrationDeadline:
            "2027-02-01T23:59:00+01:00",
        published: true,
        cancelled: false,
        questions: []
    },

    {
        id: "EXM002",
        courseId: "DIG102",
        lecturerId: "NBS-L001",
        lecturer: "Prof. Anna Müller",
        title: "Digital Transformation Examination",
        description:
            "Assessment of digital business models, " +
            "emerging technologies and organisational transformation.",
        date: "2027-02-08",
        time: "10:00",
        duration: 90,
        maxMarks: 100,
        registrationDeadline:
            "2027-02-04T23:59:00+01:00",
        published: true,
        cancelled: false,
        questions: []
    },

    {
        id: "EXM003",
        courseId: "FIN103",
        lecturerId: "NBS-L001",
        lecturer: "Prof. Anna Müller",
        title: "Financial Management Examination",
        description:
            "Assessment of financial planning, " +
            "budgeting and investment decisions.",
        date: "2027-02-10",
        time: "11:00",
        duration: 120,
        maxMarks: 100,
        registrationDeadline:
            "2027-02-06T23:59:00+01:00",
        published: true,
        cancelled: false,
        questions: []
    }

];


// Retrieve shared examination records

function getExams() {

    try {

        const saved = JSON.parse(
            localStorage.getItem("nordwestExams") ||
            "null"
        );

        if (Array.isArray(saved)) {

            return saved;

        }

    } catch (error) {

        console.warn("Unable to retrieve examinations.");

    }

    return JSON.parse(
        JSON.stringify(defaultExams)
    );

}


// Save examination records

function saveExams(exams) {

    localStorage.setItem(
        "nordwestExams",
        JSON.stringify(exams)
    );

}


// Retrieve examination registrations

function getExamRegistrations() {

    try {

        const saved = JSON.parse(
            localStorage.getItem(
                "nordwestExamRegistrations"
            ) || "null"
        );

        if (Array.isArray(saved)) {

            return saved;

        }

    } catch (error) {

        console.warn(
            "Unable to retrieve examination registrations."
        );

    }

    return [];

}


// Save examination registrations

function saveExamRegistrations(registrations) {

    localStorage.setItem(
        "nordwestExamRegistrations",
        JSON.stringify(registrations)
    );

}


// Calculate examination eligibility

function getExamEligibility(studentId, courseId) {

    const course = getCourses().find(
        function (item) {

            return item.id === courseId;

        }
    );


    if (!course ||
        !Array.isArray(course.enrolledStudents) ||
        !course.enrolledStudents.includes(studentId)) {

        return {

            eligible: false,

            reason: "You are not enrolled in this course.",

            total: 0,

            completed: 0,

            percentage: 0,

            outstanding: []

        };

    }


    // Missing coursework data must not imply completion

    if (!Array.isArray(course.coursework) ||
        course.coursework.length === 0) {

        return {

            eligible: false,

            reason:
                "Coursework requirements have not been configured.",

            total: 0,

            completed: 0,

            percentage: 0,

            outstanding: []

        };

    }


    const total = course.coursework.length;

    const completed = course.coursework.filter(
        function (activity) {

            return activity.completed === true;

        }
    ).length;


    const outstanding = course.coursework.filter(
        function (activity) {

            return activity.completed !== true;

        }
    );


    const eligible = completed === total;


    return {

        eligible: eligible,

        reason: eligible

            ? "All required coursework has been completed."

            : "Complete all required coursework before registering.",

        total: total,

        completed: completed,

        percentage: Math.round(
            completed / total * 100
        ),

        outstanding: outstanding

    };

}


// Format examination date

function formatExamDate(exam) {

    const timestamp = getBerlinClassTimestamp(
        exam.date,
        exam.time
    );

    if (!Number.isFinite(timestamp)) {

        return "Date unavailable";

    }

    return new Date(timestamp).toLocaleString(
        "en-GB",
        {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            timeZone: "Europe/Berlin",
            timeZoneName: "short"
        }
    );

}


// Check whether registration remains open

function isExamRegistrationOpen(exam) {

    const deadline = new Date(
        exam.registrationDeadline
    ).getTime();

    const examStart = getBerlinClassTimestamp(
        exam.date,
        exam.time
    );

    return exam.published === true &&
        exam.cancelled !== true &&
        Number.isFinite(deadline) &&
        Number.isFinite(examStart) &&
        Date.now() <= deadline &&
        Date.now() < examStart;

}


// Retrieve active registration

function getActiveExamRegistration(studentId, examId) {

    return getExamRegistrations().find(
        function (registration) {

            return registration.studentId === studentId &&
                registration.examId === examId &&
                registration.status === "confirmed";

        }
    );

}


// Initialise registration page

document.addEventListener(
    "DOMContentLoaded",
    function () {

        if (!document.getElementById(
            "examRegistrationList"
        )) {

            return;

        }

        const currentUser = getCurrentUser();

        if (!currentUser ||
            currentUser.role !== "student") {

            return;

        }

        initialiseExamRegistration(currentUser);

    }
);


function initialiseExamRegistration(currentUser) {

    let exams = getExams();

    let courses = getStudentCourses(currentUser.id);

    let registrations = getExamRegistrations();

    let restrictedCourseRequested = false;

    let requestedCourseFilter = null;


    const examList =
        document.getElementById("examRegistrationList");

    const searchInput =
        document.getElementById("examRegistrationSearch");

    const statusFilter =
        document.getElementById("examEligibilityFilter");

    const feedback =
        document.getElementById("examRegistrationFeedback");

    const emptyState =
        document.getElementById("examRegistrationEmptyState");

    const confirmationPanel =
        document.getElementById("examConfirmationPanel");


    // Refresh academic records

    function refreshExamRecords() {

        exams = getExams();

        courses = getStudentCourses(currentUser.id);

        registrations = getExamRegistrations();

    }


    // Feedback helper

    function showExamFeedback(message, type) {

        feedback.textContent = message;

        feedback.className =
            "feedback-message " + type;

        feedback.hidden = false;

    }


    // Check course access

    function canAccessExam(exam) {

        return exam &&
            exam.published === true &&
            exam.cancelled !== true &&
            courses.some(function (course) {

                return course.id === exam.courseId;

            });

    }


    // Retrieve available examinations

    function getAccessibleExams() {

        return exams.filter(canAccessExam);

    }


    // Handle direct course links

    const requestedCourse = new URLSearchParams(
        window.location.search
    ).get("course");


    if (requestedCourse) {

        const allowed = courses.some(
            function (course) {

                return course.id === requestedCourse;

            }
        );

        if (allowed) {

            requestedCourseFilter = requestedCourse;

        } else {

            restrictedCourseRequested = true;

            showExamFeedback(

                "You do not have access to the requested course.",

                "error"

            );

        }

    }


    // Find existing registration

    function findRegistration(examId) {

        return registrations.find(
            function (registration) {

                return registration.examId === examId &&
                    registration.studentId === currentUser.id &&
                    registration.status === "confirmed";

            }
        );

    }


    // Determine examination status

    function getRegistrationStatus(exam) {

        if (findRegistration(exam.id)) {

            return "registered";

        }

        if (!isExamRegistrationOpen(exam)) {

            return "closed";

        }

        const eligibility = getExamEligibility(
            currentUser.id,
            exam.courseId
        );

        return eligibility.eligible

            ? "eligible"

            : "ineligible";

    }


    const statusNames = {

        eligible: "Eligible",

        ineligible: "Not eligible",

        registered: "Registered",

        closed: "Registration closed"

    };


    // Update examination statistics

    function updateExamStatistics() {

        const accessibleExams = getAccessibleExams();


        document.getElementById(
            "availableExamCount"
        ).textContent = accessibleExams.length;


        document.getElementById(
            "eligibleExamCount"
        ).textContent = accessibleExams.filter(
            function (exam) {

                return getRegistrationStatus(exam) ===
                    "eligible";

            }
        ).length;


        document.getElementById(
            "ineligibleExamCount"
        ).textContent = accessibleExams.filter(
            function (exam) {

                return !getExamEligibility(
                    currentUser.id,
                    exam.courseId
                ).eligible;

            }
        ).length;


        document.getElementById(
            "registeredExamCount"
        ).textContent = accessibleExams.filter(
            function (exam) {

                return getRegistrationStatus(exam) ===
                    "registered";

            }
        ).length;

    }


    // Display registration confirmation

    function showRegistrationConfirmation(exam, registration) {

        document.getElementById(
            "examReceiptReference"
        ).textContent = registration.id;


        document.getElementById(
            "examReceiptStudent"
        ).textContent =

            currentUser.name + " (" +
            currentUser.id + ")";


        document.getElementById(
            "examReceiptTitle"
        ).textContent = exam.title;


        document.getElementById(
            "examReceiptDate"
        ).textContent = formatExamDate(exam);


        document.getElementById(
            "examReceiptRegistered"
        ).textContent = formatAssignmentDate(
            registration.registeredAt
        );


        confirmationPanel.hidden = false;


        confirmationPanel.scrollIntoView({

            behavior: "smooth",

            block: "start"

        });

    }


    // Register for an examination

    function registerForExam(examId) {

        refreshExamRecords();


        const exam = exams.find(
            function (item) {

                return item.id === examId;

            }
        );


        if (!canAccessExam(exam)) {

            showExamFeedback(

                "You do not have access to this examination.",

                "error"

            );

            return;

        }


        if (findRegistration(examId)) {

            showExamFeedback(

                "You are already registered for this examination.",

                "error"

            );

            return;

        }


        const eligibility = getExamEligibility(
            currentUser.id,
            exam.courseId
        );


        if (!eligibility.eligible) {

            showExamFeedback(

                eligibility.reason,

                "error"

            );

            return;

        }


        if (!isExamRegistrationOpen(exam)) {

            showExamFeedback(

                "Registration for this examination is closed.",

                "error"

            );

            return;

        }


        const confirmed = window.confirm(

            'Register for "' + exam.title + '"?\n\n' +

            "Examination date: " + formatExamDate(exam)

        );


        if (!confirmed) {

            return;

        }


        // Recheck records before saving

        refreshExamRecords();

        const latestExam = exams.find(
            function (item) {

                return item.id === examId;

            }
        );


        if (!canAccessExam(latestExam) ||
            !isExamRegistrationOpen(latestExam) ||
            findRegistration(examId) ||
            !getExamEligibility(
                currentUser.id,
                latestExam.courseId
            ).eligible) {

            showExamFeedback(

                "Registration requirements have changed. " +
                "Please refresh and try again.",

                "error"

            );

            renderExamRegistrations();

            return;

        }


        const registration = {

            id: "REG-" + Date.now(),

            examId: latestExam.id,

            courseId: latestExam.courseId,

            studentId: currentUser.id,

            studentName: currentUser.name,

            registeredAt: new Date().toISOString(),

            status: "confirmed"

        };


        const updatedRegistrations = [

            registration,

            ...registrations

        ];


        try {

            saveExamRegistrations(
                updatedRegistrations
            );

            registrations = updatedRegistrations;

            statusFilter.value = "all";

            renderExamRegistrations();


            showExamFeedback(

                "Examination registration successful.",

                "success"

            );


            showRegistrationConfirmation(
                latestExam,
                registration
            );

        } catch (error) {

            showExamFeedback(

                "Unable to save examination registration.",

                "error"

            );

        }

    }


    // Cancel examination registration

    function cancelExamRegistration(examId) {

                const hasExamActivity =
            getExamAttempts().some(attempt =>
                attempt.examId === examId &&
                attempt.studentId === currentUser.id
            ) ||
            getExamSubmissions().some(submission =>
                submission.examId === examId &&
                submission.studentId === currentUser.id
            );

        if (hasExamActivity) {
            showExamFeedback(
                "Registration cannot be cancelled after an examination has been started or submitted.",
                "error"
            );
            return;
        }

        refreshExamRecords();


        const exam = exams.find(
            function (item) {

                return item.id === examId;

            }
        );


        const registration = findRegistration(examId);


        if (!canAccessExam(exam) || !registration) {

            return;

        }


        if (!isExamRegistrationOpen(exam)) {

            showExamFeedback(

                "The registration cancellation deadline has passed.",

                "error"

            );

            return;

        }


        const confirmed = window.confirm(

            'Cancel your registration for "' +

            exam.title + '"?'

        );


        if (!confirmed) {

            return;

        }


        refreshExamRecords();

        const latestExam = exams.find(
            function (item) {

                return item.id === examId;

            }
        );


        if (!canAccessExam(latestExam) ||
            !isExamRegistrationOpen(latestExam) ||
            !findRegistration(examId) ||
            findRegistration(examId).id !== registration.id) {

            showExamFeedback(

                "This registration can no longer be cancelled.",

                "error"

            );

            return;

        }


        const updatedRegistrations = registrations.map(
            function (item) {

                if (item.id !== registration.id) {

                    return item;

                }

                return {

                    ...item,

                    status: "cancelled",

                    cancelledAt: new Date().toISOString()

                };

            }
        );


        try {

            saveExamRegistrations(
                updatedRegistrations
            );

            registrations = updatedRegistrations;

            confirmationPanel.hidden = true;

            statusFilter.value = "all";

            renderExamRegistrations();


            showExamFeedback(

                "Examination registration cancelled successfully.",

                "success"

            );

        } catch (error) {

            showExamFeedback(

                "Unable to cancel examination registration.",

                "error"

            );

        }

    }


    // Create examination detail

    function createExamDetail(label, value) {

        const container =
            document.createElement("div");

        container.className =
            "exam-registration-detail";


        const labelElement =
            document.createElement("span");

        labelElement.textContent = label;


        const valueElement =
            document.createElement("strong");

        valueElement.textContent = value;


        container.append(
            labelElement,
            valueElement
        );

        return container;

    }


    // Create coursework eligibility panel

    function createCourseworkPanel(exam) {

        const eligibility = getExamEligibility(
            currentUser.id,
            exam.courseId
        );


        const course = courses.find(
            function (item) {

                return item.id === exam.courseId;

            }
        );


        const panel =
            document.createElement("div");

        panel.className = "exam-coursework-panel";


        const heading =
            document.createElement("h4");

        heading.textContent = "Coursework requirements";


        const progressText =
            document.createElement("p");

        progressText.textContent =

            eligibility.completed + " of " +

            eligibility.total + " completed (" +

            eligibility.percentage + "%)";


        const progress =
            document.createElement("progress");

        progress.max = 100;

        progress.value = eligibility.percentage;

        progress.setAttribute(

            "aria-label",

            "Required coursework completion"

        );


        const list =
            document.createElement("ul");

        list.className = "exam-coursework-list";


        const activities = course &&
            Array.isArray(course.coursework)

            ? course.coursework

            : [];


        activities.forEach(function (activity) {

            const item =
                document.createElement("li");


            const completed =
                activity.completed === true;


            item.className = completed

                ? "completed"

                : "incomplete";


            item.textContent =

                (completed ? "✓ " : "○ ") +

                activity.title +

                (completed

                    ? " — Completed"

                    : " — Outstanding");


            list.appendChild(item);

        });


        const reason =
            document.createElement("p");

        reason.textContent = eligibility.reason;

        reason.style.fontWeight = "600";

        reason.style.color = eligibility.eligible

            ? "#21663c"

            : "#b42318";


        panel.append(

            heading,

            progressText,

            progress,

            list,

            reason

        );

        return panel;

    }


    // Create examination registration card

    function createExamRegistrationCard(exam) {

        const status = getRegistrationStatus(exam);

        const eligibility = getExamEligibility(
            currentUser.id,
            exam.courseId
        );


        const article =
            document.createElement("article");

        article.className =

            "exam-registration-record " + status;


        const header =
            document.createElement("div");

        header.className = "exam-registration-header";


        const courseLabel =
            document.createElement("span");

        courseLabel.className = "material-course-label";

        courseLabel.textContent = exam.courseId;


        const statusLabel =
            document.createElement("span");

        statusLabel.className =

            "status-label " + status;

        statusLabel.textContent = statusNames[status];


        header.append(
            courseLabel,
            statusLabel
        );


        const title =
            document.createElement("h3");

        title.textContent = exam.title;


        const description =
            document.createElement("p");

        description.className =
            "exam-registration-description";

        description.textContent = exam.description;


        const metadata =
            document.createElement("div");

        metadata.className =
            "exam-registration-metadata";


        metadata.append(

            createExamDetail(

                "Examination date",

                formatExamDate(exam)

            ),

            createExamDetail(

                "Registration deadline",

                formatAssignmentDate(
                    exam.registrationDeadline
                )

            ),

            createExamDetail(

                "Duration",

                exam.duration + " minutes"

            ),

            createExamDetail(

                "Maximum marks",

                exam.maxMarks

            )

        );


        const actions =
            document.createElement("div");

        actions.className =
            "exam-registration-actions";


        // Eligible student

        if (status === "eligible") {

            const registerButton =
                document.createElement("button");

            registerButton.type = "button";

            registerButton.className = "service-button";

            registerButton.textContent =
                "Register for examination";


            registerButton.addEventListener(
                "click",
                function () {

                    registerForExam(exam.id);

                }
            );


            actions.appendChild(registerButton);

        }


        // Registered student

        else if (status === "registered") {

            const receiptButton =
                document.createElement("button");

            receiptButton.type = "button";

            receiptButton.className = "service-button";

            receiptButton.textContent =
                "View confirmation";


            receiptButton.addEventListener(
                "click",
                function () {

                    refreshExamRecords();

                    const registration =
                        findRegistration(exam.id);

                    const latestExam = exams.find(
                        function (item) {

                            return item.id === exam.id;

                        }
                    );

                    if (registration &&
                        canAccessExam(latestExam)) {

                        showRegistrationConfirmation(

                            latestExam,

                            registration

                        );

                    }

                }
            );


            actions.appendChild(receiptButton);


            if (isExamRegistrationOpen(exam)) {

                const cancelButton =
                    document.createElement("button");

                cancelButton.type = "button";

                cancelButton.className =
                    "material-remove-button";

                cancelButton.textContent =
                    "Cancel registration";


                cancelButton.addEventListener(
                    "click",
                    function () {

                        cancelExamRegistration(exam.id);

                    }
                );


                actions.appendChild(cancelButton);

            }


            if (!eligibility.eligible) {

                const warning =
                    document.createElement("p");

                warning.className =
                    "feedback-message error";

                warning.textContent =

                    "Your coursework eligibility has changed. " +

                    "Contact academic administration before " +

                    "attempting this examination.";


                actions.appendChild(warning);

            }

        }


        // Ineligible or closed registration

        else {

            const disabledButton =
                document.createElement("button");

            disabledButton.type = "button";

            disabledButton.disabled = true;

            disabledButton.className =
                "exam-registration-disabled";

            disabledButton.textContent =

                status === "closed"

                    ? "Registration closed"

                    : "Registration unavailable";


            actions.appendChild(disabledButton);


            if (status === "ineligible") {

                const courseworkLink =
                    document.createElement("a");

                courseworkLink.className = "outline-button";

                courseworkLink.textContent =
                    "Review coursework";


                courseworkLink.href =

                    "../teachMyStudent/courses.html";


                actions.appendChild(courseworkLink);

            }

        }


        article.append(

            header,

            title,

            description,

            metadata,

            createCourseworkPanel(exam),

            actions

        );


        return article;

    }


    // Render and filter examinations

    function renderExamRegistrations() {

        updateExamStatistics();


        const searchTerm =
            searchInput.value.trim().toLowerCase();


        const filtered = getAccessibleExams().filter(
            function (exam) {

                if (restrictedCourseRequested) {

                    return false;

                }


                if (requestedCourseFilter &&
                    exam.courseId !== requestedCourseFilter) {

                    return false;

                }


                const searchableText = [

                    exam.title,

                    exam.courseId,

                    exam.description

                ].join(" ").toLowerCase();


                const matchesSearch =
                    searchableText.includes(searchTerm);


                const matchesStatus =
                    statusFilter.value === "all" ||

                    statusFilter.value ===
                        getRegistrationStatus(exam);


                return matchesSearch && matchesStatus;

            }
        );


        filtered.sort(function (first, second) {

            return getBerlinClassTimestamp(

                first.date,

                first.time

            ) - getBerlinClassTimestamp(

                second.date,

                second.time

            );

        });


        examList.replaceChildren();


        filtered.forEach(function (exam) {

            examList.appendChild(

                createExamRegistrationCard(exam)

            );

        });


        emptyState.hidden = filtered.length !== 0;


        document.getElementById(
            "examRegistrationResultCount"
        ).textContent =

            "Showing " +

            filtered.length +

            " examination(s).";

    }


    // Search and filter events

    searchInput.addEventListener(
        "input",
        renderExamRegistrations
    );


    statusFilter.addEventListener(
        "change",
        renderExamRegistrations
    );


    document.getElementById(
        "resetExamRegistrationFilters"
    ).addEventListener(
        "click",
        function () {

            searchInput.value = "";

            statusFilter.value = "all";

            restrictedCourseRequested = false;

            requestedCourseFilter = null;

            feedback.hidden = true;

            renderExamRegistrations();

        }
    );


    document.getElementById(
        "closeExamConfirmation"
    ).addEventListener(
        "click",
        function () {

            confirmationPanel.hidden = true;

        }
    );


    document.getElementById(
        "printExamConfirmation"
    ).addEventListener(
        "click",
        function () {

            document.body.classList.add(
                "print-exam-confirmation"
            );

            window.print();

        }
    );


    window.addEventListener(
        "afterprint",
        function () {

            document.body.classList.remove(
                "print-exam-confirmation"
            );

        }
    );


    // Initial page display

    renderExamRegistrations();


    // Refresh time-dependent registration status

    setInterval(function () {

        refreshExamRecords();

        renderExamRegistrations();

    }, 60000);

}

// =========================================
// 19. Student examination portal
// =========================================


// Explicit academic demonstration setting

const prototypeExamMode = true;


// Demonstration examination questions

const demonstrationExamQuestions = {

    EXM001: [

        {
            id: "BUS-Q01",
            type: "multiple-choice",
            prompt:
                "Which management function involves setting " +
                "organisational objectives?",
            options: [
                "Planning",
                "Controlling",
                "Recruitment",
                "Accounting"
            ],
            correctAnswer: "Planning",
            marks: 20
        },

        {
            id: "BUS-Q02",
            type: "yes-no",
            prompt:
                "Does organising involve allocating resources " +
                "and responsibilities?",
            options: ["Yes", "No"],
            correctAnswer: "Yes",
            marks: 20
        },

        {
            id: "BUS-Q03",
            type: "mathematical",
            prompt:
                "A business earns €20,000 in revenue and " +
                "incurs €12,000 in expenses.\n\n" +
                "Calculate its profit in euros.",
            correctAnswer: 8000,
            tolerance: 0.01,
            marks: 20
        },

        {
            id: "BUS-Q04",
            type: "essay",
            prompt:
                "Explain how planning, organising, leading " +
                "and controlling contribute to organisational success.",
            marks: 40
        }

    ],

    EXM002: [

        {
            id: "DIG-Q01",
            type: "multiple-choice",
            prompt:
                "Which statement best describes digital transformation?",
            options: [
                "Replacing all employees with machines",
                "Using digital technologies to improve business processes and value creation",
                "Purchasing new computers without changing business processes",
                "Removing all traditional communication methods"
            ],
            correctAnswer:
                "Using digital technologies to improve business processes and value creation",
            marks: 20
        },

        {
            id: "DIG-Q02",
            type: "yes-no",
            prompt:
                "Can cloud computing improve organisational " +
                "scalability and flexibility?",
            options: ["Yes", "No"],
            correctAnswer: "Yes",
            marks: 15
        },

        {
            id: "DIG-Q03",
            type: "mathematical",
            prompt:
                "A company reduces its monthly operational costs " +
                "from €10,000 to €7,500 after implementing " +
                "a digital solution.\n\n" +
                "Calculate the percentage reduction in costs.\n\n" +
                "Percentage reduction = " +
                "((Original cost − New cost) ÷ Original cost) × 100",
            correctAnswer: 25,
            tolerance: 0.01,
            marks: 20
        },

        {
            id: "DIG-Q04",
            type: "multiple-choice",
            prompt:
                "Which of the following is an important " +
                "consideration during digital transformation?",
            options: [
                "Ignoring employee training",
                "Avoiding information security",
                "Managing organisational change",
                "Removing all customer feedback"
            ],
            correctAnswer:
                "Managing organisational change",
            marks: 15
        },

        {
            id: "DIG-Q05",
            type: "essay",
            prompt:
                "Discuss two benefits and two challenges of " +
                "digital transformation in a modern organisation. " +
                "Explain how management can address these challenges.",
            marks: 30
        }

    ],

    EXM003: [

        {
            id: "FIN-Q01",
            type: "multiple-choice",
            prompt:
                "What is the primary purpose of a business budget?",
            options: [
                "To plan and control financial resources",
                "To eliminate all financial records",
                "To avoid financial planning",
                "To increase expenses without monitoring"
            ],
            correctAnswer:
                "To plan and control financial resources",
            marks: 20
        },

        {
            id: "FIN-Q02",
            type: "yes-no",
            prompt:
                "Can financial forecasting support business decisions?",
            options: ["Yes", "No"],
            correctAnswer: "Yes",
            marks: 20
        },

        {
            id: "FIN-Q03",
            type: "mathematical",
            prompt:
                "Calculate 10% of an investment of €5,000.",
            correctAnswer: 500,
            tolerance: 0.01,
            marks: 20
        },

        {
            id: "FIN-Q04",
            type: "essay",
            prompt:
                "Explain the importance of financial planning " +
                "and budgeting in a business organisation.",
            marks: 40
        }

    ]

};


// Retrieve configured examination questions


function getExamQuestions(exam) {

    if (Array.isArray(exam.questions) &&

        (
            exam.questions.length > 0 ||

            exam.customQuestionsConfigured === true
        )) {

        return JSON.parse(
            JSON.stringify(exam.questions)
        );

    }

    if (prototypeExamMode &&
        demonstrationExamQuestions[exam.id]) {

        return JSON.parse(
            JSON.stringify(
                demonstrationExamQuestions[exam.id]
            )
        );

    }

    return [];

}



// Retrieve examination attempts

function getExamAttempts() {

    try {

        const saved = JSON.parse(
            localStorage.getItem(
                "nordwestExamAttempts"
            ) || "null"
        );

        if (Array.isArray(saved)) {

            return saved;

        }

    } catch (error) {

        console.warn(
            "Unable to retrieve examination attempts."
        );

    }

    return [];

}


// Save examination attempts

function saveExamAttempts(attempts) {

    localStorage.setItem(
        "nordwestExamAttempts",
        JSON.stringify(attempts)
    );

}


// Retrieve submitted examinations

function getExamSubmissions() {

    try {

        const saved = JSON.parse(
            localStorage.getItem(
                "nordwestExamSubmissions"
            ) || "null"
        );

        if (Array.isArray(saved)) {

            return saved;

        }

    } catch (error) {

        console.warn(
            "Unable to retrieve examination submissions."
        );

    }

    return [];

}


// Save submitted examinations

function saveExamSubmissions(submissions) {

    localStorage.setItem(
        "nordwestExamSubmissions",
        JSON.stringify(submissions)
    );

}


// Validate examination question configuration

function validateExamQuestions(questions, maxMarks) {

    if (!Array.isArray(questions) ||
        questions.length === 0) {

        return false;

    }

    const ids = new Set();

    let totalMarks = 0;

    for (const question of questions) {

        if (!question.id ||
            ids.has(question.id) ||
            typeof question.prompt !== "string" ||
            !question.prompt.trim() ||
            !Number.isFinite(question.marks) ||
            question.marks <= 0) {

            return false;

        }

        ids.add(question.id);

        totalMarks += question.marks;


        if (question.type === "multiple-choice" ||
            question.type === "yes-no") {

            if (!Array.isArray(question.options) ||
                question.options.length < 2 ||
                !question.options.every(
                    option => typeof option === "string" &&
                        option.trim()
                ) ||
                new Set(question.options).size !==
                    question.options.length ||
                !question.options.includes(
                    question.correctAnswer
                )) {

                return false;

            }

            if (question.type === "yes-no" &&
                (
                    question.options.length !== 2 ||
                    !question.options.includes("Yes") ||
                    !question.options.includes("No")
                )) {

                return false;

            }

        } else if (question.type === "mathematical") {

            if (!Number.isFinite(
                question.correctAnswer
            ) ||
                (
                    question.tolerance !== undefined &&
                    (
                        !Number.isFinite(question.tolerance) ||
                        question.tolerance < 0
                    )
                )) {

                return false;

            }

        } else if (question.type !== "essay") {

            return false;

        }

    }

    return totalMarks === maxMarks;

}


// Determine whether an answer has been provided

function hasExamAnswer(answer) {

    return answer !== undefined &&
        answer !== null &&
        String(answer).trim() !== "";

}


// Automatic objective marking

function automaticallyMarkExam(questions, answers) {

    let objectiveMarks = 0;

    let objectiveMaxMarks = 0;

    let manualMaxMarks = 0;

    const questionResults = [];


    questions.forEach(function (question) {

        const answer = answers[question.id];

        let awardedMarks = null;

        let markingStatus = "manual-review";


        if (question.type === "essay") {

            manualMaxMarks += question.marks;

        } else {

            objectiveMaxMarks += question.marks;

            let correct = false;


            if (hasExamAnswer(answer)) {

                if (question.type === "mathematical") {

                    const numericAnswer =
                        Number(answer);

                    const tolerance =
                        question.tolerance ?? 0.01;

                    correct = Number.isFinite(
                        numericAnswer
                    ) &&
                        Math.abs(
                            numericAnswer -
                            question.correctAnswer
                        ) <= tolerance;

                } else {

                    correct =
                        answer === question.correctAnswer;

                }

            }


            awardedMarks = correct

                ? question.marks

                : 0;

            objectiveMarks += awardedMarks;

            markingStatus = "automatically-marked";

        }


        questionResults.push({

            questionId: question.id,

            type: question.type,

            answer: answer ?? "",

            maxMarks: question.marks,

            awardedMarks: awardedMarks,

            markingStatus: markingStatus

        });

    });


    return {

        objectiveMarks: objectiveMarks,

        objectiveMaxMarks: objectiveMaxMarks,

        manualMaxMarks: manualMaxMarks,

        questionResults: questionResults

    };

}


// Initialise examination portal

document.addEventListener(
    "DOMContentLoaded",
    function () {

        if (!document.getElementById(
            "registeredExaminationList"
        )) {

            return;

        }

        const currentUser = getCurrentUser();

        if (!currentUser ||
            currentUser.role !== "student") {

            return;

        }

        initialiseExaminationPortal(currentUser);

    }
);


function initialiseExaminationPortal(currentUser) {

    let selectedExamId = null;

    let activeAttempt = null;

    let currentQuestionIndex = 0;

    let countdownInterval = null;


    const examList =
        document.getElementById(
            "registeredExaminationList"
        );

    const feedback =
        document.getElementById("examPortalFeedback");

    const instructionsPanel =
        document.getElementById(
            "examInstructionsPanel"
        );

    const activePanel =
        document.getElementById(
            "activeExaminationPanel"
        );

    const receiptPanel =
        document.getElementById(
            "examSubmissionReceiptPanel"
        );

    const answerContainer =
        document.getElementById(
            "examAnswerContainer"
        );

    const autosaveStatus =
        document.getElementById(
            "examAutosaveStatus"
        );


    function showFeedback(message, type) {

        feedback.textContent = message;

        feedback.className =
            "feedback-message " + type;

        feedback.hidden = false;

    }


    // Retrieve current student's submitted examination

    function findSubmission(examId) {

        return getExamSubmissions().find(
            function (submission) {

                return submission.examId === examId &&
                    submission.studentId === currentUser.id;

            }
        );

    }


    // Retrieve current student's active attempt

    function findAttempt(examId) {

        return getExamAttempts().find(
            function (attempt) {

                return attempt.examId === examId &&
                    attempt.studentId === currentUser.id &&
                    attempt.status === "in-progress";

            }
        );

    }


    // Check examination access

    function getAccessReason(exam) {

        if (!exam ||
            exam.published !== true ||
            exam.cancelled === true) {

            return "This examination is unavailable.";

        }


        if (!getActiveExamRegistration(
            currentUser.id,
            exam.id
        )) {

            return "A confirmed examination registration is required.";

        }


        const eligibility = getExamEligibility(
            currentUser.id,
            exam.courseId
        );


        if (!eligibility.eligible) {

            return eligibility.reason;

        }


        const questions = getExamQuestions(exam);


        if (!validateExamQuestions(
            questions,
            exam.maxMarks
        )) {

            return "Examination questions are not correctly configured.";

        }


        if (!Number.isFinite(exam.duration) ||
            exam.duration <= 0) {

            return "The examination duration is invalid.";

        }


        const start = getBerlinClassTimestamp(
            exam.date,
            exam.time
        );

        const end =
            start + exam.duration * 60000;


        if (!Number.isFinite(start)) {

            return "The examination date is invalid.";

        }


        if (Date.now() >= end) {

            return "The examination period has ended.";

        }


        if (!prototypeExamMode &&
            Date.now() < start) {

            return "The examination has not started yet.";

        }


        return "";

    }


    // Create examination detail element

    function createDetail(label, value) {

        const container =
            document.createElement("div");

        container.className =
            "exam-registration-detail";

        const labelElement =
            document.createElement("span");

        labelElement.textContent = label;

        const valueElement =
            document.createElement("strong");

        valueElement.textContent = value;

        container.append(
            labelElement,
            valueElement
        );

        return container;

    }


    // Retrieve registered examinations

    function getRegisteredExams() {

        const registrations =
            getExamRegistrations().filter(
                function (registration) {

                    return registration.studentId ===
                        currentUser.id &&
                        registration.status === "confirmed";

                }
            );


        return getExams().filter(
            function (exam) {

                return registrations.some(
                    function (registration) {

                        return registration.examId === exam.id;

                    }
                );

            }
        );

    }


    // Determine examination status

    function getPortalStatus(exam) {

        if (findSubmission(exam.id)) {

            return "submitted";

        }

        if (getAccessReason(exam)) {

            return "blocked";

        }

        if (findAttempt(exam.id)) {

            return "in-progress";

        }

        return "ready";

    }


    // Render examination catalogue

    function renderRegisteredExams() {

        const exams = getRegisteredExams();


        document.getElementById(
            "portalRegisteredCount"
        ).textContent = exams.length;


        document.getElementById(
            "portalReadyCount"
        ).textContent = exams.filter(
            exam => getPortalStatus(exam) === "ready"
        ).length;


        document.getElementById(
            "portalInProgressCount"
        ).textContent = exams.filter(
            exam => getPortalStatus(exam) === "in-progress"
        ).length;


        document.getElementById(
            "portalSubmittedCount"
        ).textContent = exams.filter(
            exam => getPortalStatus(exam) === "submitted"
        ).length;


        examList.replaceChildren();


        const labels = {

            ready: "Ready to start",

            "in-progress": "In progress",

            submitted: "Submitted",

            blocked: "Access unavailable"

        };


        exams.forEach(function (exam) {

            const status = getPortalStatus(exam);


            const article =
                document.createElement("article");

            article.className =
                "exam-portal-record " + status;


            const header =
                document.createElement("div");

            header.className =
                "exam-registration-header";


            const course =
                document.createElement("span");

            course.className =
                "material-course-label";

            course.textContent = exam.courseId;


            const statusLabel =
                document.createElement("span");

            statusLabel.className =
                "status-label " + status;

            statusLabel.textContent =
                labels[status];


            header.append(course, statusLabel);


            const title =
                document.createElement("h3");

            title.textContent = exam.title;


            const description =
                document.createElement("p");

            description.textContent =
                exam.description;


            const details =
                document.createElement("div");

            details.className =
                "exam-registration-metadata";


            details.append(

                createDetail(
                    "Examination date",
                    formatExamDate(exam)
                ),

                createDetail(
                    "Duration",
                    exam.duration + " minutes"
                ),

                createDetail(
                    "Questions",
                    getExamQuestions(exam).length
                ),

                createDetail(
                    "Maximum marks",
                    exam.maxMarks
                )

            );


            const actions =
                document.createElement("div");

            actions.className =
                "exam-portal-actions";


            const button =
                document.createElement("button");

            button.type = "button";

            button.className = "service-button";


            if (status === "submitted") {

                button.textContent =
                    "View submission receipt";

                button.addEventListener(
                    "click",
                    function () {

                        showSubmissionReceipt(
                            findSubmission(exam.id)
                        );

                    }
                );

            } else if (status === "in-progress") {

                button.textContent =
                    "Resume examination";

                button.addEventListener(
                    "click",
                    function () {

                        resumeExamination(exam.id);

                    }
                );

            } else if (status === "ready") {

                button.textContent =
                    "View examination instructions";

                button.addEventListener(
                    "click",
                    function () {

                        openExamInstructions(exam.id);

                    }
                );

            } else {

                button.disabled = true;

                button.className =
                    "exam-registration-disabled";

                button.textContent =
                    "Examination unavailable";


                const reason =
                    document.createElement("p");

                reason.className =
                    "feedback-message error";

                reason.textContent =
                    getAccessReason(exam);

                actions.appendChild(reason);

            }


            actions.appendChild(button);


            article.append(

                header,

                title,

                description,

                details,

                actions

            );


            examList.appendChild(article);

        });


        document.getElementById(
            "registeredExaminationEmptyState"
        ).hidden = exams.length !== 0;

    }


    // Open examination instructions

    function openExamInstructions(examId) {

        if (activeAttempt) {

            showFeedback(
                "Complete your active examination first.",
                "error"
            );

            return;

        }


        const exam = getExams().find(
            item => item.id === examId
        );


        const reason = getAccessReason(exam);


        if (reason || findSubmission(examId)) {

            showFeedback(

                reason ||
                "This examination has already been submitted.",

                "error"

            );

            return;

        }


        if (findAttempt(examId)) {

            resumeExamination(examId);

            return;

        }


        selectedExamId = examId;

        receiptPanel.hidden = true;

        instructionsPanel.hidden = false;


        document.getElementById(
            "instructionExamTitle"
        ).textContent = exam.title;


        const details =
            document.getElementById(
                "instructionExamDetails"
            );

        details.replaceChildren();


        details.append(

            createDetail(
                "Course",
                exam.courseId
            ),

            createDetail(
                "Duration",
                exam.duration + " minutes"
            ),

            createDetail(
                "Total questions",
                getExamQuestions(exam).length
            ),

            createDetail(
                "Maximum marks",
                exam.maxMarks
            )

        );


        document.getElementById(
            "startExaminationForm"
        ).reset();


        instructionsPanel.scrollIntoView({

            behavior: "smooth",

            block: "start"

        });

    }


    // Save active examination attempt

    function persistActiveAttempt() {

        if (!activeAttempt) {

            return false;

        }


        const attempts = getExamAttempts();


        const storedAttempt = attempts.find(
            item => item.id === activeAttempt.id
        );


        if (!storedAttempt ||
            storedAttempt.status !== "in-progress" ||
            findSubmission(activeAttempt.examId)) {

            return false;

        }


        const updatedAttempts = attempts.map(
            function (attempt) {

                return attempt.id === activeAttempt.id

                    ? activeAttempt

                    : attempt;

            }
        );


        try {

            saveExamAttempts(updatedAttempts);

            return true;

        } catch (error) {

            return false;

        }

    }


    // Start examination

    document.getElementById(
        "startExaminationForm"
    ).addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            const exam = getExams().find(
                item => item.id === selectedExamId
            );


            const reason = getAccessReason(exam);


            if (reason ||
                findSubmission(selectedExamId)) {

                showFeedback(

                    reason ||
                    "This examination has already been submitted.",

                    "error"

                );

                return;

            }


            if (!document.getElementById(
                "examAcademicDeclaration"
            ).checked) {

                return;

            }


            if (findAttempt(exam.id)) {

                resumeExamination(exam.id);

                return;

            }


            const anotherAttempt =
                getExamAttempts().some(
                    function (attempt) {

                        return attempt.studentId ===
                            currentUser.id &&
                            attempt.status === "in-progress" &&
                            !findSubmission(attempt.examId);

                    }
                );


            if (anotherAttempt) {

                showFeedback(

                    "Resume and complete your existing examination first.",

                    "error"

                );

                return;

            }


            const startedAt = Date.now();

            const scheduledEnd =
                getBerlinClassTimestamp(
                    exam.date,
                    exam.time
                ) + exam.duration * 60000;


            const attempt = {

                id: "ATT-" + startedAt,

                examId: exam.id,

                courseId: exam.courseId,

                lecturerId: exam.lecturerId,

                examTitle: exam.title,

                studentId: currentUser.id,

                studentName: currentUser.name,

                startedAt: new Date(
                    startedAt
                ).toISOString(),

                expiresAt: Math.min(

                    startedAt + exam.duration * 60000,

                    scheduledEnd

                ),

                maxMarks: exam.maxMarks,

                questions: getExamQuestions(exam),

                answers: {},

                currentQuestionIndex: 0,

                status: "in-progress",

                prototypeMode: prototypeExamMode

            };


            try {

                saveExamAttempts([

                    attempt,

                    ...getExamAttempts()

                ]);

                activeAttempt = attempt;

                openActiveExamination();

            } catch (error) {

                showFeedback(

                    "Unable to start the examination.",

                    "error"

                );

            }

        }
    );


    // Resume saved examination

    function resumeExamination(examId) {

        if (activeAttempt &&
            activeAttempt.examId !== examId) {

            showFeedback(

                "Complete your active examination first.",

                "error"

            );

            return;

        }


        const exam = getExams().find(
            item => item.id === examId
        );


        const attempt = findAttempt(examId);


        if (!attempt || findSubmission(examId)) {

            return;

        }


        if (Date.now() >= attempt.expiresAt) {

            activeAttempt = attempt;

            submitExamination(true);

            return;

        }


        const reason = getAccessReason(exam);


        if (reason) {

            showFeedback(reason, "error");

            return;

        }


        activeAttempt = attempt;

        openActiveExamination();

    }


    // Open examination workspace

    function openActiveExamination() {

        instructionsPanel.hidden = true;

        receiptPanel.hidden = true;

        activePanel.hidden = false;


        document.getElementById(
            "registeredExaminationsSection"
        ).hidden = true;


        currentQuestionIndex =
            activeAttempt.currentQuestionIndex || 0;


        document.getElementById(
            "activeExamCourse"
        ).textContent = activeAttempt.courseId;


        document.getElementById(
            "activeExamTitle"
        ).textContent = activeAttempt.examTitle;


        renderQuestion();

        updateCountdown();

        renderRegisteredExams();


        clearInterval(countdownInterval);


        if (activeAttempt) {

            countdownInterval = setInterval(
                updateCountdown,
                1000
            );

        }


        activePanel.scrollIntoView({

            behavior: "smooth",

            block: "start"

        });

    }


    // Update examination countdown

    function updateCountdown() {

        if (!activeAttempt) {

            clearInterval(countdownInterval);

            return;

        }


        const remaining = Math.max(

            0,

            activeAttempt.expiresAt - Date.now()

        );


        const seconds = Math.ceil(
            remaining / 1000
        );


        const hours = Math.floor(
            seconds / 3600
        );

        const minutes = Math.floor(
            (seconds % 3600) / 60
        );

        const remainder =
            seconds % 60;


        document.getElementById(
            "examCountdown"
        ).textContent = [

            hours,

            minutes,

            remainder

        ].map(
            value => String(value).padStart(2, "0")
        ).join(":");


        document.getElementById(
            "examTimerContainer"
        ).classList.toggle(

            "warning",

            seconds <= 300

        );


        if (remaining === 0) {

            clearInterval(countdownInterval);

            submitExamination(true);

        }

    }


    // Update answered question progress

    function updateAnswerProgress() {

        if (!activeAttempt) {

            return;

        }


        const total =
            activeAttempt.questions.length;


        const answered =
            activeAttempt.questions.filter(
                function (question) {

                    return hasExamAnswer(
                        activeAttempt.answers[question.id]
                    );

                }
            ).length;


        document.getElementById(
            "examAnswerProgressText"
        ).textContent =

            answered + " of " +

            total + " questions answered";


        document.getElementById(
            "examAnswerProgress"
        ).value = Math.round(

            answered / total * 100

        );


        renderQuestionNavigation();

    }


    // Save student answer

    function saveAnswer(questionId, value) {

        if (!activeAttempt) {

            return;

        }


        if (Date.now() >= activeAttempt.expiresAt) {

            submitExamination(true);

            return;

        }


        activeAttempt.answers[questionId] = value;


        if (persistActiveAttempt()) {

            autosaveStatus.textContent =
                "✓ Answer saved automatically.";

            autosaveStatus.style.color = "#21663c";

        } else {

            autosaveStatus.textContent =
                "Answer could not be saved. Please retry.";

            autosaveStatus.style.color = "#b42318";

        }


        updateAnswerProgress();

    }


    // Render question navigation

    function renderQuestionNavigation() {

        const navigation =
            document.getElementById(
                "examQuestionNavigation"
            );

        navigation.replaceChildren();


        activeAttempt.questions.forEach(
            function (question, index) {

                const button =
                    document.createElement("button");

                button.type = "button";

                button.className =
                    "exam-question-button";

                button.textContent = index + 1;


                if (hasExamAnswer(
                    activeAttempt.answers[question.id]
                )) {

                    button.classList.add("answered");

                }


                if (index === currentQuestionIndex) {

                    button.classList.add("current");

                    button.setAttribute(
                        "aria-current",
                        "step"
                    );

                }


                button.setAttribute(

                    "aria-label",

                    "Question " + (index + 1) +

                    (
                        hasExamAnswer(
                            activeAttempt.answers[question.id]
                        )

                            ? ", answered"

                            : ", unanswered"
                    )

                );


                button.addEventListener(
                    "click",
                    function () {

                        navigateToQuestion(index);

                    }
                );


                navigation.appendChild(button);

            }
        );

    }


    // Navigate between questions

    function navigateToQuestion(index) {

        if (!activeAttempt ||
            index < 0 ||
            index >= activeAttempt.questions.length) {

            return;

        }


        if (Date.now() >= activeAttempt.expiresAt) {

            submitExamination(true);

            return;

        }


        currentQuestionIndex = index;

        activeAttempt.currentQuestionIndex = index;

        persistActiveAttempt();

        renderQuestion();

    }


    // Render examination question

    function renderQuestion() {

        if (!activeAttempt) {

            return;

        }


        const question =
            activeAttempt.questions[currentQuestionIndex];


        const savedAnswer =
            activeAttempt.answers[question.id] ?? "";


        document.getElementById(
            "examQuestionNumber"
        ).textContent =

            "Question " +

            (currentQuestionIndex + 1) +

            " of " +

            activeAttempt.questions.length;


        document.getElementById(
            "examQuestionMarks"
        ).textContent =
            question.marks + " marks";


        document.getElementById(
            "examQuestionTitle"
        ).textContent = question.prompt;


        const typeLabels = {

            "multiple-choice": "Multiple-choice question",

            "yes-no": "Yes / No question",

            mathematical: "Mathematical question",

            essay: "Essay question"

        };


        document.getElementById(
            "examQuestionType"
        ).textContent = typeLabels[question.type];


        answerContainer.replaceChildren();


        // Multiple-choice and yes/no questions

        if (question.type === "multiple-choice" ||
            question.type === "yes-no") {

            const group =
                document.createElement("div");

            group.setAttribute("role", "radiogroup");

            group.setAttribute(
                "aria-labelledby",
                "examQuestionTitle"
            );


            question.options.forEach(
                function (option) {

                    const label =
                        document.createElement("label");

                    label.className =
                        "exam-answer-option";


                    const input =
                        document.createElement("input");

                    input.type = "radio";

                    input.name = "examQuestionAnswer";

                    input.value = option;

                    input.checked =
                        savedAnswer === option;


                    input.addEventListener(
                        "change",
                        function () {

                            saveAnswer(
                                question.id,
                                input.value
                            );

                        }
                    );


                    const text =
                        document.createElement("span");

                    text.textContent = option;


                    label.append(input, text);

                    group.appendChild(label);

                }
            );


            answerContainer.appendChild(group);

        }


        // Mathematical question

        else if (question.type === "mathematical") {

            const label =
                document.createElement("label");

            label.textContent =
                "Enter your numerical answer:";

            label.htmlFor = "numericalExamAnswer";


            const input =
                document.createElement("input");

            input.type = "number";

            input.step = "any";

            input.id = "numericalExamAnswer";

            input.className =
                "exam-numerical-answer";

            input.placeholder = "Enter answer";

            input.value = savedAnswer;


            input.addEventListener(
                "input",
                function () {

                    saveAnswer(
                        question.id,
                        input.value
                    );

                }
            );


            const guidance =
                document.createElement("p");

            guidance.className = "muted";

            guidance.textContent =
                "Enter the numerical value without currency or percentage symbols.";


            answerContainer.append(

                label,

                input,

                guidance

            );

        }


        // Essay question

        else if (question.type === "essay") {

            const textarea =
                document.createElement("textarea");

            textarea.className =
                "exam-written-answer";

            textarea.maxLength = 5000;

            textarea.placeholder =
                "Write your answer here...";

            textarea.value = savedAnswer;

            textarea.setAttribute(

                "aria-labelledby",

                "examQuestionTitle"

            );


            const wordCount =
                document.createElement("p");

            wordCount.className = "muted";


            function updateWordCount() {

                const value =
                    textarea.value.trim();

                const count = value

                    ? value.split(/\s+/).length

                    : 0;

                wordCount.textContent =
                    count + " words";

            }


            textarea.addEventListener(
                "input",
                function () {

                    saveAnswer(

                        question.id,

                        textarea.value

                    );

                    updateWordCount();

                }
            );


            updateWordCount();


            answerContainer.append(

                textarea,

                wordCount

            );

        }


        autosaveStatus.textContent =
            "Answers are saved automatically.";

        autosaveStatus.style.color = "#21663c";


        document.getElementById(
            "previousExamQuestion"
        ).disabled = currentQuestionIndex === 0;


        document.getElementById(
            "nextExamQuestion"
        ).disabled = currentQuestionIndex ===
            activeAttempt.questions.length - 1;


        updateAnswerProgress();

    }


    // Submit examination

    function submitExamination(automatic) {

        if (!activeAttempt) {

            return;

        }


        const existingSubmission =
            findSubmission(activeAttempt.examId);


        if (existingSubmission) {

            finishExamination(existingSubmission);

            return;

        }


        const answered =
            activeAttempt.questions.filter(
                question => hasExamAnswer(
                    activeAttempt.answers[question.id]
                )
            ).length;


        const total =
            activeAttempt.questions.length;


        if (!automatic) {

            const confirmed = window.confirm(

                "Submit your examination?\n\n" +

                answered + " of " +

                total + " questions answered.\n\n" +

                "Your answers cannot be changed after submission."

            );


            if (!confirmed) {

                return;

            }

        }


        // Recheck time and existing submission

        if (Date.now() >= activeAttempt.expiresAt) {

            automatic = true;

        }


        const latestSubmission =
            findSubmission(activeAttempt.examId);


        if (latestSubmission) {

            finishExamination(latestSubmission);

            return;

        }


        const marking = automaticallyMarkExam(

            activeAttempt.questions,

            activeAttempt.answers

        );


        const submission = {

            id: "EXSUB-" + Date.now(),

            attemptId: activeAttempt.id,

            examId: activeAttempt.examId,

            courseId: activeAttempt.courseId,

            lecturerId: activeAttempt.lecturerId,

            examTitle: activeAttempt.examTitle,

            studentId: currentUser.id,

            studentName: currentUser.name,

            startedAt: activeAttempt.startedAt,

            submittedAt: new Date().toISOString(),

            submissionMethod: automatic

                ? "Time expired"

                : "Student submission",

            questions: activeAttempt.questions,

            answers: activeAttempt.answers,

            answeredCount: answered,

            totalQuestions: total,

            maxMarks: activeAttempt.maxMarks,

            objectiveMarks: marking.objectiveMarks,

            objectiveMaxMarks: marking.objectiveMaxMarks,

            manualMaxMarks: marking.manualMaxMarks,

            questionResults: marking.questionResults,

            manualMarks: null,

            finalMarks: null,

            feedback: "",

            status: "awaiting-review",

            published: false,

            prototypeMode: activeAttempt.prototypeMode

        };


        try {

            saveExamSubmissions([

                submission,

                ...getExamSubmissions()

            ]);

        } catch (error) {

            showFeedback(

                "Unable to submit the examination. " +
                "Your answers remain available. Please retry.",

                "error"

            );

            return;

        }


        // Finalise attempt after saving submission

        try {

            const updatedAttempts =
                getExamAttempts().map(
                    function (attempt) {

                        if (attempt.id !== activeAttempt.id) {

                            return attempt;

                        }

                        return {

                            ...activeAttempt,

                            status: "submitted",

                            submittedAt:
                                submission.submittedAt

                        };

                    }
                );


            saveExamAttempts(updatedAttempts);

        } catch (error) {

            console.warn(
                "Submission saved; attempt status could not be updated."
            );

        }


        finishExamination(submission);

    }


    // Finish examination workspace

    function finishExamination(submission) {

        clearInterval(countdownInterval);

        activeAttempt = null;

        activePanel.hidden = true;

        instructionsPanel.hidden = true;


        document.getElementById(
            "registeredExaminationsSection"
        ).hidden = false;


        renderRegisteredExams();


        showFeedback(

            "Examination submitted successfully.",

            "success"

        );


        showSubmissionReceipt(submission);

    }


    // Display examination submission receipt

    function showSubmissionReceipt(submission) {

        if (!submission ||
            submission.studentId !== currentUser.id) {

            return;

        }


        document.getElementById(
            "examSubmissionReference"
        ).textContent = submission.id;


        document.getElementById(
            "examSubmissionStudent"
        ).textContent =

            submission.studentName + " (" +

            submission.studentId + ")";


        document.getElementById(
            "examSubmissionTitle"
        ).textContent = submission.examTitle;


        document.getElementById(
            "examSubmissionDate"
        ).textContent = formatAssignmentDate(

            submission.submittedAt

        );


        document.getElementById(
            "examSubmissionAnswered"
        ).textContent =

            submission.answeredCount + " of " +

            submission.totalQuestions;


        document.getElementById(
            "examSubmissionMethod"
        ).textContent =
            submission.submissionMethod;


        document.getElementById(
            "examSubmissionStatus"
        ).textContent = submission.published

            ? "Results published"

            : submission.status === "reviewed"

                ? "Reviewed — awaiting publication"

                : "Awaiting academic review";


        receiptPanel.hidden = false;


        receiptPanel.scrollIntoView({

            behavior: "smooth",

            block: "start"

        });

    }


    // Examination controls

    document.getElementById(
        "previousExamQuestion"
    ).addEventListener(
        "click",
        function () {

            navigateToQuestion(
                currentQuestionIndex - 1
            );

        }
    );


    document.getElementById(
        "nextExamQuestion"
    ).addEventListener(
        "click",
        function () {

            navigateToQuestion(
                currentQuestionIndex + 1
            );

        }
    );


    document.getElementById(
        "submitExaminationButton"
    ).addEventListener(
        "click",
        function () {

            submitExamination(false);

        }
    );


    document.getElementById(
        "closeExamInstructions"
    ).addEventListener(
        "click",
        function () {

            instructionsPanel.hidden = true;

            selectedExamId = null;

        }
    );


    document.getElementById(
        "closeExamSubmissionReceipt"
    ).addEventListener(
        "click",
        function () {

            receiptPanel.hidden = true;

        }
    );


    document.getElementById(
        "printExamSubmissionReceipt"
    ).addEventListener(
        "click",
        function () {

            document.body.classList.add(
                "print-exam-submission"
            );

            window.print();

        }
    );


    window.addEventListener(
        "afterprint",
        function () {

            document.body.classList.remove(
                "print-exam-submission"
            );

        }
    );


    // Warn before leaving an active examination

    window.addEventListener(
        "beforeunload",
        function (event) {

            if (activeAttempt) {

                event.preventDefault();

                event.returnValue = "";

            }

        }
    );


    // Initial examination catalogue

    renderRegisteredExams();


    // Finalise expired attempts when returning to the portal

    const expiredAttempt = getExamAttempts().find(
        function (attempt) {

            return attempt.studentId === currentUser.id &&
                attempt.status === "in-progress" &&
                Date.now() >= attempt.expiresAt &&
                !findSubmission(attempt.examId);

        }
    );


    if (expiredAttempt) {

        activeAttempt = expiredAttempt;

        submitExamination(true);

    }


    // Handle direct examination access requests

    const requestedExam = new URLSearchParams(
        window.location.search
    ).get("exam");


    if (requestedExam) {

        const exam = getExams().find(
            item => item.id === requestedExam
        );


        if (getAccessReason(exam) &&
            !findSubmission(requestedExam)) {

            showFeedback(

                "You do not have access to the requested examination.",

                "error"

            );

        } else if (findSubmission(requestedExam)) {

            showSubmissionReceipt(
                findSubmission(requestedExam)
            );

        } else {

            openExamInstructions(requestedExam);

        }

    }

}

// =========================================
// 20. Lecturer examination management
// =========================================


// Initialise examination management

document.addEventListener(
    "DOMContentLoaded",
    function () {

        if (!document.getElementById("managedExamList")) {
            return;
        }

        const currentUser = getCurrentUser();

        if (!currentUser ||
            currentUser.role !== "lecturer") {
            return;
        }

        initialiseExamManagement(currentUser);

    }
);


function initialiseExamManagement(currentUser) {

    const byId = id => document.getElementById(id);

    let editingExamId = null;

    let selectedExamId = null;

    let editingQuestionId = null;

    let registrationExamId = null;


    const examForm = byId("examManagementForm");

    const questionForm = byId("examQuestionForm");

    const examList = byId("managedExamList");

    const questionBuilder = byId("examQuestionBuilder");

    const registrationPanel =
        byId("examRegistrationManagementPanel");


    // Feedback helper

    function showFeedback(id, message, type) {

        const element = byId(id);

        element.textContent = message;

        element.className =
            "feedback-message " + type;

        element.hidden = false;

    }


    // Retrieve lecturer's assigned courses

    function getAssignedCourses() {

        return getCourses().filter(
            course => course.lecturerId === currentUser.id
        );

    }


    // Retrieve lecturer's examinations

    function getManagedExams() {

        const courseIds = getAssignedCourses().map(
            course => course.id
        );

        return getExams().filter(
            exam => exam.lecturerId === currentUser.id &&
                courseIds.includes(exam.courseId)
        );

    }


    function findManagedExam(examId) {

        return getManagedExams().find(
            exam => exam.id === examId
        );

    }


    // Determine examination status

    function getManagementStatus(exam) {

        if (exam.cancelled === true) {
            return "cancelled";
        }

        return exam.published === true
            ? "published"
            : "draft";

    }


    // Retrieve confirmed registrations

    function getConfirmedRegistrations(examId) {

        return getExamRegistrations().filter(
            registration =>
                registration.examId === examId &&
                registration.status === "confirmed"
        );

    }


    // Protect existing academic records

    function hasProtectedExamRecords(examId) {

        return getConfirmedRegistrations(examId).length > 0 ||

            getExamAttempts().some(
                attempt => attempt.examId === examId
            ) ||

            getExamSubmissions().some(
                submission => submission.examId === examId
            );

    }


    function canModifyExam(exam) {

        return exam &&
            exam.cancelled !== true &&
            !hasProtectedExamRecords(exam.id);

    }


    // Save an existing examination

    function updateManagedExam(updatedExam) {

        const existing = findManagedExam(updatedExam.id);

        if (!existing) {
            throw new Error("Examination access denied.");
        }

        const exams = getExams().map(
            exam => exam.id === updatedExam.id
                ? updatedExam
                : exam
        );

        saveExams(exams);

    }


    // Populate course selection

    function populateCourseOptions() {

        const select = byId("managedExamCourse");

        select.replaceChildren();

        const placeholder =
            document.createElement("option");

        placeholder.value = "";

        placeholder.textContent = "Select an assigned course";

        select.appendChild(placeholder);

        getAssignedCourses().forEach(function (course) {

            const option =
                document.createElement("option");

            option.value = course.id;

            option.textContent =
                course.id + " — " + course.name;

            select.appendChild(option);

        });

    }


    // Reset examination creation form

    function resetExamForm() {

        editingExamId = null;

        examForm.reset();

        byId("managedExamCourse").disabled = false;

        byId("examManagementFormHeading").textContent =
            "Create examination";

        byId("saveManagedExam").textContent =
            "Create examination draft";

        byId("examManagementFormFeedback").hidden = true;

    }


    // Convert a stored timestamp into German date/time

    function getBerlinDateParts(timestamp) {

        const parts = new Intl.DateTimeFormat(
            "en-GB",
            {
                timeZone: "Europe/Berlin",
                year: "numeric",
                month: "2-digit",
                day: "2-digit",
                hour: "2-digit",
                minute: "2-digit",
                hourCycle: "h23"
            }
        ).formatToParts(new Date(timestamp));

        const values = {};

        parts.forEach(function (part) {

            values[part.type] = part.value;

        });

        return {

            date:
                values.year + "-" +
                values.month + "-" +
                values.day,

            time:
                values.hour + ":" +
                values.minute

        };

    }


    // Create or update examination

    examForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();

            const existing = editingExamId

                ? findManagedExam(editingExamId)

                : null;


            if (editingExamId &&
                !canModifyExam(existing)) {

                showFeedback(

                    "examManagementFormFeedback",

                    "This examination contains protected academic records.",

                    "error"

                );

                return;

            }


            const courseId =
                byId("managedExamCourse").value;

            const title =
                byId("managedExamTitle").value.trim();

            const description =
                byId("managedExamDescription").value.trim();

            const date =
                byId("managedExamDate").value;

            const time =
                byId("managedExamTime").value;

            const duration =
                Number(byId("managedExamDuration").value);

            const maxMarks =
                Number(byId("managedExamMaxMarks").value);


            const examStart = getBerlinClassTimestamp(
                date,
                time
            );


            const deadline = getBerlinClassTimestamp(

                byId("managedExamDeadlineDate").value,

                byId("managedExamDeadlineTime").value

            );


            const assigned = getAssignedCourses().some(
                course => course.id === courseId
            );


            if (!assigned ||
                !title ||
                !description ||
                !Number.isInteger(duration) ||
                duration < 15 ||
                duration > 240 ||
                !Number.isInteger(maxMarks) ||
                maxMarks < 1 ||
                maxMarks > 1000) {

                showFeedback(

                    "examManagementFormFeedback",

                    "Please provide valid examination details.",

                    "error"

                );

                return;

            }


            if (!Number.isFinite(examStart) ||
                !Number.isFinite(deadline) ||
                examStart <= Date.now() ||
                deadline <= Date.now() ||
                deadline >= examStart) {

                showFeedback(

                    "examManagementFormFeedback",

                    "The registration deadline must be in the future and before the examination starts.",

                    "error"

                );

                return;

            }


            if (existing &&
                existing.courseId !== courseId) {

                showFeedback(

                    "examManagementFormFeedback",

                    "The course associated with an existing examination cannot be changed.",

                    "error"

                );

                return;

            }


            const existingQuestions = existing

                ? getExamQuestions(existing)

                : [];


            const allocatedMarks =
                existingQuestions.reduce(
                    (total, question) =>
                        total + question.marks,
                    0
                );


            if (allocatedMarks > maxMarks) {

                showFeedback(

                    "examManagementFormFeedback",

                    "Maximum marks cannot be lower than the marks already allocated to questions.",

                    "error"

                );

                return;

            }


            const exam = {

                ...(existing || {}),

                id: existing

                    ? existing.id

                    : "EXM-" + Date.now(),

                courseId: courseId,

                lecturerId: currentUser.id,

                lecturer: "Prof. " + currentUser.name,

                title: title,

                description: description,

                date: date,

                time: time,

                duration: duration,

                maxMarks: maxMarks,

                registrationDeadline:
                    new Date(deadline).toISOString(),

                published: false,

                cancelled: false,

                questions: existingQuestions

            };


            try {

                if (existing) {

                    updateManagedExam(exam);

                } else {

                    saveExams([
                        exam,
                        ...getExams()
                    ]);

                }


                resetExamForm();

                byId("managedExamFilter").value = "all";

                byId("managedExamSearch").value = "";

                renderManagedExams();


                showFeedback(

                    "examManagementFormFeedback",

                    existing

                        ? "Examination updated and saved as a draft."

                        : "Examination draft created successfully.",

                    "success"

                );


                openQuestionBuilder(exam.id);

            } catch (error) {

                showFeedback(

                    "examManagementFormFeedback",

                    "Unable to save the examination.",

                    "error"

                );

            }

        }
    );


    // Edit examination details

    function editManagedExam(examId) {

        const exam = findManagedExam(examId);

        if (!canModifyExam(exam)) {

            showFeedback(

                "managedExamFeedback",

                "Examination changes are restricted because protected academic records exist or the examination is cancelled.",

                "error"

            );

            return;

        }


        editingExamId = exam.id;

        byId("managedExamCourse").value = exam.courseId;

        byId("managedExamCourse").disabled = true;

        byId("managedExamTitle").value = exam.title;

        byId("managedExamDescription").value =
            exam.description;

        byId("managedExamDate").value = exam.date;

        byId("managedExamTime").value = exam.time;

        byId("managedExamDuration").value = exam.duration;

        byId("managedExamMaxMarks").value = exam.maxMarks;


        const deadline = getBerlinDateParts(
            exam.registrationDeadline
        );


        byId("managedExamDeadlineDate").value =
            deadline.date;

        byId("managedExamDeadlineTime").value =
            deadline.time;


        byId("examManagementFormHeading").textContent =
            "Edit examination";

        byId("saveManagedExam").textContent =
            "Save examination changes";


        byId("examManagementFormFeedback").hidden = true;


        byId("examManagementFormSection").scrollIntoView({

            behavior: "smooth",

            block: "start"

        });

    }


    // Create reusable action button

    function createButton(label, className, action) {

        const button =
            document.createElement("button");

        button.type = "button";

        button.className = className;

        button.textContent = label;

        button.addEventListener("click", action);

        return button;

    }


    // Create examination detail

    function createDetail(label, value) {

        const container =
            document.createElement("div");

        container.className =
            "exam-registration-detail";


        const caption =
            document.createElement("span");

        caption.textContent = label;


        const content =
            document.createElement("strong");

        content.textContent = value;


        container.append(caption, content);

        return container;

    }


    // Update statistics

    function updateManagementStatistics() {

        const exams = getManagedExams();

        byId("managedExamCount").textContent =
            exams.length;


        byId("publishedExamCount").textContent =
            exams.filter(
                exam => getManagementStatus(exam) === "published"
            ).length;


        byId("draftExamCount").textContent =
            exams.filter(
                exam => getManagementStatus(exam) === "draft"
            ).length;


        byId("managedRegistrationCount").textContent =
            exams.reduce(
                (total, exam) =>
                    total +
                    getConfirmedRegistrations(exam.id).length,
                0
            );

    }


    // Publish examination

    function publishManagedExam(examId) {

        const exam = findManagedExam(examId);

        if (!exam ||
            exam.cancelled ||
            exam.published ||
            hasProtectedExamRecords(examId)) {

            showFeedback(

                "managedExamFeedback",

                "This examination cannot be published.",

                "error"

            );

            return;

        }


        const questions = getExamQuestions(exam);


        if (!validateExamQuestions(
            questions,
            exam.maxMarks
        )) {

            showFeedback(

                "managedExamFeedback",

                "Publication blocked: configure valid questions and ensure allocated marks equal the examination maximum.",

                "error"

            );

            return;

        }


        const start = getBerlinClassTimestamp(
            exam.date,
            exam.time
        );

        const deadline =
            new Date(exam.registrationDeadline).getTime();


        if (!Number.isFinite(start) ||
            !Number.isFinite(deadline) ||
            deadline <= Date.now() ||
            deadline >= start ||
            !Number.isInteger(exam.duration) ||
            exam.duration < 15 ||
            exam.duration > 240) {

            showFeedback(

                "managedExamFeedback",

                "Publication blocked: examination scheduling details are invalid.",

                "error"

            );

            return;

        }


        if (!window.confirm(

            'Publish "' + exam.title + '"?\n\n' +

            "Eligible students will be able to register."

        )) {

            return;

        }


        const latestExam = findManagedExam(examId);

        if (!canModifyExam(latestExam) ||
            JSON.stringify(latestExam) !== JSON.stringify(exam) ||
            Date.now() >= deadline) {

            showFeedback(

                "managedExamFeedback",

                "Examination records have changed. Please try again.",

                "error"

            );

            return;

        }


        try {

            updateManagedExam({

                ...exam,

                questions: questions,

                published: true,

                publishedAt: new Date().toISOString()

            });


            renderManagedExams();

            if (selectedExamId === examId) {

                renderQuestionBuilder();

            }


            showFeedback(

                "managedExamFeedback",

                "Examination published successfully.",

                "success"

            );

        } catch (error) {

            showFeedback(

                "managedExamFeedback",

                "Unable to publish examination.",

                "error"

            );

        }

    }


    // Return examination to draft

    function unpublishManagedExam(examId) {

        const exam = findManagedExam(examId);

        if (!canModifyExam(exam) ||
            !exam.published) {

            showFeedback(

                "managedExamFeedback",

                "This examination cannot be unpublished because protected academic records exist or its status is invalid.",

                "error"

            );

            return;

        }


        if (!window.confirm(
            "Return this examination to draft?"
        )) {

            return;

        }


        const latest = findManagedExam(examId);

        if (!canModifyExam(latest) ||
            !latest.published) {

            showFeedback(

                "managedExamFeedback",

                "Examination records have changed.",

                "error"

            );

            return;

        }


        try {

            updateManagedExam({

                ...latest,

                published: false

            });


            renderManagedExams();

            if (selectedExamId === examId) {
                renderQuestionBuilder();
            }


            showFeedback(

                "managedExamFeedback",

                "Examination returned to draft successfully.",

                "success"

            );

        } catch (error) {

            showFeedback(

                "managedExamFeedback",

                "Unable to update examination status.",

                "error"

            );

        }

    }


    // Cancel examination

    function cancelManagedExam(examId) {

        const exam = findManagedExam(examId);


        if (!canModifyExam(exam)) {

            showFeedback(

                "managedExamFeedback",

                "Cancellation blocked: this examination contains protected academic records or is already cancelled.",

                "error"

            );

            return;

        }


        if (!window.confirm(

            'Cancel "' + exam.title + '"?\n\n' +

            "The examination record will be retained."

        )) {

            return;

        }


        const latest = findManagedExam(examId);


        if (!canModifyExam(latest)) {

            showFeedback(

                "managedExamFeedback",

                "Cancellation blocked: academic records have changed.",

                "error"

            );

            return;

        }


        try {

            updateManagedExam({

                ...latest,

                published: false,

                cancelled: true,

                cancelledAt: new Date().toISOString()

            });


            if (selectedExamId === examId) {

                questionBuilder.hidden = true;

                selectedExamId = null;

            }


            if (editingExamId === examId) {

                resetExamForm();

            }


            renderManagedExams();


            showFeedback(

                "managedExamFeedback",

                "Examination cancelled successfully. Its academic record has been retained.",

                "success"

            );

        } catch (error) {

            showFeedback(

                "managedExamFeedback",

                "Unable to cancel examination.",

                "error"

            );

        }

    }


    // Render examination catalogue

    function renderManagedExams() {

        updateManagementStatistics();

        const search =
            byId("managedExamSearch").value
                .trim().toLowerCase();

        const filter =
            byId("managedExamFilter").value;


        const exams = getManagedExams().filter(
            function (exam) {

                const searchable = [

                    exam.title,

                    exam.courseId,

                    exam.description

                ].join(" ").toLowerCase();


                return searchable.includes(search) &&

                    (
                        filter === "all" ||

                        getManagementStatus(exam) === filter
                    );

            }
        );


        examList.replaceChildren();


        exams.forEach(function (exam) {

            const status = getManagementStatus(exam);

            const protectedRecord =
                hasProtectedExamRecords(exam.id);

            const questions = getExamQuestions(exam);

            const article =
                document.createElement("article");

            article.className =
                "managed-exam-record " + status;


            const header =
                document.createElement("div");

            header.className =
                "exam-registration-header";


            const course =
                document.createElement("span");

            course.className =
                "material-course-label";

            course.textContent = exam.courseId;


            const badge =
                document.createElement("span");

            badge.className =
                "status-label " + status;

            badge.textContent =
                status.charAt(0).toUpperCase() +
                status.slice(1);


            header.append(course, badge);


            const title =
                document.createElement("h3");

            title.textContent = exam.title;


            const description =
                document.createElement("p");

            description.textContent = exam.description;


            const metadata =
                document.createElement("div");

            metadata.className =
                "exam-registration-metadata";


            metadata.append(

                createDetail(
                    "Examination date",
                    formatExamDate(exam)
                ),

                createDetail(
                    "Registration deadline",
                    formatAssignmentDate(
                        exam.registrationDeadline
                    )
                ),

                createDetail(
                    "Duration",
                    exam.duration + " minutes"
                ),

                createDetail(
                    "Maximum marks",
                    exam.maxMarks
                ),

                createDetail(
                    "Configured questions",
                    questions.length
                ),

                createDetail(
                    "Confirmed registrations",
                    getConfirmedRegistrations(exam.id).length
                )

            );


            const actions =
                document.createElement("div");

            actions.className =
                "managed-exam-actions";


            actions.append(

                createButton(

                    protectedRecord ||
                    status === "cancelled" ||
                    status === "published"

                        ? "View questions"

                        : "Manage questions",

                    "service-button",

                    () => openQuestionBuilder(exam.id)

                ),

                createButton(

                    "View registrations",

                    "outline-button",

                    () => openRegistrationManagement(exam.id)

                )

            );


            if (status !== "cancelled") {

                actions.append(

                    createButton(

                        "Edit examination",

                        "outline-button",

                        () => editManagedExam(exam.id)

                    )

                );


                if (status === "draft") {

                    actions.append(

                        createButton(

                            "Publish examination",

                            "service-button",

                            () => publishManagedExam(exam.id)

                        )

                    );

                } else {

                    actions.append(

                        createButton(

                            "Return to draft",

                            "outline-button",

                            () => unpublishManagedExam(exam.id)

                        )

                    );

                }


                actions.append(

                    createButton(

                        "Cancel examination",

                        "material-remove-button",

                        () => cancelManagedExam(exam.id)

                    )

                );

            }


            article.append(

                header,

                title,

                description,

                metadata

            );


            if (protectedRecord) {

                const protection =
                    document.createElement("div");

                protection.className =
                    "exam-record-protection";

                protection.textContent =

                    "Protected academic record: confirmed registrations, attempts or submissions exist. Configuration changes and cancellation are restricted.";

                article.appendChild(protection);

            }


            article.appendChild(actions);

            examList.appendChild(article);

        });


        byId("managedExamEmptyState").hidden =
            exams.length !== 0;


        byId("managedExamResultCount").textContent =

            "Showing " + exams.length + " examination(s).";

    }


    // =========================================
    // Examination question configuration
    // =========================================


    function canModifyQuestions(exam) {

        return canModifyExam(exam) &&
            exam.published !== true;

    }


    // Update question configuration fields

    function updateQuestionTypeFields() {

        const type = byId("builderQuestionType").value;


        byId("multipleChoiceConfiguration").hidden =
            type !== "multiple-choice";


        byId("yesNoConfiguration").hidden =
            type !== "yes-no";


        byId("mathematicalConfiguration").hidden =
            type !== "mathematical";


        byId("essayConfiguration").hidden =
            type !== "essay";


        [
            "builderOptionA",
            "builderOptionB",
            "builderOptionC",
            "builderOptionD"

        ].forEach(function (id) {

            byId(id).required =
                type === "multiple-choice";

        });


        byId("builderNumericAnswer").required =
            type === "mathematical";


        byId("builderNumericTolerance").required =
            type === "mathematical";

    }


    // Reset question form

    function resetQuestionForm() {

        editingQuestionId = null;

        questionForm.reset();


        byId("examQuestionFormHeading").textContent =
            "Add examination question";


        byId("saveExamQuestion").textContent =
            "Add question";


        updateQuestionTypeFields();

    }


    // Open question builder

    function openQuestionBuilder(examId) {

        const exam = findManagedExam(examId);

        if (!exam) {

            return;

        }


        selectedExamId = examId;

        questionBuilder.hidden = false;

        registrationPanel.hidden = true;

        byId("questionBuilderFeedback").hidden = true;

        resetQuestionForm();

        renderQuestionBuilder();


        questionBuilder.scrollIntoView({

            behavior: "smooth",

            block: "start"

        });

    }


    // Save question configuration

    questionForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            const exam = findManagedExam(selectedExamId);


            if (!canModifyQuestions(exam)) {

                showFeedback(

                    "questionBuilderFeedback",

                    "Question changes are restricted. Only unprotected draft examinations may be edited.",

                    "error"

                );

                return;

            }


            const type =
                byId("builderQuestionType").value;

            const prompt =
                byId("builderQuestionPrompt").value.trim();

            const marks =
                Number(byId("builderQuestionMarks").value);


            if (!prompt ||
                !Number.isInteger(marks) ||
                marks <= 0 ||
                marks > exam.maxMarks) {

                showFeedback(

                    "questionBuilderFeedback",

                    "Please enter valid question text and allocated marks.",

                    "error"

                );

                return;

            }


            const question = {

                id: editingQuestionId ||

                    "Q-" + Date.now(),

                type: type,

                prompt: prompt,

                marks: marks

            };


            if (type === "multiple-choice") {

                const options = [

                    byId("builderOptionA").value.trim(),

                    byId("builderOptionB").value.trim(),

                    byId("builderOptionC").value.trim(),

                    byId("builderOptionD").value.trim()

                ];


                if (options.some(option => !option) ||
                    new Set(
                        options.map(
                            option => option.toLowerCase()
                        )
                    ).size !== 4) {

                    showFeedback(

                        "questionBuilderFeedback",

                        "Provide four different answer options.",

                        "error"

                    );

                    return;

                }


                question.options = options;

                question.correctAnswer = options[
                    Number(
                        byId("builderCorrectOption").value
                    )
                ];

            } else if (type === "yes-no") {

                question.options = ["Yes", "No"];

                question.correctAnswer =
                    byId("builderYesNoAnswer").value;

            } else if (type === "mathematical") {

                const rawAnswer =
                    byId("builderNumericAnswer").value;

                const rawTolerance =
                    byId("builderNumericTolerance").value;


                question.correctAnswer =
                    Number(rawAnswer);

                question.tolerance =
                    Number(rawTolerance);


                if (!rawAnswer.trim() ||
                    !rawTolerance.trim() ||
                    !Number.isFinite(question.correctAnswer) ||
                    !Number.isFinite(question.tolerance) ||
                    question.tolerance < 0) {

                    showFeedback(

                        "questionBuilderFeedback",

                        "Enter a valid numerical answer and non-negative tolerance.",

                        "error"

                    );

                    return;

                }

            }


            if (!validateExamQuestions(
                [question],
                marks
            )) {

                showFeedback(

                    "questionBuilderFeedback",

                    "The question configuration is invalid.",

                    "error"

                );

                return;

            }


            const questions = getExamQuestions(exam);


            if (editingQuestionId &&
                !questions.some(
                    item => item.id === editingQuestionId
                )) {

                showFeedback(

                    "questionBuilderFeedback",

                    "The selected question is no longer available.",

                    "error"

                );

                return;

            }


            const updatedQuestions = editingQuestionId

                ? questions.map(
                    item => item.id === editingQuestionId
                        ? question
                        : item
                )

                : [...questions, question];


            const allocatedMarks =
                updatedQuestions.reduce(
                    (total, item) => total + item.marks,
                    0
                );


            if (allocatedMarks > exam.maxMarks) {

                showFeedback(

                    "questionBuilderFeedback",

                    "Question marks exceed the examination maximum.",

                    "error"

                );

                return;

            }


            const wasEditing = Boolean(editingQuestionId);


            try {

                updateManagedExam({

                    ...exam,

                    questions: updatedQuestions

                });


                resetQuestionForm();

                renderQuestionBuilder();

                renderManagedExams();


                showFeedback(

                    "questionBuilderFeedback",

                    wasEditing

                        ? "Examination question updated successfully."

                        : "Examination question added successfully.",

                    "success"

                );

            } catch (error) {

                showFeedback(

                    "questionBuilderFeedback",

                    "Unable to save examination question.",

                    "error"

                );

            }

        }
    );


    // Edit existing question

    function editExamQuestion(questionId) {

        const exam = findManagedExam(selectedExamId);

        if (!canModifyQuestions(exam)) {
            return;
        }


        const question = getExamQuestions(exam).find(
            item => item.id === questionId
        );


        if (!question) {
            return;
        }


        resetQuestionForm();

        editingQuestionId = questionId;


        byId("builderQuestionType").value =
            question.type;

        byId("builderQuestionPrompt").value =
            question.prompt;

        byId("builderQuestionMarks").value =
            question.marks;


        if (question.type === "multiple-choice") {

            const optionIds = [

                "builderOptionA",

                "builderOptionB",

                "builderOptionC",

                "builderOptionD"

            ];


            optionIds.forEach(function (id, index) {

                byId(id).value =
                    question.options[index] || "";

            });


            byId("builderCorrectOption").value =
                question.options.indexOf(
                    question.correctAnswer
                );

        } else if (question.type === "yes-no") {

            byId("builderYesNoAnswer").value =
                question.correctAnswer;

        } else if (question.type === "mathematical") {

            byId("builderNumericAnswer").value =
                question.correctAnswer;

            byId("builderNumericTolerance").value =
                question.tolerance ?? 0.01;

        }


        updateQuestionTypeFields();


        byId("examQuestionFormHeading").textContent =
            "Edit examination question";


        byId("saveExamQuestion").textContent =
            "Save question changes";


        questionForm.scrollIntoView({

            behavior: "smooth",

            block: "start"

        });

    }


    // Remove question from draft examination

    function removeExamQuestion(questionId) {

        const exam = findManagedExam(selectedExamId);

        if (!canModifyQuestions(exam)) {
            return;
        }


        if (!window.confirm(
            "Remove this question from the examination draft?"
        )) {

            return;

        }


        const latest = findManagedExam(selectedExamId);

        if (!canModifyQuestions(latest)) {
            return;
        }


        const updatedQuestions =
            getExamQuestions(latest).filter(
                question => question.id !== questionId
            );


        try {

            updateManagedExam({

                ...latest,

                questions: updatedQuestions,

                customQuestionsConfigured: true

            });


            resetQuestionForm();

            renderQuestionBuilder();

            renderManagedExams();


            showFeedback(

                "questionBuilderFeedback",

                "Examination question removed successfully.",

                "success"

            );

        } catch (error) {

            showFeedback(

                "questionBuilderFeedback",

                "Unable to remove examination question.",

                "error"

            );

        }

    }


    // Render question builder

    function renderQuestionBuilder() {

        const exam = findManagedExam(selectedExamId);

        if (!exam) {

            questionBuilder.hidden = true;

            return;

        }


        const questions = getExamQuestions(exam);

        const editable = canModifyQuestions(exam);


        const allocated = questions.reduce(
            (total, question) => total + question.marks,
            0
        );


        byId("questionBuilderExamTitle").textContent =
            exam.title;


        byId("configuredQuestionCount").textContent =
            questions.length;


        byId("allocatedQuestionMarks").textContent =
            allocated;


        byId("requiredQuestionMarks").textContent =
            exam.maxMarks;


        const valid = validateExamQuestions(
            questions,
            exam.maxMarks
        );


        showFeedback(

            "questionConfigurationStatus",

            valid

                ? "Question configuration is valid. Allocated marks match the examination maximum."

                : "Question configuration incomplete. Allocate exactly " +

                    exam.maxMarks + " marks before publication.",

            valid ? "success" : "error"

        );


        const list = byId("configuredQuestionList");

        list.replaceChildren();


        const typeNames = {

            "multiple-choice": "Multiple-choice",

            "yes-no": "Yes / No",

            mathematical: "Mathematical",

            essay: "Essay"

        };


        questions.forEach(function (question, index) {

            const article =
                document.createElement("article");

            article.className =
                "configured-question-record";


            const header =
                document.createElement("div");

            header.className =
                "exam-registration-header";


            const type =
                document.createElement("span");

            type.className =
                "material-course-label";

            type.textContent = typeNames[question.type];


            const marks =
                document.createElement("span");

            marks.className = "muted";

            marks.textContent =
                question.marks + " marks";


            header.append(type, marks);


            const title =
                document.createElement("h4");

            title.textContent =

                "Question " + (index + 1) +

                " — " + question.prompt;


            article.append(header, title);


            if (Array.isArray(question.options)) {

                const options =
                    document.createElement("ul");


                question.options.forEach(function (option) {

                    const item =
                        document.createElement("li");

                    item.textContent = option;

                    options.appendChild(item);

                });


                article.appendChild(options);

            }


            const answer =
                document.createElement("div");

            answer.className =
                "configured-question-answer";


            if (question.type === "essay") {

                answer.textContent =
                    "Marking method: manual lecturer review";

            } else if (
                question.type === "mathematical"
            ) {

                answer.textContent =

                    "Correct answer: " +

                    question.correctAnswer +

                    " | Tolerance: ±" +

                    (question.tolerance ?? 0.01);

            } else {

                answer.textContent =

                    "Correct answer: " +

                    question.correctAnswer;

            }


            article.appendChild(answer);


            if (editable) {

                const actions =
                    document.createElement("div");

                actions.className =
                    "configured-question-actions";


                actions.append(

                    createButton(

                        "Edit question",

                        "outline-button",

                        () => editExamQuestion(question.id)

                    ),

                    createButton(

                        "Remove question",

                        "material-remove-button",

                        () => removeExamQuestion(question.id)

                    )

                );


                article.appendChild(actions);

            }


            list.appendChild(article);

        });


        if (questions.length === 0) {

            const empty =
                document.createElement("p");

            empty.className = "muted";

            empty.textContent =
                "No examination questions have been configured.";

            list.appendChild(empty);

        }


        questionForm.hidden = !editable;


        if (!editable) {

            const notice =
                document.createElement("div");

            notice.className =
                "exam-record-protection";

            notice.textContent =

                "Question configuration is read-only. Only unprotected draft examinations may be modified.";

            list.appendChild(notice);

        }

    }


    // =========================================
    // Student registration management
    // =========================================


    function openRegistrationManagement(examId) {

        const exam = findManagedExam(examId);

        if (!exam) {
            return;
        }


        registrationExamId = examId;

        registrationPanel.hidden = false;

        questionBuilder.hidden = true;


        byId("registrationManagementExamTitle").textContent =
            exam.title;


        const list =
            byId("managedExamRegistrationList");

        list.replaceChildren();


        const registrations =
            getExamRegistrations().filter(
                registration =>
                    registration.examId === registrationExamId
            );


        if (registrations.length === 0) {

            const empty =
                document.createElement("div");

            empty.className = "empty-state";

            empty.textContent =
                "No student registrations have been recorded.";

            list.appendChild(empty);

        }


        registrations.forEach(function (registration) {

            const article =
                document.createElement("article");

            article.className =
                "managed-registration-record";


            const header =
                document.createElement("div");

            header.className =
                "exam-registration-header";


            const reference =
                document.createElement("span");

            reference.className =
                "material-course-label";

            reference.textContent = registration.id;


            const status =
                document.createElement("span");

            status.className =

                "status-label " +

                (
                    registration.status === "confirmed"

                        ? "registered"

                        : "cancelled"
                );


            status.textContent =
                registration.status === "confirmed"

                    ? "Confirmed"

                    : "Cancelled";


            header.append(reference, status);


            const student =
                document.createElement("h4");

            student.textContent =
                registration.studentName;


            const studentId =
                document.createElement("p");

            studentId.textContent =

                "Student ID: " +

                registration.studentId;


            const registered =
                document.createElement("p");

            registered.textContent =

                "Registered: " +

                formatAssignmentDate(
                    registration.registeredAt
                );


            const eligibility = getExamEligibility(

                registration.studentId,

                exam.courseId

            );


            const eligibilityText =
                document.createElement("p");

            eligibilityText.textContent =

                "Current coursework eligibility: " +

                (
                    eligibility.eligible

                        ? "Eligible"

                        : "Not eligible"
                );


            const submission =
                getExamSubmissions().find(
                    item =>

                        item.examId === exam.id &&

                        item.studentId === registration.studentId
                );


            const attempt =
                getExamAttempts().find(
                    item =>

                        item.examId === exam.id &&

                        item.studentId === registration.studentId &&

                        item.status === "in-progress"
                );


            const assessment =
                document.createElement("p");


            assessment.textContent =

                "Assessment status: " +

                (
                    registration.status !== "confirmed"

                        ? "Registration cancelled"

                        : submission

                            ? "Examination submitted"

                            : attempt

                                ? "Examination in progress"

                                : "Not started"
                );


            article.append(

                header,

                student,

                studentId,

                registered,

                eligibilityText,

                assessment

            );


            list.appendChild(article);

        });


        registrationPanel.scrollIntoView({

            behavior: "smooth",

            block: "start"

        });

    }


    // Page controls

    byId("resetManagedExamForm").addEventListener(

        "click",

        resetExamForm

    );


    byId("managedExamSearch").addEventListener(

        "input",

        renderManagedExams

    );


    byId("managedExamFilter").addEventListener(

        "change",

        renderManagedExams

    );


    byId("builderQuestionType").addEventListener(

        "change",

        updateQuestionTypeFields

    );


    byId("resetExamQuestionForm").addEventListener(

        "click",

        resetQuestionForm

    );


    byId("closeExamQuestionBuilder").addEventListener(

        "click",

        function () {

            questionBuilder.hidden = true;

            selectedExamId = null;

            resetQuestionForm();

        }

    );


    byId("closeRegistrationManagement").addEventListener(

        "click",

        function () {

            registrationPanel.hidden = true;

            registrationExamId = null;

        }

    );


    // Initial page setup

    populateCourseOptions();

    resetExamForm();

    resetQuestionForm();

    renderManagedExams();

}

// =========================================
// 21. Student academic results
// =========================================


// Initialise student results

document.addEventListener(
    "DOMContentLoaded",
    function () {

        if (!document.getElementById("studentResultList")) {
            return;
        }

        const currentUser = getCurrentUser();

        if (!currentUser ||
            currentUser.role !== "student") {
            return;
        }

        initialiseStudentResults(currentUser);

    }
);


// Validate assessment marks

function areValidResultMarks(marks, maximum) {

    return typeof marks === "number" &&

        Number.isFinite(marks) &&

        typeof maximum === "number" &&

        Number.isFinite(maximum) &&

        maximum > 0 &&

        marks >= 0 &&

        marks <= maximum;

}


// Retrieve student assessment results

function getStudentAssessmentResults(studentId) {

    const courses = getCourses();

    const assignments = getAssignments();

    const exams = getExams();

    const results = [];


    function getCourseName(courseId) {

        const course = courses.find(
            item => item.id === courseId
        );

        return course ? course.name : courseId;

    }


    // Assignment and coursework results

    getSubmissions()

        .filter(
            submission => submission.studentId === studentId
        )

        .forEach(function (submission) {

            const assignment = assignments.find(
                item => item.id === submission.assignmentId
            );

            if (!assignment ||
                assignment.courseId !== submission.courseId) {
                return;
            }


            const validMarks = areValidResultMarks(

                submission.marks,

                assignment.maxMarks

            );


            // Recognise the existing fictional demo result.
            // New results require explicit publication.

            const legacyDemoPublished =

                submission.id === "SUB-DEMO-001" &&

                submission.status === "reviewed" &&

                submission.published === undefined;


            const published = validMarks &&

                (
                    submission.published === true ||

                    legacyDemoPublished
                ) &&

                [
                    "reviewed",
                    "approved",
                    "published"

                ].includes(submission.status);


            const reviewed = validMarks &&

                [
                    "reviewed",
                    "approved",
                    "published"

                ].includes(submission.status);


            const status = published

                ? "published"

                : reviewed

                    ? "awaiting-publication"

                    : "awaiting-marking";


            results.push({

                id: submission.id,

                type: "assignment",

                assessmentId: assignment.id,

                courseId: assignment.courseId,

                courseName: getCourseName(
                    assignment.courseId
                ),

                title: assignment.title,

                assessmentType:
                    assignment.type || "Coursework",

                lecturer: assignment.lecturer,

                submittedAt: submission.submittedAt,

                status: status,

                maxMarks: assignment.maxMarks,

                marks: published
                    ? submission.marks
                    : null,

                feedback: published
                    ? submission.feedback || ""
                    : "",

                publishedAt: published
                    ? submission.publishedAt || null
                    : null,

                questionResults: []

            });

        });


    // Examination results

    getExamSubmissions()

        .filter(
            submission => submission.studentId === studentId
        )

        .forEach(function (submission) {

            const exam = exams.find(
                item => item.id === submission.examId
            );

            if (!exam ||
                exam.courseId !== submission.courseId) {
                return;
            }


            const finalMarks = submission.finalMarks;

            const validMarks = areValidResultMarks(

                finalMarks,

                exam.maxMarks

            );


            const reviewed = validMarks &&

                [
                    "reviewed",
                    "approved",
                    "marked",
                    "published"

                ].includes(submission.status);


            const published = reviewed &&

                submission.published === true;


            const status = published

                ? "published"

                : reviewed

                    ? "awaiting-publication"

                    : "awaiting-marking";


            results.push({

                id: submission.id,

                type: "examination",

                assessmentId: exam.id,

                courseId: exam.courseId,

                courseName: getCourseName(
                    exam.courseId
                ),

                title: exam.title,

                assessmentType: "Examination",

                lecturer: exam.lecturer,

                submittedAt: submission.submittedAt,

                status: status,

                maxMarks: exam.maxMarks,

                marks: published
                    ? finalMarks
                    : null,

                feedback: published
                    ? submission.feedback || ""
                    : "",

                publishedAt: published
                    ? submission.publishedAt || null
                    : null,

                questionResults:

                    published &&
                    Array.isArray(submission.questionResults)

                        ? submission.questionResults.map(
                            question => ({

                                questionId: question.questionId,

                                prompt: question.prompt,

                                marksAwarded:
                                    question.marksAwarded ??
                                    question.awardedMarks ??
                                    null,

                                maxMarks:
                                    question.maxMarks ??
                                    question.marks ??
                                    null,

                                feedback:
                                    question.feedback || ""

                            })
                        )

                        : []

            });

        });


    return results.sort(
        function (a, b) {

            return (

                new Date(b.submittedAt).getTime() || 0

            ) - (

                new Date(a.submittedAt).getTime() || 0

            );

        }
    );

}


// Student results interface

function initialiseStudentResults(currentUser) {

    const byId = id => document.getElementById(id);

    const resultList = byId("studentResultList");

    const detailsPanel = byId("studentResultDetails");

    let selectedResult = null;

    let restrictedCourse = false;


    const statusNames = {

        published: "Published",

        "awaiting-marking": "Awaiting marking",

        "awaiting-publication": "Awaiting publication"

    };


    function getResults() {

        return getStudentAssessmentResults(
            currentUser.id
        );

    }


    function getPercentage(result) {

        if (result.status !== "published" ||

            !areValidResultMarks(
                result.marks,
                result.maxMarks
            )) {

            return null;

        }

        return result.marks / result.maxMarks * 100;

    }


    function formatPercentage(value) {

        return Number(value.toFixed(1)) + "%";

    }


    function getAverage(results) {

        const percentages = results

            .map(getPercentage)

            .filter(value => value !== null);


        if (percentages.length === 0) {
            return null;
        }


        return percentages.reduce(

            (total, value) => total + value,

            0

        ) / percentages.length;

    }


    // Populate course filters

    function populateResultCourses() {

        const select = byId("studentResultCourse");

        const courseMap = new Map();


        getStudentCourses(currentUser.id)

            .forEach(function (course) {

                courseMap.set(
                    course.id,
                    course.name
                );

            });


        // Preserve access to the student's own
        // historical academic records.

        getResults().forEach(function (result) {

            courseMap.set(

                result.courseId,

                result.courseName

            );

        });


        courseMap.forEach(function (name, id) {

            const option =
                document.createElement("option");

            option.value = id;

            option.textContent = id + " — " + name;

            select.appendChild(option);

        });

    }


    // Update summary statistics

    function updateResultStatistics(results) {

        const published = results.filter(
            result => result.status === "published"
        );


        byId("publishedResultCount").textContent =
            published.length;


        byId("awaitingMarkingCount").textContent =

            results.filter(

                result =>
                    result.status === "awaiting-marking"

            ).length;


        byId("awaitingPublicationCount").textContent =

            results.filter(

                result =>
                    result.status === "awaiting-publication"

            ).length;


        const average = getAverage(published);


        byId("averagePublishedResult").textContent =

            average === null

                ? "—"

                : formatPercentage(average);

    }


    // Display performance by course

    function renderAcademicPerformance(results) {

        const list = byId("academicPerformanceList");

        list.replaceChildren();


        const published = results.filter(
            result => result.status === "published"
        );


        const courseIds = [

            ...new Set(
                published.map(
                    result => result.courseId
                )
            )

        ];


        byId("academicPerformanceEmpty").hidden =
            courseIds.length > 0;


        courseIds.forEach(function (courseId) {

            const courseResults = published.filter(

                result => result.courseId === courseId

            );


            const average = getAverage(courseResults);


            const article =
                document.createElement("article");

            article.className =
                "academic-performance-record";


            const heading =
                document.createElement("div");

            heading.className =
                "academic-performance-heading";


            const title =
                document.createElement("strong");

            title.textContent =

                courseId + " — " +

                courseResults[0].courseName;


            const percentage =
                document.createElement("span");

            percentage.className =
                "academic-performance-percentage";

            percentage.textContent =
                formatPercentage(average);


            heading.append(title, percentage);


            const track =
                document.createElement("div");

            track.className =
                "academic-performance-track";

            track.setAttribute("role", "progressbar");

            track.setAttribute(
                "aria-label",
                title.textContent + " average result"
            );

            track.setAttribute("aria-valuemin", "0");

            track.setAttribute("aria-valuemax", "100");

            track.setAttribute(
                "aria-valuenow",
                average.toFixed(1)
            );


            const fill =
                document.createElement("div");

            fill.className =
                "academic-performance-fill";

            fill.style.width = average + "%";


            track.appendChild(fill);


            const caption =
                document.createElement("p");

            caption.className = "muted";

            caption.textContent =

                courseResults.length +

                " published assessment(s)";


            article.append(

                heading,

                track,

                caption

            );


            list.appendChild(article);

        });

    }


    // Display assessment results

    function renderStudentResults() {

        const allResults = getResults();


        updateResultStatistics(allResults);

        renderAcademicPerformance(allResults);


        const search = byId("studentResultSearch")

            .value.trim().toLowerCase();


        const course =
            byId("studentResultCourse").value;

        const type =
            byId("studentResultType").value;

        const status =
            byId("studentResultStatus").value;


        const filtered = restrictedCourse

            ? []

            : allResults.filter(function (result) {

                const searchable = [

                    result.title,

                    result.courseId,

                    result.courseName,

                    result.assessmentType

                ].join(" ").toLowerCase();


                return searchable.includes(search) &&

                    (
                        course === "all" ||
                        result.courseId === course
                    ) &&

                    (
                        type === "all" ||
                        result.type === type
                    ) &&

                    (
                        status === "all" ||
                        result.status === status
                    );

            });


        resultList.replaceChildren();


        filtered.forEach(function (result) {

            const article =
                document.createElement("article");

            article.className =

                "student-result-record " +

                result.status;


            const header =
                document.createElement("div");

            header.className =
                "student-result-header";


            const courseLabel =
                document.createElement("span");

            courseLabel.className =
                "material-course-label";

            courseLabel.textContent =
                result.courseId;


            const badge =
                document.createElement("span");

            badge.className =

                "status-label " +

                result.status;

            badge.textContent =
                statusNames[result.status];


            header.append(courseLabel, badge);


            const title =
                document.createElement("h3");

            title.textContent = result.title;


            const metadata =
                document.createElement("p");

            metadata.textContent =

                result.courseName +

                " · " +

                result.assessmentType;


            article.append(

                header,

                title,

                metadata

            );


            if (result.submittedAt &&

                Number.isFinite(
                    new Date(result.submittedAt).getTime()
                )) {

                const submitted =
                    document.createElement("p");

                submitted.textContent =

                    "Submitted: " +

                    formatAssignmentDate(
                        result.submittedAt
                    );

                article.appendChild(submitted);

            }


            if (result.status === "published") {

                const marks =
                    document.createElement("div");

                marks.className =
                    "student-result-marks";


                const percentage =
                    document.createElement("strong");

                percentage.textContent =

                    formatPercentage(
                        getPercentage(result)
                    );


                const score =
                    document.createElement("span");

                score.textContent =

                    result.marks + " / " +

                    result.maxMarks + " marks";


                marks.append(percentage, score);


                const actions =
                    document.createElement("div");

                actions.className =
                    "student-result-actions";


                const button =
                    document.createElement("button");

                button.type = "button";

                button.className = "service-button";

                button.textContent =
                    "View result and feedback";


                button.addEventListener(

                    "click",

                    function () {

                        openResultDetails(

                            result.id,

                            result.type

                        );

                    }

                );


                actions.appendChild(button);

                article.append(marks, actions);

            } else {

                const notice =
                    document.createElement("div");

                notice.className =
                    "result-pending-notice";


                notice.textContent =

                    result.status === "awaiting-marking"

                        ? "Your assessment has been received and is awaiting academic review."

                        : "Marking has been completed. Your final result will become available after publication.";


                article.appendChild(notice);

            }


            resultList.appendChild(article);

        });


        byId("studentResultCount").textContent =

            "Showing " +

            filtered.length +

            " assessment result(s).";


        byId("studentResultEmpty").hidden =
            filtered.length !== 0;


        // Close details if the result is no longer
        // available within the current selection.

        if (selectedResult &&

            !filtered.some(

                result =>

                    result.id === selectedResult.id &&

                    result.type === selectedResult.type &&

                    result.status === "published"

            )) {

            closeResultDetails();

        }

    }


    // Close result details

    function closeResultDetails() {

        selectedResult = null;

        detailsPanel.hidden = true;


        [

            "selectedResultCourse",

            "selectedResultTitle",

            "selectedResultMarks",

            "selectedResultPercentage",

            "selectedResultFeedback",

            "selectedResultPublishedDate"

        ].forEach(function (id) {

            byId(id).textContent = "";

        });


        byId("resultQuestionList").replaceChildren();

        byId("resultQuestionBreakdown").hidden = true;

    }


    // Open published assessment details

    function openResultDetails(resultId, resultType) {

        const result = getResults().find(

            item =>

                item.id === resultId &&

                item.type === resultType &&

                item.status === "published"

        );


        if (!result || restrictedCourse) {

            closeResultDetails();

            return;

        }


        selectedResult = {

            id: resultId,

            type: resultType

        };


        byId("selectedResultCourse").textContent =

            result.courseId +

            " — " +

            result.courseName;


        byId("selectedResultTitle").textContent =
            result.title;


        byId("selectedResultMarks").textContent =

            result.marks +

            " / " +

            result.maxMarks;


        byId("selectedResultPercentage").textContent =

            formatPercentage(
                getPercentage(result)
            );


        byId("selectedResultFeedback").textContent =

            result.feedback ||

            "No additional lecturer feedback has been provided.";


        byId("selectedResultPublishedDate").textContent =

            result.publishedAt &&

            Number.isFinite(
                new Date(result.publishedAt).getTime()
            )

                ? "Published: " +

                    formatAssignmentDate(
                        result.publishedAt
                    )

                : "Publication date not recorded.";


        // Examination marking breakdown

        const questionList =
            byId("resultQuestionList");

        questionList.replaceChildren();


        const validQuestions = result.questionResults.filter(

            question => areValidResultMarks(

                question.marksAwarded,

                question.maxMarks

            )

        );


        byId("resultQuestionBreakdown").hidden =

            result.type !== "examination" ||

            validQuestions.length === 0;


        validQuestions.forEach(
            function (question, index) {

                const article =
                    document.createElement("article");

                article.className =
                    "result-question-record";


                const title =
                    document.createElement("h4");

                title.textContent =

                    "Question " +

                    (index + 1);


                const marks =
                    document.createElement("p");

                marks.textContent =

                    "Marks awarded: " +

                    question.marksAwarded +

                    " / " +

                    question.maxMarks;


                article.append(title);


                if (question.prompt) {

                    const prompt =
                        document.createElement("p");

                    prompt.textContent =
                        question.prompt;

                    article.appendChild(prompt);

                }


                article.appendChild(marks);


                if (question.feedback) {

                    const feedback =
                        document.createElement("p");

                    feedback.textContent =

                        "Feedback: " +

                        question.feedback;

                    article.appendChild(feedback);

                }


                questionList.appendChild(article);

            }
        );


        detailsPanel.hidden = false;


        detailsPanel.scrollIntoView({

            behavior: "smooth",

            block: "start"

        });

    }


    // Restrict unauthorised course requests

    function checkRequestedCourse() {

        const parameters =
            new URLSearchParams(window.location.search);

        const requestedCourse =
            parameters.get("course");


        if (!requestedCourse) {
            return;
        }


        const allowed = Array.from(

            byId("studentResultCourse").options

        ).some(

            option =>

                option.value !== "all" &&

                option.value === requestedCourse

        );


        if (allowed) {

            byId("studentResultCourse").value =
                requestedCourse;

        } else {

            restrictedCourse = true;


            const feedback =
                byId("studentResultAccessFeedback");

            feedback.textContent =

                "You do not have access to results for the requested course.";


            feedback.className =
                "feedback-message error";

            feedback.hidden = false;

        }

    }


    // Reset result filters

    function resetResultFilters() {

        restrictedCourse = false;

        byId("studentResultSearch").value = "";

        byId("studentResultCourse").value = "all";

        byId("studentResultType").value = "all";

        byId("studentResultStatus").value = "all";

        byId("studentResultAccessFeedback").hidden = true;


        const url = new URL(window.location.href);

        url.searchParams.delete("course");


        try {

            window.history.replaceState(

                null,

                "",

                url.href

            );

        } catch (error) {

            // Filtering remains available even if
            // the browser restricts URL updates.

        }


        closeResultDetails();

        renderStudentResults();

    }


    // Page controls

    byId("studentResultSearch").addEventListener(

        "input",

        renderStudentResults

    );


    [

        "studentResultCourse",

        "studentResultType",

        "studentResultStatus"

    ].forEach(function (id) {

        byId(id).addEventListener(

            "change",

            renderStudentResults

        );

    });


    byId("resetStudentResultFilters").addEventListener(

        "click",

        resetResultFilters

    );


    byId("closeStudentResultDetails").addEventListener(

        "click",

        closeResultDetails

    );


    // Refresh records when returning to the page

    window.addEventListener(

        "pageshow",

        function () {

            closeResultDetails();

            renderStudentResults();

        }

    );


    // Refresh when shared browser records change

    window.addEventListener(

        "storage",

        function (event) {

            if (

                event.key === null ||

                [

                    "nordwestSubmissions",

                    "nordwestExamSubmissions",

                    "nordwestCourses",

                    "nordwestAssignments",

                    "nordwestExams"

                ].includes(event.key)

            ) {

                closeResultDetails();

                renderStudentResults();

            }

        }

    );


    // Initial page setup

    populateResultCourses();

    checkRequestedCourse();

    renderStudentResults();

}

// =========================================
// 22. Marking and assessment
// =========================================


// Retrieve authorised lecturer submissions

function getLecturerAssessmentRecords(lecturerId) {

    const courses = getCourses().filter(
        course => course.lecturerId === lecturerId
    );

    const courseIds = courses.map(course => course.id);

    const assignments = getAssignments();

    const exams = getExams();

    const records = [];


    function getStatus(submission, type) {

        const legacyPublished =

            type === "assignment" &&

            submission.id === "SUB-DEMO-001" &&

            submission.status === "reviewed" &&

            submission.published === undefined;


        if (submission.published === true ||
            legacyPublished) {

            return "published";

        }

        if ([
            "reviewed",
            "approved",
            "marked"
        ].includes(submission.status)) {

            return "reviewed";

        }

        return "pending";

    }


    // Coursework submissions

    getSubmissions().forEach(function (submission) {

        const assignment = assignments.find(

            item =>

                item.id === submission.assignmentId &&

                item.lecturerId === lecturerId &&

                item.courseId === submission.courseId &&

                courseIds.includes(item.courseId)

        );

        if (!assignment) {
            return;
        }

        records.push({

            id: submission.id,

            type: "assignment",

            courseId: assignment.courseId,

            title: assignment.title,

            maxMarks: assignment.maxMarks,

            marks: submission.marks,

            studentId: submission.studentId,

            studentName: submission.studentName,

            submittedAt: submission.submittedAt,

            status: getStatus(submission, "assignment"),

            assessment: assignment,

            submission: submission

        });

    });


    // Examination submissions

    getExamSubmissions().forEach(function (submission) {

        const exam = exams.find(

            item =>

                item.id === submission.examId &&

                item.lecturerId === lecturerId &&

                item.courseId === submission.courseId &&

                courseIds.includes(item.courseId)

        );

        if (!exam) {
            return;
        }

        records.push({

            id: submission.id,

            type: "examination",

            courseId: exam.courseId,

            title: exam.title,

            maxMarks: submission.maxMarks,

            marks: submission.finalMarks,

            studentId: submission.studentId,

            studentName: submission.studentName,

            submittedAt: submission.submittedAt,

            status: getStatus(submission, "examination"),

            assessment: exam,

            submission: submission

        });

    });


    return records.sort(

        (a, b) =>

            new Date(b.submittedAt) -

            new Date(a.submittedAt)

    );

}


// Initialise marking page

document.addEventListener("DOMContentLoaded", function () {

    if (!document.getElementById("markingSubmissionList")) {
        return;
    }

    const currentUser = getCurrentUser();

    if (!currentUser ||
        currentUser.role !== "lecturer") {
        return;
    }

    initialiseLecturerMarking(currentUser);

});


function initialiseLecturerMarking(currentUser) {

    const byId = id => document.getElementById(id);

    let selectedRecord = null;

    let selectedSnapshot = null;

    let objectiveResult = null;

    let essayInputs = [];

    let markingSuggestion = null;


    const statusNames = {

        pending: "Awaiting marking",

        reviewed: "Awaiting publication",

        published: "Published"

    };


    function getRecords() {

        return getLecturerAssessmentRecords(
            currentUser.id
        );

    }


    function findRecord(id, type) {

        return getRecords().find(

            record =>

                record.id === id &&

                record.type === type

        );

    }


    function showFeedback(id, message, type) {

        const element = byId(id);

        element.textContent = message;

        element.className =
            "feedback-message " + type;

        element.hidden = false;

    }


    // Populate course filter

    getCourses()

        .filter(
            course => course.lecturerId === currentUser.id
        )

        .forEach(function (course) {

            const option =
                document.createElement("option");

            option.value = course.id;

            option.textContent =
                course.id + " — " + course.name;

            byId("markingCourseFilter").appendChild(option);

        });


    // Update statistics

    function updateStatistics(records) {

        byId("markingTotalCount").textContent =
            records.length;

        byId("markingPendingCount").textContent =
            records.filter(
                record => record.status === "pending"
            ).length;

        byId("markingReviewedCount").textContent =
            records.filter(
                record => record.status === "reviewed"
            ).length;

        byId("markingPublishedCount").textContent =
            records.filter(
                record => record.status === "published"
            ).length;

    }


    // Display submissions

    function renderSubmissions() {

        const records = getRecords();

        updateStatistics(records);

        const search =
            byId("markingSearch").value.trim().toLowerCase();

        const course = byId("markingCourseFilter").value;

        const type = byId("markingTypeFilter").value;

        const status = byId("markingStatusFilter").value;


        const filtered = records.filter(function (record) {

            const text = [

                record.studentName,

                record.studentId,

                record.title,

                record.courseId

            ].join(" ").toLowerCase();


            return text.includes(search) &&

                (course === "all" || record.courseId === course) &&

                (type === "all" || record.type === type) &&

                (status === "all" || record.status === status);

        });


        const list = byId("markingSubmissionList");

        list.replaceChildren();


        filtered.forEach(function (record) {

            const article = document.createElement("article");

            article.className =
                "marking-submission-record " + record.status;


            const header = document.createElement("div");

            header.className = "student-result-header";


            const courseLabel = document.createElement("span");

            courseLabel.className = "material-course-label";

            courseLabel.textContent = record.courseId;


            const badge = document.createElement("span");

            badge.className = "status-label " +

                (
                    record.status === "published"

                        ? "published"

                        : record.status === "reviewed"

                            ? "awaiting-publication"

                            : "awaiting-marking"
                );

            badge.textContent = statusNames[record.status];


            header.append(courseLabel, badge);


            const title = document.createElement("h3");

            title.textContent = record.title;


            const student = document.createElement("p");

            student.textContent =

                record.studentName + " · " + record.studentId;


            const typeText = document.createElement("p");

            typeText.textContent =

                record.type === "assignment"

                    ? "Coursework"

                    : "Examination";


            const submitted = document.createElement("p");

            submitted.textContent =

                "Submitted: " +

                formatAssignmentDate(record.submittedAt);


            article.append(

                header,

                title,

                student,

                typeText,

                submitted

            );


            if (areValidResultMarks(
                record.marks,
                record.maxMarks
            )) {

                const marks = document.createElement("p");

                marks.textContent =

                    "Awarded marks: " +

                    record.marks + " / " + record.maxMarks;

                article.appendChild(marks);

            }


            const actions = document.createElement("div");

            actions.className = "student-result-actions";


            const button = document.createElement("button");

            button.type = "button";

            button.className = "service-button";

            button.textContent =

                record.status === "published"

                    ? "View assessment"

                    : record.status === "reviewed"

                        ? "Review marking"

                        : "Mark submission";


            button.addEventListener("click", function () {

                openWorkspace(record.id, record.type);

            });


            actions.appendChild(button);

            article.appendChild(actions);

            list.appendChild(article);

        });


        byId("markingResultCount").textContent =

            "Showing " + filtered.length + " submission(s).";


        byId("markingEmptyState").hidden =
            filtered.length !== 0;

    }


    // Close marking workspace

    function closeWorkspace() {

        selectedRecord = null;

        selectedSnapshot = null;

        objectiveResult = null;

        essayInputs = [];

        markingSuggestion = null;


        byId("lecturerMarkingForm").reset();

        byId("markingQuestionList").replaceChildren();

        byId("markingSuggestionOutput").textContent = "";

        byId("markingSuggestionOutput").hidden = true;

        byId("markingWorkspaceFeedback").hidden = true;

        byId("markingWorkspace").hidden = true;

    }


    // Open assessment workspace

    function openWorkspace(id, type) {

        const record = findRecord(id, type);

        if (!record) {

            showFeedback(

                "markingListFeedback",

                "You do not have access to this submission.",

                "error"

            );

            return;

        }


        closeWorkspace();

        selectedRecord = record;

        selectedSnapshot = JSON.stringify(record);

        const submission = record.submission;

        const readOnly = record.status === "published";


        byId("markingSelectedCourse").textContent =
            record.courseId;

        byId("markingSelectedTitle").textContent =
            record.title;

        byId("markingSelectedStudent").textContent =

            "Student: " + record.studentName +

            " (" + record.studentId + ")";

        byId("markingSelectedReference").textContent =
            "Submission reference: " + record.id;

        byId("markingSelectedDate").textContent =

            "Submitted: " +

            formatAssignmentDate(record.submittedAt);


        byId("lecturerMaximumMarks").value =
            record.maxMarks;

        byId("lecturerAwardedMarks").max =
            record.maxMarks;

        byId("lecturerAwardedMarks").value =

            areValidResultMarks(
                record.marks,
                record.maxMarks
            )

                ? record.marks

                : "";


        byId("lecturerAssessmentFeedback").value =
            submission.feedback || "";


        byId("assignmentMarkingPanel").hidden =
            type !== "assignment";

        byId("examinationMarkingPanel").hidden =
            type !== "examination";


        byId("courseworkCompletionPanel").hidden =

            type !== "assignment" ||

            !record.assessment.courseworkId ||

            readOnly;


        byId("confirmCourseworkCompletion").checked =

            submission.courseworkCompleted === true;


        byId("lecturerAwardedMarks").readOnly =
            type === "examination" || readOnly;

        byId("lecturerAssessmentFeedback").readOnly =
            readOnly;

        byId("confirmLecturerReview").disabled =
            readOnly;

        byId("confirmLecturerReview").checked =
            readOnly;

        byId("saveLecturerAssessment").hidden =
            readOnly;

        byId("markingAiPanel").hidden =
            readOnly;


        if (type === "assignment") {

            byId("markingSubmissionFilename").textContent =

                "File: " +

                (submission.filename || "No filename recorded");


            byId("markingSubmissionComment").textContent =

                "Student comment: " +

                (submission.comment || "No comment provided");

        } else {

            renderExaminationQuestions(record);

        }


        updatePercentage();

        byId("markingWorkspace").hidden = false;


        if (readOnly) {

            showFeedback(

                "markingWorkspaceFeedback",

                "This result has already been published and is read-only.",

                "success"

            );

        }


        byId("markingWorkspace").scrollIntoView({

            behavior: "smooth",

            block: "start"

        });

    }


    // Download coursework submission

    byId("downloadMarkingSubmission").addEventListener(

        "click",

        function () {

            if (!selectedRecord ||
                selectedRecord.type !== "assignment") {
                return;
            }


            const record = findRecord(

                selectedRecord.id,

                "assignment"

            );

            if (!record) {
                return;
            }


            const submission = record.submission;

            const link = document.createElement("a");

            let objectUrl = null;


            if (typeof submission.dataUrl === "string" &&

                /^data:[^,]*;base64,/i.test(submission.dataUrl)) {

                link.href = submission.dataUrl;

            } else if (
                typeof submission.content === "string"
            ) {

                const blob = new Blob(

                    [submission.content],

                    { type: "text/plain;charset=utf-8" }

                );

                objectUrl = URL.createObjectURL(blob);

                link.href = objectUrl;

            } else {

                showFeedback(

                    "markingWorkspaceFeedback",

                    "The submitted file is unavailable.",

                    "error"

                );

                return;

            }


            link.download =
                submission.filename || "submission.txt";

            document.body.appendChild(link);

            link.click();

            link.remove();


            if (objectUrl) {

                setTimeout(

                    () => URL.revokeObjectURL(objectUrl),

                    1000

                );

            }

        }

    );


    // Render examination questions

    function renderExaminationQuestions(record) {

        const submission = record.submission;

        const questions = submission.questions;

        const list = byId("markingQuestionList");

        list.replaceChildren();

        essayInputs = [];


        if (!validateExamQuestions(
            questions,
            record.maxMarks
        )) {

            objectiveResult = null;

            byId("saveLecturerAssessment").hidden = true;

            showFeedback(

                "markingWorkspaceFeedback",

                "Marking blocked: the examination question snapshot is invalid.",

                "error"

            );

            return;

        }


        // Recalculate objective marks using
        // the original examination question snapshot.

        objectiveResult = automaticallyMarkExam(

            questions,

            submission.answers || {}

        );


        byId("markingObjectiveScore").textContent =

            objectiveResult.objectiveMarks +

            " / " +

            objectiveResult.objectiveMaxMarks;


        byId("markingManualMaximum").textContent =
            objectiveResult.manualMaxMarks;


        byId("markingExamMaximum").textContent =
            record.maxMarks;


        questions.forEach(function (question, index) {

            const result = objectiveResult.questionResults.find(

                item => item.questionId === question.id

            );


            const article = document.createElement("article");

            article.className = "marking-question-record";


            const label = document.createElement("span");

            label.className = "material-course-label";

            label.textContent =

                question.type + " · " +

                question.marks + " marks";


            const title = document.createElement("h4");

            title.textContent =

                "Question " + (index + 1) +

                " — " + question.prompt;


            const answerBox = document.createElement("div");

            answerBox.className = "marking-answer-box";


            const answerHeading = document.createElement("strong");

            answerHeading.textContent = "Student answer";


            const answer = document.createElement("p");

            const studentAnswer =
                submission.answers?.[question.id];

            answer.textContent =

                hasExamAnswer(studentAnswer)

                    ? String(studentAnswer)

                    : "No answer submitted";


            answerBox.append(answerHeading, answer);

            article.append(label, title, answerBox);


            if (question.type !== "essay") {

                const automatic = document.createElement("div");

                automatic.className =
                    "marking-objective-result";

                automatic.textContent =

                    "Correct answer: " +

                    question.correctAnswer +

                    " | Automatically awarded: " +

                    result.awardedMarks +

                    " / " +

                    question.marks;


                article.appendChild(automatic);

            } else {

                const previous =

                    (submission.questionResults || []).find(

                        item => item.questionId === question.id

                    );


                const fields = document.createElement("div");

                fields.className = "marking-manual-fields";


                const markLabel = document.createElement("label");

                markLabel.textContent =

                    "Awarded essay marks (maximum " +

                    question.marks + ")";


                const markInput = document.createElement("input");

                markInput.type = "number";

                markInput.id = "essayMark-" + index;

                markInput.min = "0";

                markInput.max = question.marks;

                markInput.step = "0.01";

                markInput.required = true;

                markInput.readOnly =
                    record.status === "published";

                markInput.value =
                    previous?.awardedMarks ?? "";


                markLabel.htmlFor = markInput.id;


                const feedbackLabel =
                    document.createElement("label");

                feedbackLabel.textContent = "Question feedback";


                const feedbackInput =
                    document.createElement("textarea");

                feedbackInput.id = "essayFeedback-" + index;

                feedbackInput.rows = 3;

                feedbackInput.maxLength = 1500;

                feedbackInput.readOnly =
                    record.status === "published";

                feedbackInput.value =
                    previous?.feedback || "";


                feedbackLabel.htmlFor = feedbackInput.id;


                const markGroup = document.createElement("div");

                markGroup.className = "form-group";

                markGroup.append(markLabel, markInput);


                const feedbackGroup =
                    document.createElement("div");

                feedbackGroup.className = "form-group";

                feedbackGroup.append(
                    feedbackLabel,
                    feedbackInput
                );


                fields.append(markGroup, feedbackGroup);

                article.appendChild(fields);


                essayInputs.push({

                    question: question,

                    markInput: markInput,

                    feedbackInput: feedbackInput

                });


                markInput.addEventListener(

                    "input",

                    updateExaminationTotal

                );

            }


            list.appendChild(article);

        });


        updateExaminationTotal();

    }


    // Calculate final examination marks

    function updateExaminationTotal() {

        if (!objectiveResult) {
            return;
        }

        let total = objectiveResult.objectiveMarks;

        let complete = true;


        essayInputs.forEach(function (item) {

            const raw = item.markInput.value;

            const marks = Number(raw);


            if (!raw.trim() ||

                !areValidResultMarks(
                    marks,
                    item.question.marks
                )) {

                complete = false;

            } else {

                total += marks;

            }

        });


        byId("lecturerAwardedMarks").value =

            complete

                ? Number(total.toFixed(2))

                : "";


        updatePercentage();

    }


    // Calculate displayed percentage

    function updatePercentage() {

        const raw = byId("lecturerAwardedMarks").value;

        const marks = Number(raw);

        const maximum =
            Number(byId("lecturerMaximumMarks").value);


        byId("lecturerMarkingPercentage").textContent =

            raw.trim() &&

            areValidResultMarks(marks, maximum)

                ? "Result: " +

                    Number(
                        (marks / maximum * 100).toFixed(2)
                    ) + "%"

                : "Result: —";

    }


    byId("lecturerAwardedMarks").addEventListener(

        "input",

        updatePercentage

    );


    // Simulated AI assessment guidance

    byId("generateMarkingSuggestion").addEventListener(

        "click",

        function () {

            if (!selectedRecord) {
                return;
            }

            const record = findRecord(

                selectedRecord.id,

                selectedRecord.type

            );

            if (!record ||
                record.status === "published") {
                return;
            }


            let guidance;


            if (record.type === "assignment") {

                guidance =

                    "ILLUSTRATIVE ASSESSMENT RUBRIC\n\n" +

                    "Subject knowledge and understanding: 30%\n" +

                    "Application of concepts: 30%\n" +

                    "Critical analysis: 25%\n" +

                    "Structure and academic communication: 15%\n\n" +

                    "Suggested review approach:\n" +

                    "Check whether the submission addresses the assessment instructions, " +

                    "supports its arguments and applies relevant academic concepts.\n\n" +

                    "The submitted document has not been analysed by an AI model. " +

                    "No grade has been assigned automatically.";

            } else {

                guidance =

                    "ILLUSTRATIVE ESSAY MARKING GUIDANCE\n\n" +

                    "Subject understanding: 30%\n" +

                    "Relevance and completeness: 30%\n" +

                    "Analysis and application: 25%\n" +

                    "Clarity and organisation: 15%\n\n" +

                    "Review each written answer against the question requirements. " +

                    "Award marks according to demonstrated understanding and supporting explanations.\n\n" +

                    "Objective marks remain separate from manual essay assessment. " +

                    "No AI-generated grade has been applied.";

            }


            markingSuggestion = {

                mode: "simulated-rubric",

                generatedAt: new Date().toISOString(),

                guidance: guidance

            };


            byId("markingSuggestionOutput").textContent =
                guidance;

            byId("markingSuggestionOutput").hidden = false;

        }

    );


    // Save reviewed assessment

    byId("lecturerMarkingForm").addEventListener(

        "submit",

        function (event) {

            event.preventDefault();


            if (!selectedRecord) {
                return;
            }


            const record = findRecord(

                selectedRecord.id,

                selectedRecord.type

            );


            if (!record ||
                record.status === "published" ||

                JSON.stringify(record) !== selectedSnapshot) {

                showFeedback(

                    "markingWorkspaceFeedback",

                    "The assessment is published, unavailable or has changed. Reopen it before saving.",

                    "error"

                );

                return;

            }


            const raw = byId("lecturerAwardedMarks").value;

            const marks = Number(raw);

            const feedback =

                byId("lecturerAssessmentFeedback")

                    .value.trim();


            if (!raw.trim() ||

                !areValidResultMarks(
                    marks,
                    record.maxMarks
                ) ||

                !feedback ||

                !byId("confirmLecturerReview").checked) {

                showFeedback(

                    "markingWorkspaceFeedback",

                    "Provide valid marks, academic feedback and lecturer confirmation.",

                    "error"

                );

                return;

            }


            const reviewedAt = new Date().toISOString();

            const common = {

                feedback: feedback,

                status: "reviewed",

                published: false,

                reviewedAt: reviewedAt,

                reviewedBy: currentUser.id,

                aiSuggestion:

                    markingSuggestion ||

                    record.submission.aiSuggestion ||

                    null

            };


            try {

                if (record.type === "assignment") {

                    saveAssignmentReview(

                        record,

                        marks,

                        common

                    );

                } else {

                    saveExaminationReview(

                        record,

                        marks,

                        common

                    );

                }


                renderSubmissions();

                openWorkspace(record.id, record.type);


                showFeedback(

                    "markingWorkspaceFeedback",

                    "Assessment reviewed successfully. The result is awaiting publication.",

                    "success"

                );

            } catch (error) {

                showFeedback(

                    "markingWorkspaceFeedback",

                    error.message ||

                    "Unable to save the reviewed assessment.",

                    "error"

                );

            }

        }

    );


    // Save coursework review and completion

    function saveAssignmentReview(record, marks, common) {

        const previousSubmissions = getSubmissions();

        const previousCourses = getCourses();

        const courseworkId = record.assessment.courseworkId;

        const complete = Boolean(

            courseworkId &&

            byId("confirmCourseworkCompletion").checked

        );


        let updatedCourses = previousCourses;


        if (complete) {

            const course = previousCourses.find(

                item =>

                    item.id === record.courseId &&

                    item.lecturerId === currentUser.id

            );


            if (!course ||

                !course.enrolledStudents.includes(record.studentId) ||

                !course.coursework.some(
                    item => item.id === courseworkId
                )) {

                throw new Error(

                    "The associated coursework requirement or enrolment is unavailable."

                );

            }


            // The current prototype uses one demo student.
            // Prevent shared completion changes in
            // courses containing multiple students.

            if (course.enrolledStudents.length !== 1) {

                throw new Error(

                    "Individual coursework tracking is required before updating a multi-student course."

                );

            }


            updatedCourses = previousCourses.map(

                item => item.id === course.id

                    ? {

                        ...item,

                        coursework: item.coursework.map(

                            requirement =>

                                requirement.id === courseworkId

                                    ? {

                                        ...requirement,

                                        completed: true

                                    }

                                    : requirement

                        )

                    }

                    : item

            );

        }


        const updatedSubmissions = previousSubmissions.map(

            submission => submission.id === record.id

                ? {

                    ...submission,

                    ...common,

                    marks: marks,

                    courseworkCompleted:

                        complete ||

                        submission.courseworkCompleted === true

                }

                : submission

        );


        // Save the assessment first, then coursework.
        // Attempt rollback if the second operation fails.

        saveSubmissions(updatedSubmissions);


        if (complete) {

            try {

                saveManagedCourses(updatedCourses);

            } catch (error) {

                try {

                    saveSubmissions(previousSubmissions);

                } catch (rollbackError) {

                    throw new Error(

                        "Storage update failed and rollback was unsuccessful. Check the saved records."

                    );

                }

                throw new Error(

                    "Coursework progress could not be updated. The assessment change was rolled back."

                );

            }

        }

    }


    // Save examination review

    function saveExaminationReview(record, marks, common) {

        const submission = record.submission;

        const questions = submission.questions;


        if (!validateExamQuestions(
            questions,
            record.maxMarks
        )) {

            throw new Error(
                "Invalid examination question configuration."
            );

        }


        const automatic = automaticallyMarkExam(

            questions,

            submission.answers || {}

        );


        let manualMarks = 0;


        const questionResults = automatic.questionResults.map(

            result => {

                const question = questions.find(

                    item => item.id === result.questionId

                );


                if (result.type !== "essay") {

                    return {

                        ...result,

                        prompt: question.prompt

                    };

                }


                const input = essayInputs.find(

                    item =>

                        item.question.id === result.questionId

                );


                if (!input ||

                    !input.markInput.value.trim() ||

                    !areValidResultMarks(

                        Number(input.markInput.value),

                        question.marks

                    )) {

                    throw new Error(

                        "Every essay question requires valid awarded marks."

                    );

                }


                const awarded =
                    Number(input.markInput.value);


                manualMarks += awarded;


                return {

                    ...result,

                    prompt: question.prompt,

                    awardedMarks: awarded,

                    feedback: input.feedbackInput.value.trim(),

                    markingStatus: "manually-reviewed"

                };

            }

        );


        const finalMarks = Number(

            (
                automatic.objectiveMarks + manualMarks
            ).toFixed(2)

        );


        if (!areValidResultMarks(
            finalMarks,
            record.maxMarks
        ) ||

            Math.abs(finalMarks - marks) > 0.000001) {

            throw new Error(

                "The final examination total is inconsistent with the awarded question marks."

            );

        }


        const submissions = getExamSubmissions().map(

            item => item.id === record.id

                ? {

                    ...item,

                    ...common,

                    objectiveMarks: automatic.objectiveMarks,

                    objectiveMaxMarks: automatic.objectiveMaxMarks,

                    manualMaxMarks: automatic.manualMaxMarks,

                    manualMarks: Number(manualMarks.toFixed(2)),

                    finalMarks: finalMarks,

                    questionResults: questionResults

                }

                : item

        );


        saveExamSubmissions(submissions);

    }


    // Filters

    byId("markingSearch").addEventListener(

        "input",

        renderSubmissions

    );


    [

        "markingCourseFilter",

        "markingTypeFilter",

        "markingStatusFilter"

    ].forEach(function (id) {

        byId(id).addEventListener(

            "change",

            renderSubmissions

        );

    });


    byId("resetMarkingFilters").addEventListener(

        "click",

        function () {

            byId("markingSearch").value = "";

            byId("markingCourseFilter").value = "all";

            byId("markingTypeFilter").value = "all";

            byId("markingStatusFilter").value = "all";

            byId("markingListFeedback").hidden = true;

            renderSubmissions();

        }

    );


    byId("closeMarkingWorkspace").addEventListener(

        "click",

        closeWorkspace

    );


    // Refresh when another browser tab changes records

    window.addEventListener("storage", function (event) {

        if (event.key === null ||

            [

                "nordwestSubmissions",

                "nordwestExamSubmissions",

                "nordwestCourses",

                "nordwestAssignments",

                "nordwestExams"

            ].includes(event.key)) {

            closeWorkspace();

            renderSubmissions();

        }

    });


    // Initial page setup

    renderSubmissions();


    // Support links from assignment management

    const requestedSubmission = new URLSearchParams(

        window.location.search

    ).get("submission");


    if (requestedSubmission) {

        const record = getRecords().find(

            item => item.id === requestedSubmission

        );


        if (record) {

            openWorkspace(record.id, record.type);

        } else {

            showFeedback(

                "markingListFeedback",

                "You do not have access to the requested submission.",

                "error"

            );

        }

    }

}

// =========================================
// 23. Grade management and publication
// =========================================


// Retrieve academic grade records

function getGradeManagementRecords(lecturerId) {

    return getLecturerAssessmentRecords(lecturerId)

        .map(function (record) {

            let gradeStatus = record.status;

            if (record.status !== "published" &&
                record.submission.status === "approved") {

                gradeStatus = "approved";

            }

            return {
                ...record,
                gradeStatus: gradeStatus
            };

        });

}


// Validate academic results before publication

function validateGradeForPublication(record) {

    if (!areValidResultMarks(
        record.marks,
        record.maxMarks
    )) {
        return false;
    }

    const submission = record.submission;

    if (typeof submission.feedback !== "string" ||
        !submission.feedback.trim() ||
        !submission.reviewedAt ||
        !submission.reviewedBy) {

        return false;

    }

    if (!Number.isFinite(
        new Date(submission.reviewedAt).getTime()
    )) {
        return false;
    }

    if (record.type === "examination") {

        if (!validateExamQuestions(
            submission.questions,
            record.maxMarks
        )) {
            return false;
        }

        const questionResults =
            submission.questionResults;

        if (!Array.isArray(questionResults) ||
            questionResults.length !==
                submission.questions.length) {

            return false;

        }

        const automatic = automaticallyMarkExam(
            submission.questions,
            submission.answers || {}
        );

        let total = 0;
        let manualTotal = 0;

        for (const question of submission.questions) {

            const matches = questionResults.filter(
                item => item.questionId === question.id
            );

            if (matches.length !== 1) {
                return false;
            }

            const result = matches[0];

            if (!areValidResultMarks(
                result.awardedMarks,
                question.marks
            ) ||
                result.maxMarks !== question.marks) {

                return false;

            }

            if (question.type === "essay") {

                if (result.markingStatus !==
                    "manually-reviewed") {

                    return false;

                }

                manualTotal += result.awardedMarks;

            } else {

                const expected =
                    automatic.questionResults.find(
                        item =>
                            item.questionId === question.id
                    );

                if (!expected ||
                    expected.awardedMarks !==
                        result.awardedMarks) {

                    return false;

                }

            }

            total += result.awardedMarks;

        }

        if (
            Math.abs(total - record.marks) > 0.000001 ||

            Math.abs(
                manualTotal - submission.manualMarks
            ) > 0.000001 ||

            submission.objectiveMarks !==
                automatic.objectiveMarks ||

            !Number.isFinite(submission.manualMarks)
        ) {

            return false;

        }

    }

    return true;

}


// Update the original assessment record

function updateGradeSubmission(record, changes) {

    if (record.type === "assignment") {

        const submissions = getSubmissions();

        const matches = submissions.filter(
            item => item.id === record.id
        );

        if (matches.length !== 1) {
            throw new Error(
                "The coursework record is unavailable or duplicated."
            );
        }

        saveSubmissions(

            submissions.map(function (item) {

                return item.id === record.id

                    ? {
                        ...item,
                        ...changes
                    }

                    : item;

            })

        );

    } else if (record.type === "examination") {

        const submissions = getExamSubmissions();

        const matches = submissions.filter(
            item => item.id === record.id
        );

        if (matches.length !== 1) {
            throw new Error(
                "The examination record is unavailable or duplicated."
            );
        }

        saveExamSubmissions(

            submissions.map(function (item) {

                return item.id === record.id

                    ? {
                        ...item,
                        ...changes
                    }

                    : item;

            })

        );

    } else {

        throw new Error("Unsupported assessment type.");

    }

}


// =========================================
// Result publication notifications
// =========================================


// Notifications are derived from published records.
// This avoids duplicate notification creation.

function getPublishedGradeNotifications(studentId) {

    return getStudentAssessmentResults(studentId)

        .filter(function (result) {

            return result.status === "published" &&
                result.publishedAt &&
                Number.isFinite(
                    new Date(result.publishedAt).getTime()
                );

        })

        .map(function (result) {

            return {

                id: "GRADE-" + result.type + "-" + result.id,

                courseId: result.courseId,

                title: "Academic result published",

                message:

                    "Your result for " +

                    result.title +

                    " (" + result.courseId + ") " +

                    "has been published. Visit My results " +

                    "to view your marks and academic feedback.",

                date: result.publishedAt

            };

        })

        .sort(function (a, b) {

            return new Date(b.date) - new Date(a.date);

        });

}


// Retrieve read notification references

function getReadGradeNotificationIds(studentId) {

    try {

        const saved = JSON.parse(

            localStorage.getItem(

                "nordwestReadGradeNotifications_" +
                studentId

            ) || "[]"

        );

        return Array.isArray(saved) ? saved : [];

    } catch (error) {

        return [];

    }

}


// Save notification read status

function markGradeNotificationRead(studentId, notificationId) {

    const allowed = getPublishedGradeNotifications(
        studentId
    ).some(
        item => item.id === notificationId
    );

    if (!allowed) {
        return;
    }

    const readIds =
        getReadGradeNotificationIds(studentId);

    if (!readIds.includes(notificationId)) {

        readIds.push(notificationId);

        localStorage.setItem(

            "nordwestReadGradeNotifications_" +
            studentId,

            JSON.stringify(readIds)

        );

    }

}


// Display result notifications on the existing
// meetMyStudent notifications webpage.

function renderPublishedGradeNotifications(currentUser) {

    if (!currentUser ||
        currentUser.role !== "student") {
        return;
    }

    const content =
        document.querySelector(".portal-content");

    if (!content) {
        return;
    }

    let section = document.getElementById(
        "publishedGradeNotificationSection"
    );

    if (!section) {

        section = document.createElement("section");

        section.id = "publishedGradeNotificationSection";

        section.className =
            "content-card grade-notification-section";

        const heading = content.querySelector(
            ".page-heading"
        );

        if (heading) {

            heading.insertAdjacentElement(
                "afterend",
                section
            );

        } else {

            content.prepend(section);

        }

    }

    section.replaceChildren();

    const notifications =
        getPublishedGradeNotifications(currentUser.id);

    section.hidden = notifications.length === 0;

    if (!notifications.length) {
        return;
    }

    const readIds =
        getReadGradeNotificationIds(currentUser.id);

    const unreadCount = notifications.filter(
        item => !readIds.includes(item.id)
    ).length;

    const heading = document.createElement("h2");

    heading.textContent = "Academic result notifications";

    const summary = document.createElement("p");

    summary.className = "muted";

    summary.textContent =
        unreadCount + " unread result notification(s).";

    section.append(heading, summary);

    notifications.forEach(function (notification) {

        const read = readIds.includes(notification.id);

        const article = document.createElement("article");

        article.className =

            "grade-notification-record" +

            (read ? " read" : "");

        const header = document.createElement("div");

        header.className = "student-result-header";

        const course = document.createElement("span");

        course.className = "material-course-label";

        course.textContent = notification.courseId;

        const status = document.createElement("span");

        status.className =

            "status-label " +

            (read ? "published" : "awaiting-marking");

        status.textContent = read ? "Read" : "Unread";

        header.append(course, status);

        const title = document.createElement("h3");

        title.textContent = notification.title;

        const message = document.createElement("p");

        message.textContent = notification.message;

        const date = document.createElement("p");

        date.className = "muted";

        date.textContent =
            formatAssignmentDate(notification.date);

        const actions = document.createElement("div");

        actions.className = "student-result-actions";

        const view = document.createElement("a");

        view.className = "service-button";

        view.href =

            "../gradeMyStudent/results.html?course=" +

            encodeURIComponent(notification.courseId);

        view.textContent = "View academic result";

        view.addEventListener("click", function () {

            try {

                markGradeNotificationRead(

                    currentUser.id,

                    notification.id

                );

            } catch (error) {

                console.warn(
                    "Notification read status could not be saved."
                );

            }

        });

        actions.appendChild(view);

        if (!read) {

            const markRead = document.createElement("button");

            markRead.type = "button";

            markRead.className = "outline-button";

            markRead.textContent = "Mark as read";

            markRead.addEventListener("click", function () {

                try {

                    markGradeNotificationRead(

                        currentUser.id,

                        notification.id

                    );

                    renderPublishedGradeNotifications(
                        currentUser
                    );

                } catch (error) {

                    alert(
                        "Unable to update notification status."
                    );

                }

            });

            actions.appendChild(markRead);

        }

        article.append(

            header,

            title,

            message,

            date,

            actions

        );

        section.appendChild(article);

    });

}


// =========================================
// Initialise grade management
// =========================================

document.addEventListener("DOMContentLoaded", function () {

    const currentUser = getCurrentUser();

    if (!currentUser) {
        return;
    }

    if (

        currentUser.role === "lecturer" &&

        document.getElementById("gradeManagementList")

    ) {

        initialiseGradeManagement(currentUser);

    }

    const pageName = window.location.pathname
        .split("/")
        .pop()
        .toLowerCase();

    if (

        currentUser.role === "student" &&

        pageName === "notifications.html"

    ) {

        renderPublishedGradeNotifications(currentUser);

        window.addEventListener("pageshow", function () {

            renderPublishedGradeNotifications(currentUser);

        });

        window.addEventListener("storage", function (event) {

            if (

                event.key === null ||

                [

                    "nordwestSubmissions",

                    "nordwestExamSubmissions",

                    "nordwestReadGradeNotifications_" +
                        currentUser.id

                ].includes(event.key)

            ) {

                renderPublishedGradeNotifications(currentUser);

            }

        });

    }

});


// =========================================
// Grade management interface
// =========================================

function initialiseGradeManagement(currentUser) {

    const byId = id => document.getElementById(id);

    let selectedGrade = null;

    let selectedSnapshot = null;

    const statusNames = {

        pending: "Awaiting marking",

        reviewed: "Awaiting approval",

        approved: "Approved",

        published: "Published"

    };


    function getRecords() {

        return getGradeManagementRecords(
            currentUser.id
        );

    }


    function findRecord(id, type) {

        return getRecords().find(

            record =>

                record.id === id &&

                record.type === type

        );

    }


    function showFeedback(id, message, type) {

        const element = byId(id);

        element.textContent = message;

        element.className =
            "feedback-message " + type;

        element.hidden = false;

    }


    function formatHistoryDate(value) {

        if (!value ||
            !Number.isFinite(new Date(value).getTime())) {

            return "Not recorded";

        }

        return formatAssignmentDate(value);

    }


    function getPercentage(record) {

        if (!areValidResultMarks(
            record.marks,
            record.maxMarks
        )) {
            return "—";
        }

        return Number(

            (
                record.marks /
                record.maxMarks * 100
            ).toFixed(2)

        ) + "%";

    }


    // Populate course filter

    getCourses()

        .filter(
            course => course.lecturerId === currentUser.id
        )

        .forEach(function (course) {

            const option = document.createElement("option");

            option.value = course.id;

            option.textContent =
                course.id + " — " + course.name;

            byId("gradeCourseFilter").appendChild(option);

        });


    // Update grade statistics

    function updateStatistics(records) {

        byId("gradeTotalCount").textContent =
            records.length;

        byId("gradeReviewedCount").textContent =
            records.filter(
                record => record.gradeStatus === "reviewed"
            ).length;

        byId("gradeApprovedCount").textContent =
            records.filter(
                record => record.gradeStatus === "approved"
            ).length;

        byId("gradePublishedCount").textContent =
            records.filter(
                record => record.gradeStatus === "published"
            ).length;

    }


    // Render academic grade catalogue

    function renderGrades() {

        const records = getRecords();

        updateStatistics(records);

        const search =
            byId("gradeSearch").value.trim().toLowerCase();

        const course = byId("gradeCourseFilter").value;

        const type = byId("gradeTypeFilter").value;

        const status = byId("gradeStatusFilter").value;

        const filtered = records.filter(function (record) {

            const text = [

                record.title,

                record.courseId,

                record.studentName,

                record.studentId

            ].join(" ").toLowerCase();

            return text.includes(search) &&

                (course === "all" ||
                    record.courseId === course) &&

                (type === "all" ||
                    record.type === type) &&

                (status === "all" ||
                    record.gradeStatus === status);

        });

        const list = byId("gradeManagementList");

        list.replaceChildren();

        filtered.forEach(function (record) {

            const article = document.createElement("article");

            article.className =

                "grade-management-record " +

                record.gradeStatus;

            const header = document.createElement("div");

            header.className = "student-result-header";

            const courseLabel = document.createElement("span");

            courseLabel.className = "material-course-label";

            courseLabel.textContent = record.courseId;

            const badge = document.createElement("span");

            badge.className =

                "status-label " +

                record.gradeStatus;

            badge.textContent =
                statusNames[record.gradeStatus];

            header.append(courseLabel, badge);

            const title = document.createElement("h3");

            title.textContent = record.title;

            const student = document.createElement("p");

            student.textContent =

                record.studentName +

                " · " +

                record.studentId;

            const typeText = document.createElement("p");

            typeText.textContent =

                record.type === "assignment"

                    ? "Coursework"

                    : "Examination";

            article.append(

                header,

                title,

                student,

                typeText

            );

            if (

                record.gradeStatus !== "pending" &&

                areValidResultMarks(
                    record.marks,
                    record.maxMarks
                )

            ) {

                const marks = document.createElement("div");

                marks.className = "student-result-marks";

                const percentage =
                    document.createElement("strong");

                percentage.textContent =
                    getPercentage(record);

                const score = document.createElement("span");

                score.textContent =

                    record.marks +

                    " / " +

                    record.maxMarks +

                    " marks";

                marks.append(percentage, score);

                article.appendChild(marks);

            }

            const actions = document.createElement("div");

            actions.className = "student-result-actions";

            if (record.gradeStatus === "pending") {

                const link = document.createElement("a");

                link.className = "service-button";

                link.href =

                    "marking.html?submission=" +

                    encodeURIComponent(record.id);

                link.textContent = "Complete marking";

                actions.appendChild(link);

                const notice = document.createElement("p");

                notice.textContent =

                    "Publication unavailable until marking is completed.";

                article.appendChild(notice);

            } else {

                const button = document.createElement("button");

                button.type = "button";

                button.className = "service-button";

                button.textContent =

                    record.gradeStatus === "published"

                        ? "View published record"

                        : record.gradeStatus === "approved"

                            ? "Review publication"

                            : "Review and approve";

                button.addEventListener("click", function () {

                    openGradeReview(

                        record.id,

                        record.type

                    );

                });

                actions.appendChild(button);

            }

            article.appendChild(actions);

            list.appendChild(article);

        });

        byId("gradeResultCount").textContent =

            "Showing " +

            filtered.length +

            " academic grade record(s).";

        byId("gradeManagementEmpty").hidden =
            filtered.length !== 0;

    }


    // Close result verification panel

    function closeGradeReview() {

        selectedGrade = null;

        selectedSnapshot = null;

        byId("gradeApprovalForm").reset();

        byId("gradePublicationForm").reset();

        byId("gradeReviewActionFeedback").hidden = true;

        byId("gradeReviewPanel").hidden = true;

    }


    // Open result verification panel

    function openGradeReview(id, type) {

        const record = findRecord(id, type);

        if (!record ||
            record.gradeStatus === "pending") {

            showFeedback(

                "gradeManagementFeedback",

                "The requested result is unavailable or has not been reviewed.",

                "error"

            );

            return;

        }

        closeGradeReview();

        selectedGrade = {
            id: id,
            type: type
        };

        selectedSnapshot = JSON.stringify(record);

        const submission = record.submission;

        byId("gradeReviewCourse").textContent =
            record.courseId;

        byId("gradeReviewTitle").textContent =
            record.title;

        byId("gradeReviewStudent").textContent =

            "Student: " +

            record.studentName +

            " (" + record.studentId + ")";

        byId("gradeReviewReference").textContent =

            "Submission reference: " + record.id;

        byId("gradeReviewDate").textContent =

            "Submitted: " +

            formatHistoryDate(record.submittedAt);

        byId("gradeReviewMarks").textContent =

            record.marks + " / " + record.maxMarks;

        byId("gradeReviewPercentage").textContent =
            getPercentage(record);

        byId("gradeReviewStatus").textContent =
            statusNames[record.gradeStatus];

        byId("gradeReviewFeedback").textContent =

            submission.feedback ||

            "No academic feedback recorded.";

        byId("gradeReviewedDate").textContent =
            formatHistoryDate(submission.reviewedAt);

        byId("gradeApprovedDate").textContent =

            record.gradeStatus === "reviewed"

                ? "Awaiting approval"

                : formatHistoryDate(submission.approvedAt);

        byId("gradePublishedDate").textContent =
            formatHistoryDate(submission.publishedAt);

        byId("gradeExaminationBreakdown").hidden =
            type !== "examination";

        if (type === "examination") {

            byId("gradeObjectiveMarks").textContent =

                "Automatic objective marks: " +

                submission.objectiveMarks +

                " / " +

                submission.objectiveMaxMarks;

            byId("gradeManualMarks").textContent =

                "Manually awarded marks: " +

                submission.manualMarks +

                " / " +

                submission.manualMaxMarks;

        }

        byId("gradeApprovalForm").hidden =
            record.gradeStatus !== "reviewed";

        byId("gradePublicationForm").hidden =
            record.gradeStatus !== "approved";

        byId("publishedGradeProtection").hidden =
            record.gradeStatus !== "published";

        byId("gradeReviewPanel").hidden = false;

        if (

            record.gradeStatus !== "published" &&

            !validateGradeForPublication(record)

        ) {

            byId("gradeApprovalForm").hidden = true;

            byId("gradePublicationForm").hidden = true;

            showFeedback(

                "gradeReviewActionFeedback",

                "Approval and publication are blocked because the academic result is incomplete or inconsistent. Return to marking and assessment.",

                "error"

            );

        }

        byId("gradeReviewPanel").scrollIntoView({

            behavior: "smooth",

            block: "start"

        });

    }


    // Verify that a selected record is still current

    function requireCurrentRecord(expectedStatus) {

        if (!selectedGrade) {

            throw new Error("No academic result selected.");

        }

        const record = findRecord(

            selectedGrade.id,

            selectedGrade.type

        );

        if (

            !record ||

            record.gradeStatus !== expectedStatus ||

            JSON.stringify(record) !== selectedSnapshot

        ) {

            throw new Error(

                "This result has changed or is no longer available. Reopen the academic record."

            );

        }

        if (!validateGradeForPublication(record)) {

            throw new Error(

                "The academic result has failed validation."

            );

        }

        return record;

    }


    // Verify approval belongs to the current review

    function hasCurrentApproval(record) {

        const submission = record.submission;

        return Boolean(

            submission.status === "approved" &&

            submission.approvedBy === currentUser.id &&

            submission.approvedAt &&

            Number.isFinite(

                new Date(submission.approvedAt).getTime()

            ) &&

            submission.approvedReviewVersion ===

                submission.reviewedAt &&

            new Date(submission.approvedAt).getTime() >=

                new Date(submission.reviewedAt).getTime()

        );

    }


    // Refresh interface following a successful action

    function refreshGradeAction(record, message) {

        renderGrades();

        openGradeReview(record.id, record.type);

        showFeedback(

            "gradeReviewActionFeedback",

            message,

            "success"

        );

    }


    // Approve reviewed result

    byId("gradeApprovalForm").addEventListener(

        "submit",

        function (event) {

            event.preventDefault();

            try {

                const record = requireCurrentRecord(
                    "reviewed"
                );

                if (!byId("confirmGradeApproval").checked) {

                    throw new Error(

                        "Confirm academic result verification before approval."

                    );

                }

                if (!window.confirm(

                    "Approve this academic result for publication?"

                )) {
                    return;
                }

                const current = requireCurrentRecord(
                    "reviewed"
                );

                updateGradeSubmission(current, {

                    status: "approved",

                    published: false,

                    approvedAt: new Date().toISOString(),

                    approvedBy: currentUser.id,

                    approvedReviewVersion:
                        current.submission.reviewedAt

                });

                refreshGradeAction(

                    record,

                    "Academic result approved successfully. The result remains unpublished."

                );

            } catch (error) {

                showFeedback(

                    "gradeReviewActionFeedback",

                    error.message ||

                    "Unable to approve the academic result.",

                    "error"

                );

            }

        }

    );


    // Publish approved result

    byId("gradePublicationForm").addEventListener(

        "submit",

        function (event) {

            event.preventDefault();

            try {

                const record = requireCurrentRecord(
                    "approved"
                );

                if (!hasCurrentApproval(record)) {

                    throw new Error(

                        "A valid approval is required before publication."

                    );

                }

                if (!byId("confirmGradePublication").checked) {

                    throw new Error(

                        "Confirm authorisation before publishing this result."

                    );

                }

                const confirmed = window.confirm(

                    "Publish " +

                    record.title +

                    " for " +

                    record.studentName +

                    "?\n\n" +

                    "The result and academic feedback will become visible to the student."

                );

                if (!confirmed) {
                    return;
                }

                const current = requireCurrentRecord(
                    "approved"
                );

                if (!hasCurrentApproval(current)) {

                    throw new Error(

                        "The result approval is no longer valid."

                    );

                }

                updateGradeSubmission(current, {

                    status: "published",

                    published: true,

                    publishedAt: new Date().toISOString(),

                    publishedBy: currentUser.id

                });

                refreshGradeAction(

                    record,

                    "Academic result published successfully. A result notification is now available to the student."

                );

            } catch (error) {

                showFeedback(

                    "gradeReviewActionFeedback",

                    error.message ||

                    "Unable to publish the academic result.",

                    "error"

                );

            }

        }

    );


    // Return approved result for review

    byId("returnGradeForReview").addEventListener(

        "click",

        function () {

            try {

                const record = requireCurrentRecord(
                    "approved"
                );

                if (!window.confirm(

                    "Return this result for review? Existing approval will be removed."

                )) {
                    return;
                }

                const current = requireCurrentRecord(
                    "approved"
                );

                updateGradeSubmission(current, {

                    status: "reviewed",

                    published: false,

                    approvedAt: null,

                    approvedBy: null,

                    approvedReviewVersion: null

                });

                refreshGradeAction(

                    record,

                    "The result has been returned for review and requires approval again."

                );

            } catch (error) {

                showFeedback(

                    "gradeReviewActionFeedback",

                    error.message ||

                    "Unable to return the academic result.",

                    "error"

                );

            }

        }

    );


    // Search and filter controls

    byId("gradeSearch").addEventListener(

        "input",

        renderGrades

    );

    [

        "gradeCourseFilter",

        "gradeTypeFilter",

        "gradeStatusFilter"

    ].forEach(function (id) {

        byId(id).addEventListener(

            "change",

            renderGrades

        );

    });

    byId("resetGradeFilters").addEventListener(

        "click",

        function () {

            byId("gradeSearch").value = "";

            byId("gradeCourseFilter").value = "all";

            byId("gradeTypeFilter").value = "all";

            byId("gradeStatusFilter").value = "all";

            byId("gradeManagementFeedback").hidden = true;

            closeGradeReview();

            renderGrades();

        }

    );

    byId("closeGradeReview").addEventListener(

        "click",

        closeGradeReview

    );


    // Refresh when shared assessment records change

    window.addEventListener("storage", function (event) {

        if (

            event.key === null ||

            [

                "nordwestSubmissions",

                "nordwestExamSubmissions",

                "nordwestCourses",

                "nordwestAssignments",

                "nordwestExams"

            ].includes(event.key)

        ) {

            closeGradeReview();

            renderGrades();

        }

    });

    window.addEventListener("pageshow", function (event) {

        if (event.persisted) {

            closeGradeReview();

            renderGrades();

        }

    });


    // Initial page setup

    renderGrades();

}

// =========================================
// 24. Academic administration
// =========================================


// Retrieve registered demonstration students

function getAcademicAdminStudents() {

    return demoUsers

        .filter(user => user.role === "student")

        .map(function (user) {

            return {

                id: user.id,

                name: user.name,

                email: user.email

            };

        });

}


// Check whether an enrolment has protected records

function getAcademicEnrolmentProtection(studentId, courseId) {

    const course = getCourses().find(

        item => item.id === courseId

    );

    if (!course) {

        return {

            protected: true,

            reasons: ["Course record unavailable."]

        };

    }

    const reasons = [];


    // Protect completed coursework

    if (

        Array.isArray(course.coursework) &&

        course.coursework.some(

            item => item.completed === true

        )

    ) {

        reasons.push("Completed coursework exists.");

    }


    // Protect coursework submissions

    if (

        getSubmissions().some(

            item =>

                item.studentId === studentId &&

                item.courseId === courseId

        )

    ) {

        reasons.push("Academic submissions exist.");

    }


    // Protect examination registration history

    if (

        getExamRegistrations().some(

            item =>

                item.studentId === studentId &&

                item.courseId === courseId

        )

    ) {

        reasons.push("Examination registration history exists.");

    }


    // Protect examination attempts

    if (

        getExamAttempts().some(

            item =>

                item.studentId === studentId &&

                item.courseId === courseId

        )

    ) {

        reasons.push("Examination attempts exist.");

    }


    // Protect examination submissions

    if (

        getExamSubmissions().some(

            item =>

                item.studentId === studentId &&

                item.courseId === courseId

        )

    ) {

        reasons.push("Examination submissions exist.");

    }


    // Protect published academic results

    if (

        getStudentAssessmentResults(studentId).some(

            item =>

                item.courseId === courseId &&

                item.status === "published"

        )

    ) {

        reasons.push("Published academic results exist.");

    }


    return {

        protected: reasons.length > 0,

        reasons: reasons

    };

}


// Initialise academic administration

document.addEventListener("DOMContentLoaded", function () {

    if (!document.getElementById("adminStudentList")) {

        return;

    }

    const currentUser = getCurrentUser();

    if (!currentUser ||

        currentUser.role !== "academic") {

        return;

    }

    initialiseAcademicAdministration(currentUser);

});


// =========================================
// Academic administration interface
// =========================================

function initialiseAcademicAdministration(currentUser) {

    const byId = id => document.getElementById(id);


    function isAuthorised() {

        const user = getCurrentUser();

        return Boolean(

            user &&

            user.role === "academic" &&

            user.id === currentUser.id

        );

    }


    function showFeedback(message, type) {

        const feedback = byId("adminEnrolmentFeedback");

        feedback.textContent = message;

        feedback.className =

            "feedback-message " + type;

        feedback.hidden = false;

    }


    // Safe text element creation

    function createText(tag, content, className) {

        const element = document.createElement(tag);

        element.textContent = content;

        if (className) {

            element.className = className;

        }

        return element;

    }


    // Populate student and course selectors

    function populateSelectors() {

        const students = getAcademicAdminStudents();

        const courses = getCourses();


        function fillSelect(id, items, placeholder) {

            const select = byId(id);

            const previous = select.value;

            select.replaceChildren();


            const first = document.createElement("option");

            first.value = placeholder.value;

            first.textContent = placeholder.label;

            select.appendChild(first);


            items.forEach(function (item) {

                const option = document.createElement("option");

                option.value = item.id;

                option.textContent =

                    item.id + " — " + item.name;

                select.appendChild(option);

            });


            if (

                Array.from(select.options).some(

                    option => option.value === previous

                )

            ) {

                select.value = previous;

            }

        }


        fillSelect(

            "adminEnrolmentStudent",

            students,

            {

                value: "",

                label: "Choose a student"

            }

        );


        fillSelect(

            "adminProgressStudent",

            students,

            {

                value: "",

                label: "Choose a student"

            }

        );


        fillSelect(

            "adminEnrolmentCourse",

            courses,

            {

                value: "",

                label: "Choose a course"

            }

        );


        fillSelect(

            "adminEnrolmentFilter",

            courses,

            {

                value: "all",

                label: "All courses"

            }

        );

    }


    // Update administration statistics

    function updateStatistics() {

        const students = getAcademicAdminStudents();

        const courses = getCourses();

        const studentIds = students.map(

            student => student.id

        );


        let enrolments = 0;

        let completed = 0;


        courses.forEach(function (course) {

            const enrolledStudents =

                course.enrolledStudents.filter(

                    id => studentIds.includes(id)

                );


            enrolments += enrolledStudents.length;


            enrolledStudents.forEach(function (studentId) {

                const eligibility = getExamEligibility(

                    studentId,

                    course.id

                );

                if (eligibility.eligible) {

                    completed++;

                }

            });

        });


        byId("adminStudentCount").textContent =

            students.length;


        byId("adminCourseCount").textContent =

            courses.length;


        byId("adminEnrolmentCount").textContent =

            enrolments;


        byId("adminCompletedCourseCount").textContent =

            completed;

    }


    // Render student directory

    function renderStudents() {

        const search = byId("adminStudentSearch")

            .value.trim().toLowerCase();


        const students = getAcademicAdminStudents()

            .filter(function (student) {

                return [

                    student.name,

                    student.id,

                    student.email

                ].join(" ").toLowerCase().includes(search);

            });


        const list = byId("adminStudentList");

        list.replaceChildren();


        students.forEach(function (student) {

            const article = document.createElement("article");

            article.className = "admin-record";


            const identity = document.createElement("div");

            identity.className = "admin-student-identity";


            const initials = student.name

                .split(" ")

                .filter(Boolean)

                .slice(0, 2)

                .map(name => name[0])

                .join("");


            const avatar = createText(

                "div",

                initials,

                "admin-student-avatar"

            );

            avatar.setAttribute("aria-hidden", "true");


            const details = document.createElement("div");

            details.append(

                createText("h3", student.name),

                createText("p", student.id),

                createText("p", student.email)

            );


            identity.append(avatar, details);


            const courses = getStudentCourses(student.id);


            const enrolments = createText(

                "p",

                "Active course enrolments: " + courses.length

            );


            const actions = document.createElement("div");

            actions.className = "admin-record-actions";


            const progressButton = createText(

                "button",

                "View academic progress",

                "service-button"

            );

            progressButton.type = "button";


            progressButton.addEventListener(

                "click",

                function () {

                    byId("adminProgressStudent").value =

                        student.id;

                    renderAcademicProgress();

                    byId("academicProgressSection")

                        .scrollIntoView({

                            behavior: "smooth",

                            block: "start"

                        });

                }

            );


            const enrolmentButton = createText(

                "button",

                "Manage enrolment",

                "outline-button"

            );

            enrolmentButton.type = "button";


            enrolmentButton.addEventListener(

                "click",

                function () {

                    byId("adminEnrolmentStudent").value =

                        student.id;

                    byId("academicEnrolmentManagement")

                        .scrollIntoView({

                            behavior: "smooth",

                            block: "start"

                        });

                }

            );


            actions.append(

                progressButton,

                enrolmentButton

            );


            article.append(

                identity,

                enrolments,

                actions

            );


            list.appendChild(article);

        });


        byId("adminStudentEmpty").hidden =

            students.length !== 0;

    }


    // Render course catalogue

    function renderCourses() {

        const search = byId("adminCourseSearch")

            .value.trim().toLowerCase();


        const filter = byId("adminCourseFilter").value;


        const courses = getCourses().filter(

            function (course) {

                const searchable = [

                    course.id,

                    course.name,

                    course.lecturer

                ].join(" ").toLowerCase();


                const count = course.enrolledStudents.length;


                return searchable.includes(search) &&

                    (

                        filter === "all" ||

                        (filter === "enrolled" && count > 0) ||

                        (filter === "empty" && count === 0)

                    );

            }

        );


        const list = byId("adminCourseList");

        list.replaceChildren();


        courses.forEach(function (course) {

            const article = document.createElement("article");

            article.className = "admin-record";


            const header = document.createElement("div");

            header.className = "admin-record-header";


            const code = createText(

                "span",

                course.id,

                "material-course-label"

            );


            const count = course.enrolledStudents.length;


            const status = createText(

                "span",

                count > 0

                    ? "Students enrolled"

                    : "No students enrolled",

                "status-label " +

                    (count > 0 ? "published" : "pending")

            );


            header.append(code, status);


            article.append(

                header,

                createText("h3", course.name),

                createText("p", course.description || ""),

                createText(

                    "p",

                    "Lecturer: " + course.lecturer

                ),

                createText(

                    "p",

                    "Semester " + course.semester +

                    " · " + course.credits + " ECTS"

                ),

                createText(

                    "p",

                    "Enrolled students: " + count

                )

            );


            const actions = document.createElement("div");

            actions.className = "admin-record-actions";


            const button = createText(

                "button",

                "Manage course enrolments",

                "service-button"

            );

            button.type = "button";


            button.addEventListener("click", function () {

                byId("adminEnrolmentCourse").value =

                    course.id;

                byId("adminEnrolmentFilter").value =

                    course.id;

                renderEnrolments();

                byId("academicEnrolmentManagement")

                    .scrollIntoView({

                        behavior: "smooth",

                        block: "start"

                    });

            });


            actions.appendChild(button);

            article.appendChild(actions);

            list.appendChild(article);

        });


        byId("adminCourseEmpty").hidden =

            courses.length !== 0;

    }


    // Validate new enrolment

    function validateNewEnrolment(studentId, courseId) {

        if (!isAuthorised()) {

            throw new Error(

                "Academic administration access is required."

            );

        }


        const student = getAcademicAdminStudents().find(

            item => item.id === studentId

        );


        const course = getCourses().find(

            item => item.id === courseId

        );


        if (!student || !course) {

            throw new Error(

                "Select a valid student and course."

            );

        }


        if (course.enrolledStudents.includes(studentId)) {

            throw new Error(

                "This student is already enrolled in the selected course."

            );

        }


        // The prototype uses course-level coursework
        // completion for a single demonstration student.

        if (course.enrolledStudents.length > 0) {

            throw new Error(

                "This prototype requires individual coursework tracking before adding multiple students to one course."

            );

        }


        if (

            course.coursework.some(

                item => item.completed === true

            )

        ) {

            throw new Error(

                "Enrolment is blocked because existing coursework completion records require individual student tracking."

            );

        }


        return {

            student: student,

            course: course

        };

    }


    // Create new enrolment

    byId("adminEnrolmentForm").addEventListener(

        "submit",

        function (event) {

            event.preventDefault();


            try {

                const studentId =

                    byId("adminEnrolmentStudent").value;


                const courseId =

                    byId("adminEnrolmentCourse").value;


                if (!byId("confirmAdminEnrolment").checked) {

                    throw new Error(

                        "Confirm authorisation before creating an enrolment."

                    );

                }


                const selection = validateNewEnrolment(

                    studentId,

                    courseId

                );


                if (!window.confirm(

                    "Enrol " +

                    selection.student.name +

                    " in " +

                    selection.course.name +

                    "?"

                )) {

                    return;

                }


                validateNewEnrolment(studentId, courseId);


                const updatedCourses = getCourses().map(

                    function (course) {

                        if (course.id !== courseId) {

                            return course;

                        }

                        return {

                            ...course,

                            enrolledStudents: [

                                ...course.enrolledStudents,

                                studentId

                            ]

                        };

                    }

                );


                saveManagedCourses(updatedCourses);


                byId("adminEnrolmentForm").reset();


                refreshAdministration();


                showFeedback(

                    "Student enrolment completed successfully: " +

                    selection.student.name +

                    " — " +

                    selection.course.name + ".",

                    "success"

                );

            } catch (error) {

                showFeedback(

                    error.message ||

                    "Unable to complete student enrolment.",

                    "error"

                );

            }

        }

    );


    // Remove unprotected enrolment

    function withdrawEnrolment(studentId, courseId) {

        try {

            if (!isAuthorised()) {

                throw new Error(

                    "Academic administration access is required."

                );

            }


            const student = getAcademicAdminStudents().find(

                item => item.id === studentId

            );


            const course = getCourses().find(

                item => item.id === courseId

            );


            if (

                !student ||

                !course ||

                !course.enrolledStudents.includes(studentId)

            ) {

                throw new Error(

                    "The requested enrolment is unavailable."

                );

            }


            const protection = getAcademicEnrolmentProtection(

                studentId,

                courseId

            );


            if (protection.protected) {

                throw new Error(

                    "Withdrawal blocked: " +

                    protection.reasons.join(" ")

                );

            }


            if (!window.confirm(

                "Withdraw " +

                student.name +

                " from " +

                course.name +

                "?"

            )) {

                return;

            }


            if (

                getAcademicEnrolmentProtection(

                    studentId,

                    courseId

                ).protected

            ) {

                throw new Error(

                    "Withdrawal blocked because academic records have changed."

                );

            }


            const latestCourse = getCourses().find(

                item => item.id === courseId

            );


            if (

                !isAuthorised() ||

                !latestCourse ||

                !latestCourse.enrolledStudents.includes(studentId)

            ) {

                throw new Error(

                    "The enrolment is no longer available."

                );

            }


            const updatedCourses = getCourses().map(

                function (item) {

                    if (item.id !== courseId) {

                        return item;

                    }

                    return {

                        ...item,

                        enrolledStudents:

                            item.enrolledStudents.filter(

                                id => id !== studentId

                            )

                    };

                }

            );


            saveManagedCourses(updatedCourses);


            refreshAdministration();


            showFeedback(

                "Student enrolment withdrawn successfully: " +

                student.name +

                " — " +

                course.name + ".",

                "success"

            );

        } catch (error) {

            showFeedback(

                error.message ||

                "Unable to withdraw student enrolment.",

                "error"

            );

        }

    }


    // Render current enrolments

    function renderEnrolments() {

        const filter = byId("adminEnrolmentFilter").value;

        const students = getAcademicAdminStudents();

        const courses = getCourses();

        const list = byId("adminEnrolmentList");

        list.replaceChildren();


        let count = 0;


        courses

            .filter(

                course =>

                    filter === "all" ||

                    course.id === filter

            )

            .forEach(function (course) {

                course.enrolledStudents.forEach(

                    function (studentId) {

                        const student = students.find(

                            item => item.id === studentId

                        );

                        if (!student) {

                            return;

                        }


                        count++;


                        const article =

                            document.createElement("article");

                        article.className = "admin-record";


                        const header =

                            document.createElement("div");

                        header.className = "admin-record-header";


                        header.append(

                            createText(

                                "span",

                                course.id,

                                "material-course-label"

                            ),

                            createText(

                                "span",

                                "Active enrolment",

                                "status-label published"

                            )

                        );


                        article.append(

                            header,

                            createText("h3", student.name),

                            createText("p", student.id),

                            createText("p", course.name)

                        );


                        const protection =

                            getAcademicEnrolmentProtection(

                                studentId,

                                course.id

                            );


                        if (protection.protected) {

                            article.appendChild(

                                createText(

                                    "div",

                                    "Protected enrolment: " +

                                    protection.reasons.join(" "),

                                    "admin-protection-notice"

                                )

                            );

                        }


                        const actions =

                            document.createElement("div");

                        actions.className = "admin-record-actions";


                        const button = createText(

                            "button",

                            "Withdraw enrolment",

                            "admin-withdraw-button"

                        );


                        button.type = "button";

                        button.disabled = protection.protected;


                        button.addEventListener(

                            "click",

                            function () {

                                withdrawEnrolment(

                                    studentId,

                                    course.id

                                );

                            }

                        );


                        actions.appendChild(button);

                        article.appendChild(actions);

                        list.appendChild(article);

                    }

                );

            });


        byId("adminEnrolmentEmpty").hidden = count !== 0;

    }


    // Render student academic progress

    function renderAcademicProgress() {

        const studentId = byId("adminProgressStudent").value;


        const student = getAcademicAdminStudents().find(

            item => item.id === studentId

        );


        const list = byId("adminProgressList");

        list.replaceChildren();


        byId("adminProgressDetails").hidden = !student;

        byId("adminProgressEmpty").hidden = Boolean(student);


        if (!student) {

            return;

        }


        const courses = getStudentCourses(student.id);


        const results = getStudentAssessmentResults(

            student.id

        ).filter(

            result =>

                result.status === "published" &&

                areValidResultMarks(

                    result.marks,

                    result.maxMarks

                )

        );


        const average = results.length > 0

            ? results.reduce(

                (total, result) =>

                    total +

                    result.marks / result.maxMarks * 100,

                0

            ) / results.length

            : null;


        byId("adminProgressCourses").textContent =

            courses.length;


        byId("adminProgressResults").textContent =

            results.length;


        byId("adminProgressAverage").textContent =

            average === null

                ? "—"

                : Number(average.toFixed(1)) + "%";


        if (courses.length === 0) {

            list.appendChild(

                createText(

                    "p",

                    "This student has no active course enrolments.",

                    "muted"

                )

            );

            return;

        }


        courses.forEach(function (course) {

            const article = document.createElement("article");

            article.className = "admin-record";


            const progress = getCourseProgress(course);


            const eligibility = getExamEligibility(

                student.id,

                course.id

            );


            const header = document.createElement("div");

            header.className = "admin-record-header";


            header.append(

                createText(

                    "span",

                    course.id,

                    "material-course-label"

                ),

                createText(

                    "span",

                    eligibility.eligible

                        ? "Coursework eligible"

                        : "Coursework incomplete",

                    "status-label " +

                    (

                        eligibility.eligible

                            ? "eligible"

                            : "ineligible"

                    )

                )

            );


            article.append(

                header,

                createText("h3", course.name),

                createText(

                    "p",

                    "Lecturer: " + course.lecturer

                )

            );


            const summary = document.createElement("div");

            summary.className = "admin-progress-summary";


            const heading = document.createElement("div");

            heading.className = "admin-progress-heading";


            heading.append(

                createText("span", "Coursework completion"),

                createText(

                    "strong",

                    progress.percentage + "%"

                )

            );


            const track = document.createElement("div");

            track.className = "academic-performance-track";

            track.setAttribute("role", "progressbar");

            track.setAttribute(

                "aria-label",

                course.name + " coursework completion"

            );

            track.setAttribute("aria-valuemin", "0");

            track.setAttribute("aria-valuemax", "100");

            track.setAttribute(

                "aria-valuenow",

                progress.percentage

            );


            const fill = document.createElement("div");

            fill.className = "academic-performance-fill";

            fill.style.width = progress.percentage + "%";


            track.appendChild(fill);


            summary.append(

                heading,

                track,

                createText(

                    "p",

                    progress.completed +

                    " of " +

                    progress.total +

                    " coursework requirements completed."

                )

            );


            article.appendChild(summary);


            const courseworkList = document.createElement("ul");

            courseworkList.className = "admin-coursework-list";


            course.coursework.forEach(function (item) {

                const complete = item.completed === true;


                courseworkList.appendChild(

                    createText(

                        "li",

                        (

                            complete

                                ? "Completed — "

                                : "Outstanding — "

                        ) + item.title,

                        complete

                            ? "admin-coursework-complete"

                            : "admin-coursework-pending"

                    )

                );

            });


            article.appendChild(courseworkList);


            const courseResults = results.filter(

                result => result.courseId === course.id

            );


            const courseAverage = courseResults.length > 0

                ? courseResults.reduce(

                    (total, result) =>

                        total +

                        result.marks / result.maxMarks * 100,

                    0

                ) / courseResults.length

                : null;


            article.append(

                createText(

                    "p",

                    "Published assessments: " +

                    courseResults.length

                ),

                createText(

                    "p",

                    "Average published result: " +

                    (

                        courseAverage === null

                            ? "Not available"

                            : Number(

                                courseAverage.toFixed(1)

                            ) + "%"

                    )

                ),

                createText(

                    "p",

                    eligibility.eligible

                        ? "Coursework prerequisite for examination registration satisfied."

                        : "Coursework prerequisite for examination registration not satisfied."

                )

            );


            list.appendChild(article);

        });

    }


    // Refresh administration interface

    function refreshAdministration() {

        if (!isAuthorised()) {

            window.location.replace("../index.html");

            return;

        }


        populateSelectors();

        updateStatistics();

        renderStudents();

        renderCourses();

        renderEnrolments();

        renderAcademicProgress();

    }


    // Search and filtering controls

    byId("adminStudentSearch").addEventListener(

        "input",

        renderStudents

    );


    byId("adminCourseSearch").addEventListener(

        "input",

        renderCourses

    );


    byId("adminCourseFilter").addEventListener(

        "change",

        renderCourses

    );


    byId("adminEnrolmentFilter").addEventListener(

        "change",

        renderEnrolments

    );


    byId("adminProgressStudent").addEventListener(

        "change",

        renderAcademicProgress

    );


    // Administration sidebar navigation

    document.querySelectorAll(".sidebar-nav a")

        .forEach(function (link) {

            link.addEventListener("click", function () {

                document.querySelectorAll(".sidebar-nav a")

                    .forEach(function (item) {

                        item.classList.remove("active");

                    });

                link.classList.add("active");

            });

        });


    // Refresh shared records when another tab changes them

    window.addEventListener("storage", function (event) {

        if (

            event.key === null ||

            [

                "nordwestCourses",

                "nordwestAssignments",

                "nordwestSubmissions",

                "nordwestExams",

                "nordwestExamRegistrations",

                "nordwestExamAttempts",

                "nordwestExamSubmissions"

            ].includes(event.key)

        ) {

            refreshAdministration();

        }

    });


    window.addEventListener("pageshow", function (event) {

        if (event.persisted) {

            refreshAdministration();

        }

    });


    // Initial page setup

    refreshAdministration();

}

// =========================================
// 25. Examination Office
// =========================================


// Determine examination publication status

function getOfficeExamStatus(exam) {

    if (exam.cancelled === true) {
        return "cancelled";
    }

    return exam.published === true
        ? "published"
        : "draft";

}


// Determine assessment workflow status

function getOfficeAssessmentStatus(submission) {

    if (
        submission.published === true &&
        submission.status === "published"
    ) {
        return "published";
    }

    if (submission.status === "approved") {
        return "approved";
    }

    if (submission.status === "reviewed") {
        return "reviewed";
    }

    return "awaiting-review";

}


// Initialise Examination Office

document.addEventListener("DOMContentLoaded", function () {

    if (!document.getElementById("officeExamList")) {
        return;
    }

    const currentUser = getCurrentUser();

    if (!currentUser || currentUser.role !== "exam") {
        return;
    }

    initialiseExaminationOffice(currentUser);

});


// =========================================
// Examination Office interface
// =========================================

function initialiseExaminationOffice(currentUser) {

    const byId = id => document.getElementById(id);

    const statusLabels = {

        published: "Published",

        draft: "Draft",

        cancelled: "Cancelled",

        confirmed: "Confirmed",

        "awaiting-review": "Awaiting review",

        reviewed: "Reviewed",

        approved: "Approved"

    };


    function isAuthorised() {

        const user = getCurrentUser();

        return Boolean(

            user &&
            user.role === "exam" &&
            user.id === currentUser.id

        );

    }


    // Safe text creation

    function createText(tag, content, className) {

        const element = document.createElement(tag);

        element.textContent = content;

        if (className) {
            element.className = className;
        }

        return element;

    }


    function formatDate(value) {

        if (
            !value ||
            !Number.isFinite(new Date(value).getTime())
        ) {
            return "Not recorded";
        }

        return formatAssignmentDate(value);

    }


    function createRecordHeader(courseId, status) {

        const header = document.createElement("div");

        header.className = "admin-record-header";

        header.append(

            createText(
                "span",
                courseId,
                "material-course-label"
            ),

            createText(
                "span",
                statusLabels[status] || status,
                "status-label " + status
            )

        );

        return header;

    }


    function createSummary(items) {

        const summary = document.createElement("div");

        summary.className = "office-record-summary";

        items.forEach(function (item) {

            const block = document.createElement("div");

            block.append(

                createText("span", item.label),

                createText("strong", item.value)

            );

            summary.appendChild(block);

        });

        return summary;

    }


    // Retrieve examination statistics

    function getExamStatistics(examId) {

        const registrations = getExamRegistrations()
            .filter(item => item.examId === examId);

        const submissions = getExamSubmissions()
            .filter(item => item.examId === examId);

        const attempts = getExamAttempts()
            .filter(item => item.examId === examId);

        return {

            confirmed: registrations.filter(
                item => item.status === "confirmed"
            ).length,

            cancelled: registrations.filter(
                item => item.status === "cancelled"
            ).length,

            activeAttempts: attempts.filter(
                item => item.status === "in-progress"
            ).length,

            submissions: submissions.length,

            published: submissions.filter(
                item =>
                    getOfficeAssessmentStatus(item) ===
                    "published"
            ).length

        };

    }


    // Update dashboard statistics

    function updateStatistics() {

        const exams = getExams();

        const registrations = getExamRegistrations();

        const submissions = getExamSubmissions();

        byId("officeExamCount").textContent =

            exams.filter(
                exam =>
                    getOfficeExamStatus(exam) === "published"
            ).length;

        byId("officeRegistrationCount").textContent =

            registrations.filter(
                item => item.status === "confirmed"
            ).length;

        byId("officeSubmissionCount").textContent =

            submissions.length;

        byId("officePublishedCount").textContent =

            submissions.filter(
                item =>
                    getOfficeAssessmentStatus(item) ===
                    "published"
            ).length;

        byId("officePendingCount").textContent =

            submissions.filter(
                item =>
                    getOfficeAssessmentStatus(item) ===
                    "awaiting-review"
            ).length;

        byId("officeReviewedCount").textContent =

            submissions.filter(
                item =>
                    getOfficeAssessmentStatus(item) ===
                    "reviewed"
            ).length;

        byId("officeApprovedCount").textContent =

            submissions.filter(
                item =>
                    getOfficeAssessmentStatus(item) ===
                    "approved"
            ).length;

        byId("officeAssessmentPublished").textContent =

            submissions.filter(
                item =>
                    getOfficeAssessmentStatus(item) ===
                    "published"
            ).length;

    }


    // Populate eligibility selectors

    function populateSelectors() {

        function fillSelect(id, items, placeholder) {

            const select = byId(id);

            const previous = select.value;

            select.replaceChildren();

            const first = document.createElement("option");

            first.value = "";

            first.textContent = placeholder;

            select.appendChild(first);

            items.forEach(function (item) {

                const option = document.createElement("option");

                option.value = item.id;

                option.textContent = item.label;

                select.appendChild(option);

            });

            if (

                Array.from(select.options).some(
                    option => option.value === previous
                )

            ) {

                select.value = previous;

            }

        }


        fillSelect(

            "officeEligibilityStudent",

            getAcademicAdminStudents().map(student => ({

                id: student.id,

                label: student.id + " — " + student.name

            })),

            "Choose a student"

        );


        fillSelect(

            "officeEligibilityExam",

            getExams()

                .filter(
                    exam =>
                        getOfficeExamStatus(exam) === "published"
                )

                .map(exam => ({

                    id: exam.id,

                    label: exam.courseId + " — " + exam.title

                })),

            "Choose an examination"

        );

    }


    // Render examination catalogue

    function renderExams() {

        const search = byId("officeExamSearch")
            .value.trim().toLowerCase();

        const filter = byId("officeExamFilter").value;

        const exams = getExams().filter(function (exam) {

            const text = [

                exam.title,

                exam.courseId,

                exam.lecturer

            ].join(" ").toLowerCase();

            return text.includes(search) &&

                (

                    filter === "all" ||

                    getOfficeExamStatus(exam) === filter

                );

        });

        const list = byId("officeExamList");

        list.replaceChildren();

        exams.forEach(function (exam) {

            const status = getOfficeExamStatus(exam);

            const stats = getExamStatistics(exam.id);

            const article = document.createElement("article");

            article.className =

                "office-exam-record " + status;

            article.append(

                createRecordHeader(exam.courseId, status),

                createText("h3", exam.title),

                createText(
                    "p",
                    "Examination reference: " + exam.id
                ),

                createText(
                    "p",
                    "Lecturer: " + exam.lecturer
                ),

                createText(
                    "p",
                    "Scheduled examination: " +
                    formatExamDate(exam)
                ),

                createText(
                    "p",
                    "Duration: " + exam.duration + " minutes"
                ),

                createText(
                    "p",
                    "Maximum marks: " + exam.maxMarks
                ),

                createText(
                    "p",
                    "Registration deadline: " +
                    formatDate(exam.registrationDeadline)
                ),

                createSummary([

                    {
                        label: "Confirmed registrations",
                        value: stats.confirmed
                    },

                    {
                        label: "Submissions",
                        value: stats.submissions
                    },

                    {
                        label: "Published results",
                        value: stats.published
                    }

                ]),

                createText(
                    "p",
                    "Active attempts: " +
                    stats.activeAttempts +
                    " · Cancelled registrations: " +
                    stats.cancelled
                )

            );


            if (status === "published") {

                const actions = document.createElement("div");

                actions.className = "admin-record-actions";

                const button = createText(

                    "button",

                    "Verify student eligibility",

                    "service-button"

                );

                button.type = "button";

                button.addEventListener("click", function () {

                    byId("officeEligibilityExam").value =
                        exam.id;

                    byId("officeEligibilityResult").hidden =
                        true;

                    byId("officeEligibilitySection")
                        .scrollIntoView({

                            behavior: "smooth",

                            block: "start"

                        });

                });

                actions.appendChild(button);

                article.appendChild(actions);

            }

            list.appendChild(article);

        });

        byId("officeExamEmpty").hidden = exams.length !== 0;

    }


    // Render student examination registrations

    function renderRegistrations() {

        const search = byId("officeRegistrationSearch")
            .value.trim().toLowerCase();

        const filter = byId("officeRegistrationFilter").value;

        const exams = getExams();

        const submissions = getExamSubmissions();

        const attempts = getExamAttempts();

        const registrations = getExamRegistrations()

            .filter(function (registration) {

                const text = [

                    registration.id,

                    registration.studentName,

                    registration.studentId,

                    registration.courseId

                ].join(" ").toLowerCase();

                return text.includes(search) &&

                    (

                        filter === "all" ||

                        registration.status === filter

                    );

            })

            .sort(
                (a, b) =>
                    new Date(b.registeredAt) -
                    new Date(a.registeredAt)
            );


        const list = byId("officeRegistrationList");

        list.replaceChildren();

        registrations.forEach(function (registration) {

            const exam = exams.find(
                item => item.id === registration.examId
            );

            const eligibility = getExamEligibility(

                registration.studentId,

                registration.courseId

            );

            const submission = submissions.find(

                item =>

                    item.studentId === registration.studentId &&

                    item.examId === registration.examId

            );

            const activeAttempt = attempts.some(

                item =>

                    item.studentId === registration.studentId &&

                    item.examId === registration.examId &&

                    item.status === "in-progress"

            );

            let participation = "Not started";

            if (submission) {

                participation = "Examination submitted";

            } else if (activeAttempt) {

                participation = "Examination in progress";

            }

            if (registration.status === "cancelled") {

                participation =

                    "Cancelled registration — historical record";

            }


            const article = document.createElement("article");

            article.className = "office-exam-record";

            article.append(

                createRecordHeader(
                    registration.courseId,
                    registration.status
                ),

                createText(
                    "h3",
                    registration.studentName
                ),

                createText(
                    "p",
                    "Student ID: " + registration.studentId
                ),

                createText(
                    "p",
                    exam ? exam.title : "Examination unavailable"
                ),

                createText(
                    "p",
                    "Registration reference: " + registration.id
                ),

                createText(
                    "p",
                    "Registered: " +
                    formatDate(registration.registeredAt)
                ),

                createText(
                    "p",
                    "Current coursework eligibility: " +
                    (
                        eligibility.eligible
                            ? "Satisfied"
                            : "Not satisfied"
                    )
                ),

                createText(
                    "p",
                    "Participation status: " + participation
                )

            );


            if (registration.cancelledAt) {

                article.appendChild(

                    createText(

                        "p",

                        "Cancelled: " +
                        formatDate(registration.cancelledAt)

                    )

                );

            }

            list.appendChild(article);

        });

        byId("officeRegistrationEmpty").hidden =

            registrations.length !== 0;

    }


    // Verify examination eligibility

    byId("officeEligibilityForm").addEventListener(

        "submit",

        function (event) {

            event.preventDefault();

            if (!isAuthorised()) {
                return;
            }

            const studentId =
                byId("officeEligibilityStudent").value;

            const examId =
                byId("officeEligibilityExam").value;

            const student = getAcademicAdminStudents().find(
                item => item.id === studentId
            );

            const exam = getExams().find(
                item => item.id === examId
            );

            const result = byId("officeEligibilityResult");

            result.replaceChildren();

            result.hidden = false;

            if (

                !student ||

                !exam ||

                getOfficeExamStatus(exam) !== "published"

            ) {

                result.className =
                    "office-eligibility-result ineligible";

                result.textContent =
                    "Select a valid student and published examination.";

                return;

            }


            const course = getCourses().find(
                item => item.id === exam.courseId
            );

            const enrolled = Boolean(

                course &&

                course.enrolledStudents.includes(studentId)

            );

            const eligibility = getExamEligibility(

                studentId,

                exam.courseId

            );

            const registration = getActiveExamRegistration(

                studentId,

                exam.id

            );

            const registrationOpen =

                isExamRegistrationOpen(exam);

            const canRegister =

                enrolled &&

                eligibility.eligible &&

                registrationOpen &&

                !registration;


            result.className =

                "office-eligibility-result " +

                (eligibility.eligible
                    ? "eligible"
                    : "ineligible");


            result.append(

                createText(

                    "h3",

                    eligibility.eligible

                        ? "Coursework eligibility satisfied"

                        : "Coursework eligibility not satisfied"

                ),

                createText(

                    "p",

                    student.name + " (" + student.id + ")"

                ),

                createText(

                    "p",

                    exam.courseId + " — " + exam.title

                )

            );


            const checks = document.createElement("ul");

            checks.className = "office-eligibility-checks";

            const items = [

                {
                    label: "Course enrolment",
                    value: enrolled ? "Confirmed" : "Not enrolled"
                },

                {
                    label: "Coursework completion",
                    value: enrolled

                        ? eligibility.completed + " of " +
                          eligibility.total + " completed"

                        : "Not applicable"
                },

                {
                    label: "Coursework prerequisite",
                    value: eligibility.eligible
                        ? "Satisfied"
                        : "Not satisfied"
                },

                {
                    label: "Registration window",
                    value: registrationOpen ? "Open" : "Closed"
                },

                {
                    label: "Existing registration",
                    value: registration ? "Confirmed" : "None"
                }

            ];


            items.forEach(function (item) {

                checks.appendChild(

                    createText(

                        "li",

                        item.label + ": " + item.value

                    )

                );

            });

            result.appendChild(checks);


            if (enrolled) {

                const percentage = Number.isFinite(
                    eligibility.percentage
                )

                    ? eligibility.percentage

                    : 0;

                result.appendChild(

                    createText(

                        "p",

                        "Coursework completion: " +
                        percentage + "%"

                    )

                );

                const track = document.createElement("div");

                track.className = "academic-performance-track";

                track.setAttribute("role", "progressbar");

                track.setAttribute(
                    "aria-label",
                    "Coursework completion"
                );

                track.setAttribute("aria-valuemin", "0");

                track.setAttribute("aria-valuemax", "100");

                track.setAttribute(
                    "aria-valuenow",
                    percentage
                );

                const fill = document.createElement("div");

                fill.className = "academic-performance-fill";

                fill.style.width = percentage + "%";

                track.appendChild(fill);

                result.appendChild(track);

            }


            let conclusion;

            if (registration) {

                conclusion = eligibility.eligible

                    ? "The student has a confirmed registration and satisfies the current coursework prerequisite."

                    : "An existing registration requires administrative review because the current coursework prerequisite is not satisfied.";

            } else if (canRegister) {

                conclusion =

                    "The student currently satisfies the requirements for examination registration.";

            } else if (!enrolled) {

                conclusion =

                    "Registration is unavailable because the student is not enrolled in this course.";

            } else if (!eligibility.eligible) {

                conclusion =

                    "Registration is unavailable until the required coursework is completed.";

            } else {

                conclusion =

                    "The coursework prerequisite is satisfied, but the registration window is closed.";

            }

            result.appendChild(

                createText(

                    "div",

                    conclusion,

                    "office-monitoring-notice"

                )

            );

        }

    );


    // Render examination assessment records

    function renderAssessments() {

        const search = byId("officeAssessmentSearch")
            .value.trim().toLowerCase();

        const filter = byId("officeAssessmentFilter").value;

        const submissions = getExamSubmissions()

            .filter(function (submission) {

                const text = [

                    submission.studentName,

                    submission.studentId,

                    submission.examTitle,

                    submission.courseId

                ].join(" ").toLowerCase();

                return text.includes(search) &&

                    (

                        filter === "all" ||

                        getOfficeAssessmentStatus(submission) ===
                        filter

                    );

            });


        const list = byId("officeAssessmentList");

        list.replaceChildren();

        submissions.forEach(function (submission) {

            const status = getOfficeAssessmentStatus(submission);

            const article = document.createElement("article");

            article.className = "office-exam-record " + status;

            article.append(

                createRecordHeader(submission.courseId, status),

                createText("h3", submission.examTitle),

                createText(

                    "p",

                    "Student: " +

                    submission.studentName +

                    " (" + submission.studentId + ")"

                ),

                createText(

                    "p",

                    "Submission reference: " + submission.id

                ),

                createText(

                    "p",

                    "Submitted: " +
                    formatDate(submission.submittedAt)

                ),

                createText(

                    "p",

                    "Submission method: " +
                    submission.submissionMethod

                ),

                createText(

                    "p",

                    "Questions answered: " +

                    submission.answeredCount +

                    " of " +

                    submission.totalQuestions

                )

            );


            const objectiveMarks =

                submission.objectiveMarks;

            const objectiveMaximum =

                submission.objectiveMaxMarks;

            const manualMarks =

                submission.manualMarks;

            const manualMaximum =

                submission.manualMaxMarks;


            article.appendChild(

                createSummary([

                    {

                        label: "Automatic marking",

                        value:

                            Number.isFinite(objectiveMarks)

                                ? objectiveMarks + "/" +
                                  objectiveMaximum

                                : "Pending"

                    },

                    {

                        label: "Manual marking",

                        value:

                            Number.isFinite(manualMarks)

                                ? manualMarks + "/" +
                                  manualMaximum

                                : "Pending"

                    },

                    {

                        label: "Published final marks",

                        value:

                            status === "published" &&

                            areValidResultMarks(

                                submission.finalMarks,

                                submission.maxMarks

                            )

                                ? submission.finalMarks +

                                  "/" + submission.maxMarks

                                : "Not published"

                    }

                ])

            );


            article.append(

                createText(

                    "p",

                    "Reviewed: " +
                    formatDate(submission.reviewedAt)

                ),

                createText(

                    "p",

                    "Approved: " +
                    formatDate(submission.approvedAt)

                ),

                createText(

                    "p",

                    "Published: " +
                    formatDate(submission.publishedAt)

                ),

                createText(

                    "div",

                    "Read-only examination record. Marking and publication changes are managed through the authorised lecturer portal.",

                    "office-monitoring-notice"

                )

            );

            list.appendChild(article);

        });

        byId("officeAssessmentEmpty").hidden =

            submissions.length !== 0;

    }


    // CSV export with spreadsheet formula protection

    function escapeCSV(value) {

        let text = String(value ?? "");

        if (/^\s*[=+\-@]/.test(text) ||
            /^[\t\r\n]/.test(text)) {

            text = "'" + text;

        }

        return '"' + text.replace(/"/g, '""') + '"';

    }


    function downloadCSV(filename, rows) {

        if (!isAuthorised()) {

            throw new Error(
                "Examination Office access is required."
            );

        }

        const content = rows

            .map(row => row.map(escapeCSV).join(","))

            .join("\r\n");

        const blob = new Blob(

            ["\uFEFF", content],

            {
                type: "text/csv;charset=utf-8;"
            }

        );

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;

        link.download = filename;

        document.body.appendChild(link);

        link.click();

        link.remove();

        setTimeout(function () {

            URL.revokeObjectURL(url);

        }, 1000);

    }


    function showReportFeedback(message, type) {

        const feedback = byId("officeReportFeedback");

        feedback.className =

            "feedback-message " + type;

        feedback.textContent = message;

        feedback.hidden = false;

    }


    // Export examination catalogue report

    byId("exportOfficeExamReport").addEventListener(

        "click",

        function () {

            try {

                const rows = [[

                    "Examination ID",

                    "Course",

                    "Examination",

                    "Lecturer",

                    "Date",

                    "Time (Europe/Berlin)",

                    "Duration (minutes)",

                    "Status",

                    "Confirmed registrations",

                    "Cancelled registrations",

                    "Active attempts",

                    "Submissions",

                    "Published results"

                ]];


                getExams().forEach(function (exam) {

                    const stats = getExamStatistics(exam.id);

                    rows.push([

                        exam.id,

                        exam.courseId,

                        exam.title,

                        exam.lecturer,

                        exam.date,

                        exam.time,

                        exam.duration,

                        getOfficeExamStatus(exam),

                        stats.confirmed,

                        stats.cancelled,

                        stats.activeAttempts,

                        stats.submissions,

                        stats.published

                    ]);

                });


                downloadCSV(

                    "NordWest_Examination_Catalogue.csv",

                    rows

                );

                showReportFeedback(

                    "Examination catalogue report prepared for download.",

                    "success"

                );

            } catch (error) {

                showReportFeedback(

                    error.message ||
                    "Unable to export examination report.",

                    "error"

                );

            }

        }

    );


    // Export aggregate assessment status report

    byId("exportOfficeAssessmentReport").addEventListener(

        "click",

        function () {

            try {

                const rows = [[

                    "Examination ID",

                    "Course",

                    "Examination",

                    "Total submissions",

                    "Awaiting review",

                    "Reviewed",

                    "Approved",

                    "Published"

                ]];


                const submissions = getExamSubmissions();


                getExams().forEach(function (exam) {

                    const records = submissions.filter(

                        item => item.examId === exam.id

                    );

                    rows.push([

                        exam.id,

                        exam.courseId,

                        exam.title,

                        records.length,

                        records.filter(
                            item =>
                                getOfficeAssessmentStatus(item) ===
                                "awaiting-review"
                        ).length,

                        records.filter(
                            item =>
                                getOfficeAssessmentStatus(item) ===
                                "reviewed"
                        ).length,

                        records.filter(
                            item =>
                                getOfficeAssessmentStatus(item) ===
                                "approved"
                        ).length,

                        records.filter(
                            item =>
                                getOfficeAssessmentStatus(item) ===
                                "published"
                        ).length

                    ]);

                });


                downloadCSV(

                    "NordWest_Examination_Assessment_Status.csv",

                    rows

                );

                showReportFeedback(

                    "Assessment status report prepared for download.",

                    "success"

                );

            } catch (error) {

                showReportFeedback(

                    error.message ||
                    "Unable to export assessment report.",

                    "error"

                );

            }

        }

    );


    // Search and filtering controls

    byId("officeExamSearch").addEventListener(
        "input",
        renderExams
    );

    byId("officeExamFilter").addEventListener(
        "change",
        renderExams
    );

    byId("officeRegistrationSearch").addEventListener(
        "input",
        renderRegistrations
    );

    byId("officeRegistrationFilter").addEventListener(
        "change",
        renderRegistrations
    );

    byId("officeAssessmentSearch").addEventListener(
        "input",
        renderAssessments
    );

    byId("officeAssessmentFilter").addEventListener(
        "change",
        renderAssessments
    );


    // Hide previous eligibility verification
    // when a different student or exam is selected

    [

        "officeEligibilityStudent",

        "officeEligibilityExam"

    ].forEach(function (id) {

        byId(id).addEventListener("change", function () {

            byId("officeEligibilityResult").hidden = true;

        });

    });


    // Sidebar navigation

    document.querySelectorAll(".sidebar-nav a")

        .forEach(function (link) {

            link.addEventListener("click", function () {

                document.querySelectorAll(".sidebar-nav a")

                    .forEach(function (item) {

                        item.classList.remove("active");

                    });

                link.classList.add("active");

            });

        });


    // Refresh Examination Office records

    function refreshOffice() {

        if (!isAuthorised()) {

            window.location.replace("../index.html");

            return;

        }

        populateSelectors();

        updateStatistics();

        renderExams();

        renderRegistrations();

        renderAssessments();

        byId("officeEligibilityResult").hidden = true;

    }


    window.addEventListener("storage", function (event) {

        if (

            event.key === null ||

            [

                "nordwestCourses",

                "nordwestExams",

                "nordwestExamRegistrations",

                "nordwestExamAttempts",

                "nordwestExamSubmissions"

            ].includes(event.key)

        ) {

            refreshOffice();

        }

    });


    window.addEventListener("pageshow", function (event) {

        if (event.persisted) {

            refreshOffice();

        }

    });


    // Initial page setup

    refreshOffice();

}

// =========================================
// 26. IT Administration
// =========================================


// Initialise IT administration

document.addEventListener("DOMContentLoaded", function () {

    if (!document.getElementById("itUserList")) {
        return;
    }

    const currentUser = getCurrentUser();

    if (!currentUser || currentUser.role !== "it") {
        return;
    }

    initialiseITAdministration(currentUser);

});


// =========================================
// IT administration interface
// =========================================

function initialiseITAdministration(currentUser) {

    const byId = id => document.getElementById(id);

    let diagnosticResults = [];

    let diagnosticTimestamp = null;


    const roleLabels = {

        student: "Student",

        lecturer: "Lecturer",

        academic: "Academic administrator",

        exam: "Examination Office Manager",

        it: "IT administrator"

    };


    function isAuthorised() {

        const user = getCurrentUser();

        return Boolean(

            user &&

            user.role === "it" &&

            user.id === currentUser.id

        );

    }


    function createText(tag, content, className) {

        const element = document.createElement(tag);

        element.textContent = content;

        if (className) {
            element.className = className;
        }

        return element;

    }


    // Update system overview

    function updateStatistics() {

        byId("itUserCount").textContent = demoUsers.length;

        byId("itRoleCount").textContent =

            new Set(

                demoUsers.map(user => user.role)

            ).size;

    }


    // Render user account directory

    function renderUsers() {

        const search = byId("itUserSearch")
            .value.trim().toLowerCase();

        const filter = byId("itRoleFilter").value;

        const users = demoUsers.filter(function (user) {

            const text = [

                user.id,

                user.name,

                user.email,

                roleLabels[user.role]

            ].join(" ").toLowerCase();

            return text.includes(search) &&

                (

                    filter === "all" ||

                    user.role === filter

                );

        });


        const list = byId("itUserList");

        list.replaceChildren();


        users.forEach(function (user) {

            const article = document.createElement("article");

            article.className = "admin-record";


            const header = document.createElement("div");

            header.className = "admin-record-header";


            header.append(

                createText(

                    "span",

                    user.id,

                    "material-course-label"

                ),

                createText(

                    "span",

                    "Configured account",

                    "status-label published"

                )

            );


            article.append(

                header,

                createText("h3", user.name),

                createText(

                    "p",

                    "Email: " + user.email

                ),

                createText(

                    "p",

                    "Assigned role: " +

                    (roleLabels[user.role] || user.role)

                ),

                createText(

                    "p",

                    "Access destination: " + user.dashboard

                )

            );


            list.appendChild(article);

        });


        byId("itUserEmpty").hidden = users.length !== 0;

    }


    // Render intended role permission matrix

    function renderPermissions() {

        const permissions = [

            ["Access own student profile",
                true, false, false, false, false],

            ["Access enrolled learning materials",
                true, false, false, false, false],

            ["Submit coursework",
                true, false, false, false, false],

            ["Register for eligible examinations",
                true, false, false, false, false],

            ["View own published results",
                true, false, false, false, false],

            ["Manage assigned courses",
                false, true, false, false, false],

            ["Manage course enrolments",
                false, true, true, false, false],

            ["Manage learning materials",
                false, true, false, false, false],

            ["Manage examinations",
                false, true, false, false, false],

            ["Review and mark submissions",
                false, true, false, false, false],

            ["Approve and publish results",
                false, true, false, false, false],

            ["Monitor academic progress",
                false, true, true, false, false],

            ["Monitor examination registrations",
                false, true, false, true, false],

            ["Monitor examination assessments",
                false, true, false, true, false],

            ["Export examination reports",
                false, false, false, true, false],

            ["Review system user directory",
                false, false, false, false, true],

            ["Run technical diagnostics",
                false, false, false, false, true],

            ["Export technical reports",
                false, false, false, false, true]

        ];


        const body = byId("itPermissionRows");

        body.replaceChildren();


        permissions.forEach(function (permission) {

            const row = document.createElement("tr");

            const heading = createText(

                "th",

                permission[0]

            );

            heading.scope = "row";

            heading.style.backgroundColor = "transparent";

            heading.style.color = "inherit";

            heading.style.textAlign = "left";

            heading.style.fontWeight = "500";

            row.appendChild(heading);


            permission.slice(1).forEach(function (allowed) {

                row.appendChild(

                    createText(

                        "td",

                        allowed ? "Allowed" : "—",

                        allowed

                            ? "it-permission-allowed"

                            : "it-permission-restricted"

                    )

                );

            });


            body.appendChild(row);

        });

    }


    // Execute local system diagnostics

    function runDiagnostics() {

        if (!isAuthorised()) {
            return;
        }

        diagnosticResults = [];


        function addCheck(name, check) {

            try {

                const result = check();

                diagnosticResults.push({

                    name: name,

                    passed: result.passed === true,

                    detail: result.detail

                });

            } catch (error) {

                diagnosticResults.push({

                    name: name,

                    passed: false,

                    detail:

                        "Check could not be completed: " +

                        error.message

                });

            }

        }


        // 1. Browser storage availability

        addCheck("Browser storage availability", function () {

            const key = "nordwestITDiagnostic_" + Date.now();

            let passed = false;

            try {

                localStorage.setItem(key, "diagnostic-test");

                passed =

                    localStorage.getItem(key) ===

                    "diagnostic-test";

            } finally {

                localStorage.removeItem(key);

            }

            return {

                passed: passed,

                detail: passed

                    ? "Local storage read and write verification completed successfully."

                    : "Local storage verification failed."

            };

        });


        // 2. Current session verification

        addCheck("IT administrator session", function () {

            return {

                passed: isAuthorised(),

                detail: isAuthorised()

                    ? "The current session contains the expected IT administrator identity and role."

                    : "The current session does not contain the expected IT administrator role."

            };

        });


        // 3. Unique account identifiers

        addCheck("User account consistency", function () {

            const ids = demoUsers.map(user => user.id);

            const emails = demoUsers.map(

                user => user.email.trim().toLowerCase()

            );

            const passed =

                new Set(ids).size === ids.length &&

                new Set(emails).size === emails.length &&

                demoUsers.every(

                    user =>

                        user.id &&

                        user.name &&

                        user.email &&

                        roleLabels[user.role]

                );

            return {

                passed: Boolean(passed),

                detail: passed

                    ? demoUsers.length +

                      " configured accounts have unique identifiers, unique email addresses and recognised roles."

                    : "Duplicate or incomplete user account records were identified."

            };

        });


        // 4. Stored data format

        addCheck("Stored record format", function () {

            const keys = [

                "nordwestCourses",

                "nordwestMaterials",

                "nordwestAssignments",

                "nordwestSubmissions",

                "nordwestOnlineClasses",

                "nordwestExams",

                "nordwestExamRegistrations",

                "nordwestExamAttempts",

                "nordwestExamSubmissions"

            ];

            const invalid = [];

            let stored = 0;

            keys.forEach(function (key) {

                const value = localStorage.getItem(key);

                if (value === null) {
                    return;
                }

                stored++;

                try {

                    if (!Array.isArray(JSON.parse(value))) {

                        invalid.push(key);

                    }

                } catch (error) {

                    invalid.push(key);

                }

            });

            return {

                passed: invalid.length === 0,

                detail: invalid.length === 0

                    ? stored +

                      " saved record collections contain valid JSON arrays. Unsaved collections use prototype defaults."

                    : "Invalid stored collections: " +

                      invalid.join(", ")

            };

        });


        // 5. Course identifiers and lecturer associations

        addCheck("Course record consistency", function () {

            const courses = getCourses();

            const ids = courses.map(course => course.id);

            const lecturerIds = demoUsers

                .filter(user => user.role === "lecturer")

                .map(user => user.id);

            const invalid = courses.filter(

                course =>

                    !course.id ||

                    !lecturerIds.includes(course.lecturerId) ||

                    !Array.isArray(course.enrolledStudents) ||

                    !Array.isArray(course.coursework)

            );

            const passed =

                new Set(ids).size === ids.length &&

                invalid.length === 0;

            return {

                passed: passed,

                detail: passed

                    ? courses.length +

                      " course records have unique identifiers and recognised lecturer associations."

                    : "Duplicate or invalid course records were identified."

            };

        });


        // 6. Student enrolment associations

        addCheck("Student enrolment integrity", function () {

            const courses = getCourses();

            const studentIds = demoUsers

                .filter(user => user.role === "student")

                .map(user => user.id);

            const invalid = courses.filter(function (course) {

                const enrolled = course.enrolledStudents;

                return (

                    new Set(enrolled).size !== enrolled.length ||

                    enrolled.some(

                        id => !studentIds.includes(id)

                    ) ||

                    enrolled.length > 1

                );

            });

            return {

                passed: invalid.length === 0,

                detail: invalid.length === 0

                    ? "Course enrolments reference recognised students and satisfy the prototype's single-student coursework model."

                    : "Review enrolment records for: " +

                      invalid.map(course => course.id).join(", ")

            };

        });


        // 7. Learning material and assignment associations

        addCheck("Learning record associations", function () {

            const courses = getCourses();

            const records = [

                ...getLearningMaterials(),

                ...getAssignments(),

                ...getOnlineClasses()

            ];

            const invalid = records.filter(function (record) {

                const course = courses.find(

                    item => item.id === record.courseId

                );

                return !course ||

                    course.lecturerId !== record.lecturerId;

            });

            return {

                passed: invalid.length === 0,

                detail: invalid.length === 0

                    ? records.length +

                      " learning material, assignment and online-class records reference matching courses and lecturers."

                    : invalid.length +

                      " learning records require association review."

            };

        });


        // 8. Coursework submission associations

        addCheck("Coursework submission integrity", function () {

            const submissions = getSubmissions();

            const assignments = getAssignments();

            const courses = getCourses();

            const invalid = submissions.filter(function (record) {

                const assignment = assignments.find(

                    item => item.id === record.assignmentId

                );

                const course = courses.find(

                    item => item.id === record.courseId

                );

                return (

                    !assignment ||

                    !course ||

                    assignment.courseId !== record.courseId ||

                    !course.enrolledStudents.includes(

                        record.studentId

                    )

                );

            });

            const ids = submissions.map(item => item.id);

            const passed =

                invalid.length === 0 &&

                new Set(ids).size === ids.length;

            return {

                passed: passed,

                detail: passed

                    ? submissions.length +

                      " coursework submissions reference matching assignments and enrolled students."

                    : "Duplicate or inconsistent coursework submission records require review."

            };

        });


        // 9. Examination configuration

        addCheck("Published examination configuration", function () {

            const exams = getExams().filter(

                exam =>

                    exam.published === true &&

                    exam.cancelled !== true

            );

            const courses = getCourses();

            const invalid = exams.filter(function (exam) {

                const course = courses.find(

                    item => item.id === exam.courseId

                );

                const start = getBerlinClassTimestamp(

                    exam.date,

                    exam.time

                );

                const deadline = new Date(

                    exam.registrationDeadline

                ).getTime();

                return (

                    !course ||

                    course.lecturerId !== exam.lecturerId ||

                    !Number.isFinite(start) ||

                    !Number.isFinite(deadline) ||

                    deadline >= start ||

                    !Number.isFinite(exam.duration) ||

                    exam.duration <= 0 ||

                    !validateExamQuestions(

                        getExamQuestions(exam),

                        exam.maxMarks

                    )

                );

            });

            const ids = getExams().map(exam => exam.id);

            const passed =

                invalid.length === 0 &&

                new Set(ids).size === ids.length;

            return {

                passed: passed,

                detail: passed

                    ? exams.length +

                      " published examinations have valid question configurations, course associations and scheduling records."

                    : "Duplicate examination identifiers or invalid published examination configurations require review."

            };

        });


        // 10. Confirmed registration eligibility

        addCheck("Examination registration integrity", function () {

            const registrations = getExamRegistrations();

            const confirmed = registrations.filter(

                record => record.status === "confirmed"

            );

            const exams = getExams();

            const pairs = confirmed.map(

                record =>

                    record.studentId + "|" + record.examId

            );

            const invalid = confirmed.filter(function (record) {

                const exam = exams.find(

                    item => item.id === record.examId

                );

                return (

                    !exam ||

                    exam.cancelled === true ||

                    exam.published !== true ||

                    exam.courseId !== record.courseId ||

                    !getExamEligibility(

                        record.studentId,

                        record.courseId

                    ).eligible

                );

            });

            const ids = registrations.map(item => item.id);

            const passed =

                invalid.length === 0 &&

                new Set(pairs).size === pairs.length &&

                new Set(ids).size === ids.length;

            return {

                passed: passed,

                detail: passed

                    ? confirmed.length +

                      " confirmed registrations satisfy current coursework eligibility and examination associations."

                    : "Duplicate registrations or inconsistent examination eligibility records require review."

            };

        });


        // 11. Examination submission associations

        addCheck("Examination submission integrity", function () {

            const submissions = getExamSubmissions();

            const attempts = getExamAttempts();

            const exams = getExams();

            const registrations = getExamRegistrations();

            const invalid = submissions.filter(function (record) {

                const attempt = attempts.find(

                    item => item.id === record.attemptId

                );

                const exam = exams.find(

                    item => item.id === record.examId

                );

                const registration = registrations.find(

                    item =>

                        item.examId === record.examId &&

                        item.studentId === record.studentId &&

                        item.courseId === record.courseId &&

                        item.status === "confirmed"

                );

                return (

                    !attempt ||

                    !exam ||

                    !registration ||

                    attempt.studentId !== record.studentId ||

                    attempt.examId !== record.examId ||

                    attempt.courseId !== record.courseId ||

                    exam.courseId !== record.courseId ||

                    attempt.status !== "submitted" ||

                    !validateExamQuestions(

                        record.questions,

                        record.maxMarks

                    )

                );

            });

            const ids = submissions.map(item => item.id);

            const pairs = submissions.map(

                item => item.studentId + "|" + item.examId

            );

            const passed =

                invalid.length === 0 &&

                new Set(ids).size === ids.length &&

                new Set(pairs).size === pairs.length;

            return {

                passed: passed,

                detail: passed

                    ? submissions.length +

                      " examination submissions reference matching attempts, examinations and confirmed registrations."

                    : "Duplicate or inconsistent examination submissions require review."

            };

        });


        // 12. Published grade integrity

        addCheck("Published academic result integrity", function () {

            const assignments = getAssignments();

            const coursework = getSubmissions().filter(

                item =>

                    item.published === true ||

                    (

                        item.id === "SUB-DEMO-001" &&

                        item.status === "reviewed" &&

                        item.published === undefined

                    )

            );

            const examinations = getExamSubmissions().filter(

                item => item.published === true

            );


            function hasApprovalHistory(record) {

                const reviewed = new Date(

                    record.reviewedAt

                ).getTime();

                const approved = new Date(

                    record.approvedAt

                ).getTime();

                const published = new Date(

                    record.publishedAt

                ).getTime();

                return (

                    record.status === "published" &&

                    record.reviewedAt &&

                    record.approvedAt &&

                    record.publishedAt &&

                    Number.isFinite(reviewed) &&

                    Number.isFinite(approved) &&

                    Number.isFinite(published) &&

                    approved >= reviewed &&

                    published >= approved &&

                    record.approvedReviewVersion ===

                        record.reviewedAt &&

                    Boolean(record.reviewedBy) &&

                    record.approvedBy === record.reviewedBy &&

                    record.publishedBy === record.approvedBy

                );

            }


            const invalidCoursework = coursework.filter(

                function (record) {

                    const assignment = assignments.find(

                        item => item.id === record.assignmentId

                    );

                    const legacy =

                        record.id === "SUB-DEMO-001" &&

                        record.status === "reviewed" &&

                        record.published === undefined;

                    return (

                        !assignment ||

                        !areValidResultMarks(

                            record.marks,

                            assignment.maxMarks

                        ) ||

                        (!legacy && !hasApprovalHistory(record))

                    );

                }

            );


            const invalidExaminations = examinations.filter(

                function (record) {

                    return (

                        !areValidResultMarks(

                            record.finalMarks,

                            record.maxMarks

                        ) ||

                        !hasApprovalHistory(record) ||

                        !Number.isFinite(record.objectiveMarks) ||

                        !Number.isFinite(record.manualMarks) ||

                        Math.abs(

                            record.objectiveMarks +

                            record.manualMarks -

                            record.finalMarks

                        ) > 0.000001

                    );

                }

            );


            const passed =

                invalidCoursework.length === 0 &&

                invalidExaminations.length === 0;


            return {

                passed: passed,

                detail: passed

                    ? (coursework.length + examinations.length) +

                      " published results contain valid marks and expected approval history, except the documented legacy demonstration result."

                    : "Published result marks or approval history require review."

            };

        });


        // 13. Microsoft Teams link configuration

        addCheck("Microsoft Teams link configuration", function () {

            const classes = getOnlineClasses().filter(

                item => item.cancelled !== true

            );

            const invalid = classes.filter(

                item => !isValidTeamsLink(item.meetingLink)

            );

            return {

                passed: invalid.length === 0,

                detail: invalid.length === 0

                    ? classes.length +

                      " online-class records contain accepted Microsoft Teams URL formats. Meeting availability has not been verified."

                    : invalid.length +

                      " online-class records contain invalid Teams URL configurations."

            };

        });


        diagnosticTimestamp = new Date().toISOString();

        renderDiagnostics();

    }


    // Display diagnostic results

    function renderDiagnostics() {

        const passed = diagnosticResults.filter(

            result => result.passed

        ).length;

        const warnings = diagnosticResults.length - passed;


        byId("itCheckCount").textContent =

            diagnosticResults.length;

        byId("itPassedCount").textContent = passed;

        byId("itFailedCount").textContent = warnings;

        byId("itWarningCount").textContent = warnings;


        byId("itDiagnosticTimestamp").textContent =

            "Last local diagnostic run: " +

            formatAssignmentDate(diagnosticTimestamp);


        const list = byId("itDiagnosticList");

        list.replaceChildren();


        diagnosticResults.forEach(function (result) {

            const article = document.createElement("article");

            article.className =

                "it-diagnostic-record " +

                (result.passed ? "passed" : "warning");


            const header = document.createElement("div");

            header.className = "admin-record-header";


            header.append(

                createText("h3", result.name),

                createText(

                    "span",

                    result.passed ? "Passed" : "Review required",

                    "status-label " +

                    (

                        result.passed

                            ? "it-status-passed"

                            : "it-status-warning"

                    )

                )

            );


            article.append(

                header,

                createText("p", result.detail)

            );


            list.appendChild(article);

        });

    }


    // Integration readiness information

    function getIntegrationRecords() {

        const classes = getOnlineClasses().filter(

            item => item.cancelled !== true

        );

        const validLinks = classes.filter(

            item => isValidTeamsLink(item.meetingLink)

        ).length;


        return [

            {

                name: "Microsoft Teams",

                status: "Link-based prototype",

                detail:

                    validLinks + " of " + classes.length +

                    " online-class records contain accepted Teams URL formats.",

                limitation:

                    "Live meeting creation, authentication and Microsoft Graph integration are not implemented."

            },

            {

                name: "Student Information System",

                status: "Planned integration",

                detail:

                    "Student identities and enrolments are retrieved from local demonstration records.",

                limitation:

                    "External student information system connectivity requires an agreed API and data exchange specification."

            },

            {

                name: "Identity management",

                status: "Simulated authentication",

                detail:

                    "Five configured user roles are supported through demonstration accounts and session storage.",

                limitation:

                    "Institutional single sign-on and server-side identity verification are not implemented."

            },

            {

                name: "Email notification service",

                status: "Planned integration",

                detail:

                    "Published grade notifications are displayed within the student portal.",

                limitation:

                    "External email delivery requires a configured notification service."

            },

            {

                name: "AI-assisted assessment",

                status: "Simulated assistance",

                detail:

                    "Lecturers can access demonstration rubric guidance during assessment review.",

                limitation:

                    "No external AI model processes student submissions."

            },

            {

                name: "Academic data storage",

                status: "Browser-based prototype",

                detail:

                    "Academic records are shared between prototype interfaces through local storage.",

                limitation:

                    "A secure central database, backups and multi-user synchronisation are required for production deployment."

            }

        ];

    }


    function renderIntegrations() {

        const list = byId("itIntegrationList");

        list.replaceChildren();


        getIntegrationRecords().forEach(function (record) {

            const article = document.createElement("article");

            article.className = "it-integration-card";


            article.append(

                createText(

                    "span",

                    record.status,

                    "status-label pending"

                ),

                createText("h3", record.name),

                createText("p", record.detail),

                createText("p", record.limitation)

            );


            list.appendChild(article);

        });

    }


    // Export technical diagnostic report

    byId("exportITReport").addEventListener(

        "click",

        function () {

            if (!isAuthorised()) {
                return;
            }

            const feedback = byId("itReportFeedback");

            try {

                // Run fresh checks before preparing report

                runDiagnostics();

                const passed = diagnosticResults.filter(

                    result => result.passed

                ).length;


                const lines = [

                    "NORDWEST BUSINESS SCHOOL",

                    "LMS TECHNICAL DIAGNOSTIC REPORT",

                    "",

                    "Environment: Academic prototype",

                    "Generated: " + diagnosticTimestamp,

                    "Prepared by role: IT administrator",

                    "",

                    "SYSTEM SUMMARY",

                    "Configured accounts: " + demoUsers.length,

                    "Configured roles: " +

                        new Set(

                            demoUsers.map(user => user.role)

                        ).size,

                    "Core LMS service areas: 4",

                    "Checks performed: " +

                        diagnosticResults.length,

                    "Passed: " + passed,

                    "Warnings: " +

                        (diagnosticResults.length - passed),

                    "",

                    "DIAGNOSTIC RESULTS",

                    ""

                ];


                diagnosticResults.forEach(function (result) {

                    lines.push(

                        (result.passed ? "[PASSED] " : "[WARNING] ") +

                        result.name

                    );

                    lines.push(result.detail);

                    lines.push("");

                });


                lines.push("INTEGRATION READINESS");

                lines.push("");


                getIntegrationRecords().forEach(function (record) {

                    lines.push(record.name);

                    lines.push("Status: " + record.status);

                    lines.push(record.detail);

                    lines.push(record.limitation);

                    lines.push("");

                });


                lines.push("PROTOTYPE LIMITATIONS");

                lines.push(

                    "These checks verify selected local records and configuration rules only."

                );

                lines.push(

                    "They do not certify security, GDPR compliance, production availability or external service connectivity."

                );

                lines.push(

                    "No real student information or account passwords are included."

                );


                const blob = new Blob(

                    [lines.join("\r\n")],

                    {

                        type: "text/plain;charset=utf-8;"

                    }

                );


                const url = URL.createObjectURL(blob);

                const link = document.createElement("a");

                link.href = url;

                link.download =

                    "NordWest_IT_Diagnostic_Report.txt";

                document.body.appendChild(link);

                link.click();

                link.remove();


                setTimeout(function () {

                    URL.revokeObjectURL(url);

                }, 1000);


                feedback.className =

                    "feedback-message success";

                feedback.textContent =

                    "Technical diagnostic report prepared for download.";

                feedback.hidden = false;


            } catch (error) {

                feedback.className =

                    "feedback-message error";

                feedback.textContent =

                    error.message ||

                    "Unable to export technical diagnostic report.";

                feedback.hidden = false;

            }

        }

    );


    // Search and filtering controls

    byId("itUserSearch").addEventListener(

        "input",

        renderUsers

    );


    byId("itRoleFilter").addEventListener(

        "change",

        renderUsers

    );


    byId("runITDiagnostics").addEventListener(

        "click",

        runDiagnostics

    );


    // Sidebar navigation

    document.querySelectorAll(".sidebar-nav a")

        .forEach(function (link) {

            link.addEventListener("click", function () {

                document.querySelectorAll(".sidebar-nav a")

                    .forEach(function (item) {

                        item.classList.remove("active");

                    });

                link.classList.add("active");

            });

        });


    // Refresh shared system information

    function refreshITAdministration() {

        if (!isAuthorised()) {

            window.location.replace("../index.html");

            return;

        }

        updateStatistics();

        renderUsers();

        renderPermissions();

        renderIntegrations();

        runDiagnostics();

    }


    window.addEventListener("storage", function (event) {

        if (

            event.key === null ||

            [

                "nordwestCourses",

                "nordwestMaterials",

                "nordwestAssignments",

                "nordwestSubmissions",

                "nordwestOnlineClasses",

                "nordwestExams",

                "nordwestExamRegistrations",

                "nordwestExamAttempts",

                "nordwestExamSubmissions"

            ].includes(event.key)

        ) {

            refreshITAdministration();

        }

    });


    window.addEventListener("pageshow", function (event) {

        if (event.persisted) {

            refreshITAdministration();

        }

    });


    // Initial page setup

    refreshITAdministration();

}
