function injectSidebar() {
  if (document.getElementById("chatgpt-sidebar-toggle")) return;

  const toggle = document.createElement("button");
  toggle.id = "chatgpt-sidebar-toggle";
  toggle.textContent = "💬";
  toggle.style.cssText = `
    position: fixed;
    top: 50%;
    right: 0;
    z-index: 99999;
    padding: 10px;
    border-radius: 6px 0 0 6px;
    background-color: #4a90e2;
    color: white;
    border: none;
    cursor: pointer;
  `;

  toggle.onclick = () => {
    const existing = document.getElementById("chatgpt-sidebar-frame");
    if (existing) {
      existing.remove();
    } else {
      const iframe = document.createElement("iframe");
      iframe.src = chrome.runtime.getURL("sidebar.html");
      iframe.id = "chatgpt-sidebar-frame";
      iframe.style.cssText = `
        position: fixed;
        top: 0;
        right: 0;
        height: 100vh;
        width: 400px;
        z-index: 99998;
        border: none;
        box-shadow: -2px 0 5px rgba(0,0,0,0.2);
      `;
      document.body.appendChild(iframe);
    }
  };

  document.body.appendChild(toggle);
}

injectSidebar();
