// Safely render HTML without innerHTML
function safeRender(selector, htmlString) {
  const targetElement = document.querySelector(selector);

  if (!targetElement) {
    throw new Error(`Element not found: ${selector}`);
  }

  // Sanitize HTML and return a DocumentFragment
  const cleanFragment = DOMPurify.sanitize(htmlString, {
    USE_PROFILES: { html: true },
    RETURN_DOM_FRAGMENT: true,
  });

  // Replace existing content with sanitized nodes
  targetElement.replaceChildren(cleanFragment);
}

// Load HTML components
async function loadHTML(file, selector) {
  try {
    const response = await fetch(file);

    if (!response.ok) {
      throw new Error(`Failed to load ${file}: ${response.status}`);
    }

    const htmlString = await response.text();

    safeRender(selector, htmlString);
  } catch (error) {
    console.error(error);
  }
}

// Load header
loadHTML("header.html", "#header-container");

// Load main content
loadHTML("article.html", "#content-container");
