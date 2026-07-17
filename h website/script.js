document.getElementById('contactForm').addEventListener('submit', function(e){
  e.preventDefault();
  alert('Thank you for reaching out! We will contact you soon.');
});
const services = {
  plumbing: {
    title: 'Plumbing',
    details: '<ul><li>Leak repairs</li><li>Pipe installations</li><li>24/7 emergency service</li></ul>',
    price: 'Starting at ₹500'
  },
  electric: {
    title: 'Electrical',
    details: '<ul><li>Wiring</li><li>Switch and panel repair</li><li>Lighting installation</li></ul>',
    price: 'Starting at ₹400'
  },
  cleaning: {
    title: 'Cleaning',
    details: '<ul><li>Home & office cleaning</li><li>Deep cleaning</li><li>Event clean-up</li></ul>',
    price: 'Starting at ₹300'
  }
}
function showDetails(key) {
  document.getElementById('modal-body').innerHTML =
    `<h3>${services[key].title}</h3>
    ${services[key].details}
    <p><strong>Price:</strong> ${services[key].price}</p>
    <button onclick="closeModal()" class="select-btn">Book This Service</button>`;
  document.getElementById('service-modal').style.display = 'flex';
}
function closeModal() {
  document.getElementById('service-modal').style.display = 'none';
}
function openModal() {
  document.getElementById('bookingModal').style.display = 'flex';
}

function closeModal() {
  document.getElementById('bookingModal').style.display = 'none';
}

const roleSelect = document.querySelector('#registerForm select[name="role"]');
const skillsLabel = document.getElementById('skillsLabel');
const serviceNeededLabel = document.getElementById('serviceNeededLabel');

roleSelect.addEventListener('change', (e) => {
  if (e.target.value === 'service-provider') {
    skillsLabel.style.display = 'block';
    serviceNeededLabel.style.display = 'none';
  } else if (e.target.value === 'service-seeker') {
    serviceNeededLabel.style.display = 'block';
    skillsLabel.style.display = 'none';
  } else {
    skillsLabel.style.display = 'none';
    serviceNeededLabel.style.display = 'none';
  }
});

document.getElementById('registerForm').addEventListener('submit', function(e) {
  e.preventDefault();
  alert('Thank you for registering! We will contact you soon.');
  this.reset();
  skillsLabel.style.display = 'none';
  serviceNeededLabel.style.display = 'none';
  closeModal();
});
function toggleModal(show) {
  const modal = document.getElementById('modal');
  if (show) {
    modal.style.display = 'flex';
  } else {
    modal.style.display = 'none';
    resetForm();
  }
}

document.getElementById('registerForm').addEventListener('submit', function(e) {
  e.preventDefault();
  alert('Thank you for registering! We will contact you soon.');
  this.reset();
  skillsLabel.style.display = 'none';
  serviceNeededLabel.style.display = 'none';
  closeModal();
});
// Live Chat Widget Logic
const chatToggleBtn = document.getElementById('chat-toggle-btn');
const chatBox = document.getElementById('chat-box');
const chatCloseBtn = document.getElementById('chat-close-btn');
const chatForm = document.getElementById('chat-form');
const chatInput = document.getElementById('chat-input');
const chatMessages = document.getElementById('chat-messages');

chatToggleBtn.addEventListener('click', () => {
  chatBox.style.display = 'flex';
  chatToggleBtn.style.display = 'none';
});

chatCloseBtn.addEventListener('click', () => {
  chatBox.style.display = 'none';
  chatToggleBtn.style.display = 'block';
});

chatForm.addEventListener('submit', function(e) {
  e.preventDefault();
  const msg = chatInput.value.trim();
  if (msg) {
    const userMsg = document.createElement('div');
    userMsg.textContent = "You: " + msg;
    userMsg.style.margin = "0.5em 0";
    userMsg.style.textAlign = "right";
    chatMessages.appendChild(userMsg);

    // Simulate bot reply
    setTimeout(() => {
      const botMsg = document.createElement('div');
      botMsg.textContent = "Support: Thank you for your message! We'll get back to you soon.";
      botMsg.style.margin = "0.5em 0";
      botMsg.style.textAlign = "left";
      chatMessages.appendChild(botMsg);
      chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 800);

    chatInput.value = '';
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }
});
