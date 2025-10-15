// Menu Button 
document.addEventListener('DOMContentLoaded', function() {
  const menuButton = document.getElementById("MenuButton");
  const dropdownMenu = document.getElementById("dropdown");
  const mobileNav = document.getElementById("dropdownMenu");
  const body = document.body;
  
  
  if (!menuButton || !dropdownMenu) {
    console.error("Menu elements not found");
    return;
  }

  // Toggle menu 
  function toggleMenu() {
    const isOpen = dropdownMenu.classList.contains("active");
    
    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  }


  function openMenu() {
    dropdownMenu.classList.add("active");
    menuButton.classList.add("active");
    body.style.overflow = "hidden"; // Prevent scrolling when menu is open
    
    
    const lines = menuButton.querySelectorAll(".nav-menu-btn-line");
    if (lines.length >= 3) {
      lines[0].style.transform = "rotate(45deg) translateY(8px)";
      lines[1].style.opacity = "0";
      lines[2].style.transform = "rotate(-45deg) translateY(-8px)";
    }
  }

  
  function closeMenu() {
    dropdownMenu.classList.remove("active");
    menuButton.classList.remove("active");
    body.style.overflow = ""; // Restore scrolling
    
    const lines = menuButton.querySelectorAll(".nav-menu-btn-line");
    if (lines.length >= 3) {
      lines[0].style.transform = "";
      lines[1].style.opacity = "1";
      lines[2].style.transform = "";
    }
  }

  // Click handler for menu button
  menuButton.addEventListener("click", function(e) {
    e.preventDefault();
    e.stopPropagation();
    toggleMenu();
  });

  
  document.addEventListener("click", function(e) {
    if (!menuButton.contains(e.target) && !dropdownMenu.contains(e.target)) {
      closeMenu();
    }
  });

  
  document.addEventListener("keydown", function(e) {
    if (e.key === "Escape" && dropdownMenu.classList.contains("active")) {
      closeMenu();
    }
  });

  
  const dropdownLinks = dropdownMenu.querySelectorAll("a");
  dropdownLinks.forEach(link => {
    link.addEventListener("click", function() {
      
      setTimeout(closeMenu, 100);
    });
  });


  let resizeTimer;
  window.addEventListener("resize", function() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function() {
      if (window.innerWidth > 991 && dropdownMenu.classList.contains("active")) {
        closeMenu();
      }
    }, 250);
  });

  
  menuButton.addEventListener("keydown", function(e) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleMenu();
    }
  });
});

// Additional CSS 
const style = document.createElement('style');
style.textContent = `
  /* Menu dropdown styles */
  #dropdown {
    display: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100vh;
    background: white;
    z-index: 999;
    overflow-y: auto;
    transform: translateY(-100%);
    transition: transform 0.3s ease-in-out;
  }

  #dropdown.active {
    display: block;
    transform: translateY(0);
  }

  /* Menu button animation */
  .menu-button .nav-menu-btn-line {
    transition: all 0.3s ease;
    transform-origin: center;
  }

  .menu-button.active {
    z-index: 1000;
  }

  /* Smooth transitions */
  .nav-menu-btn-line {
    transition: transform 0.3s ease, opacity 0.3s ease;
  }

  /* Mobile nav positioning */
  @media (max-width: 991px) {
    #dropdown {
      padding-top: 80px; /* Account for fixed header */
    }
  }

  @media (min-width: 992px) {
    #dropdown {
      position: absolute;
      height: auto;
      transform: translateY(0);
      display: none;
    }
    
    #dropdown.active {
      display: block;
    }
  }
`;
document.head.appendChild(style);