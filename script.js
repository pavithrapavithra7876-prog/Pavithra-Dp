// script.js

document.addEventListener("DOMContentLoaded", function() {

  // Example: Highlight header on mouse over

  const header = document.querySelector('header');

  header.addEventListener('mouseenter', function() {

    header.style.backgroundColor = "#215380";

  });

  header.addEventListener('mouseleave', function() {

    header.style.backgroundColor = "#282c34";

  });

  // Example: Show last updated date alert on clicking footer

  const footer = document.querySelector('footer');

  footer.addEventListener('click', function() {

    alert("Last Updated: August 29th, 2025");

  });

});



 