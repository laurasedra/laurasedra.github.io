<?php
// Detect the current PHP filename so the matching nav link gets the .current highlight
$currentPage = basename($_SERVER['PHP_SELF']);
?>
<nav class="navigation">
    <!-- Compact mobile header bar (hidden on desktop, shown at <= 600px) -->
    <div class="nav-mobile-bar">
        <span class="nav-brand">Laura Sedra</span>
        <button id="menuToggle" class="menu-toggle" type="button" aria-label="Toggle navigation menu" aria-expanded="false">☰</button>
    </div>

    <!-- Navigation links (horizontal on desktop, collapsible dropdown on mobile) -->
    <div class="nav-links" id="navLinks">
        <a href="project1_home.php" class="<?php if ($currentPage == 'project1_home.php') echo 'current'; ?>">Home</a>
        <a href="project1_aboutMe.php" class="<?php if ($currentPage == 'project1_aboutMe.php') echo 'current'; ?>">About Me</a>
        <a href="project1_projects.php" class="<?php if ($currentPage == 'project1_projects.php') echo 'current'; ?>">Projects</a>
        <a href="project1_contact.php" class="<?php if ($currentPage == 'project1_contact.php') echo 'current'; ?>">Contact Me</a>
        <a href="project1_messages.php" class="<?php if ($currentPage == 'project1_messages.php') echo 'current'; ?>">Messages</a>
    </div>
</nav>
<!-- Toggles body.dark-mode in script.js -->
<button id="themeToggle">Dark Mode</button>
