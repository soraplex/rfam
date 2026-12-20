// Safe rendering function to prevent XSS attacks
function safeRender(selector, htmlString) {
  const targetElement = document.querySelector(selector);

  // Sanitize first
  const clean = DOMPurify.sanitize(htmlString);

  // Always use innerHTML — setHTML does not exist
  targetElement.innerHTML = clean;
}

// Load header safely
fetch("header.html")
  .then((response) => response.text())
  .then((data) => safeRender("#header-container", data));

// Load main content safely
fetch("article.html")
  .then((response) => response.text())
  .then((data) => safeRender("#content-container", data));
