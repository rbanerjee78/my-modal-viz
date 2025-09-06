// Community Viz code for Looker Studio

function drawViz(data) {
  // Create button
  const container = document.createElement('div');
  const button = document.createElement('button');
  button.innerText = 'Open Modal';
  container.appendChild(button);

  // Create modal
  const modal = document.createElement('div');
  modal.className = 'modal';
  modal.innerHTML = `
    <div class="modal-content">
      <h3>Hello from Modal!</h3>
      <p>This is a custom community visualisation.</p>
      <button id="closeModal">Close</button>
    </div>
  `;
  container.appendChild(modal);

  // Add events
  button.onclick = () => modal.style.display = 'flex';
  modal.querySelector('#closeModal').onclick = () => modal.style.display = 'none';

  // Render into Looker Studio
  document.body.innerHTML = '';
  document.body.appendChild(container);
}

// Entry point
(function() {
  // Looker Studio provides dscc API, but we can run without it for testing
  if (typeof dscc !== "undefined") {
    dscc.subscribeToData(drawViz, { transform: dscc.tableTransform });
  } else {
    // Fallback for local test
    drawViz({ tables: { DEFAULT: [] } });
  }
})();
