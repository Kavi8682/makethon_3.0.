// Authentication Functions
function loginWithGmail() {
    alert('Gmail authentication would integrate with Google OAuth here');
    // Simulate successful login
    setTimeout(() => {
        window.location.href = 'permissions.html';
    }, 500);
}

function sendOTP() {
    const phone = document.getElementById('phoneNumber').value;
    if (!phone) {
        alert('Please enter a phone number');
        return;
    }
    alert(`OTP sent to ${phone}`);
    document.getElementById('otpSection').classList.remove('hidden');
}

function verifyOTP() {
    const otp = document.getElementById('otpCode').value;
    if (!otp) {
        alert('Please enter the OTP');
        return;
    }
    alert('Login successful!');
    window.location.href = 'permissions.html';
}

// Camera Permission Functions
let cameraStream = null;

async function requestCameraPermission() {
    try {
        cameraStream = await navigator.mediaDevices.getUserMedia({ video: true });
        alert('Camera access granted!');
        cameraStream.getTracks().forEach(track => track.stop());
        window.location.href = 'chat.html';
    } catch (error) {
        alert('Camera access denied. You can still use the app with limited features.');
        window.location.href = 'chat.html';
    }
}

function skipPermission() {
    window.location.href = 'chat.html';
}

// Chat Functions
function sendMessage() {
    const input = document.getElementById('userInput');
    const message = input.value.trim();
    
    if (!message) return;
    
    addMessage(message, 'user');
    input.value = '';
    
    // Simulate AI response
    setTimeout(() => {
        const responses = [
            'I understand your question. Let me help you with that.',
            'That\'s an interesting query! Here\'s what I think...',
            'Based on my analysis, I can provide you with this information...',
            'Great question! Let me break this down for you.'
        ];
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        addMessage(randomResponse, 'ai');
    }, 1000);
}

function addMessage(text, sender) {
    const messagesContainer = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}`;
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    contentDiv.textContent = text;
    
    messageDiv.appendChild(contentDiv);
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function addImageMessage(imageData) {
    const messagesContainer = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message user';
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    
    const img = document.createElement('img');
    img.src = imageData;
    img.className = 'message-image';
    
    contentDiv.appendChild(img);
    messageDiv.appendChild(contentDiv);
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

async function captureImage() {
    const video = document.getElementById('cameraPreview');
    const canvas = document.getElementById('captureCanvas');
    
    try {
        if (!cameraStream) {
            cameraStream = await navigator.mediaDevices.getUserMedia({ video: true });
        }
        
        video.srcObject = cameraStream;
        video.classList.remove('hidden');
        
        // Capture after 3 seconds
        setTimeout(() => {
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(video, 0, 0);
            
            const imageData = canvas.toDataURL('image/png');
            addImageMessage(imageData);
            
            video.classList.add('hidden');
            cameraStream.getTracks().forEach(track => track.stop());
            cameraStream = null;
            
            // Simulate AI analyzing the image
            setTimeout(() => {
                addMessage('I can see the image you captured. How can I help you analyze it?', 'ai');
            }, 1000);
        }, 3000);
        
    } catch (error) {
        alert('Unable to access camera. Please grant camera permissions.');
    }
}

function handleFileUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    // Check if file is an image
    if (!file.type.startsWith('image/')) {
        alert('Please upload an image file');
        return;
    }
    
    const reader = new FileReader();
    reader.onload = function(e) {
        const imageData = e.target.result;
        addImageMessage(imageData);
        
        // Simulate AI analyzing the uploaded image
        setTimeout(() => {
            addMessage('I can see the image you uploaded. How can I help you analyze it?', 'ai');
        }, 1000);
    };
    reader.readAsDataURL(file);
    
    // Reset file input
    event.target.value = '';
}

function goToProfile() {
    window.location.href = 'profile.html';
}

function goToChat() {
    window.location.href = 'chat.html';
}

// Profile Functions
function verifyPhone() {
    const phone = document.getElementById('userPhone').value;
    if (!phone) {
        alert('Please enter a phone number');
        return;
    }
    alert(`Verification OTP sent to ${phone}`);
    document.getElementById('phoneOtpSection').classList.remove('hidden');
}

function verifyPhoneOTP() {
    const otp = document.getElementById('phoneOtp').value;
    if (!otp) {
        alert('Please enter the OTP');
        return;
    }
    alert('Phone number verified successfully!');
    document.getElementById('phoneOtpSection').classList.add('hidden');
}

function saveProfile() {
    const name = document.getElementById('userName').value;
    const dob = document.getElementById('userDOB').value;
    const phone = document.getElementById('userPhone').value;
    
    if (!name || !dob || !phone) {
        alert('Please fill in all fields');
        return;
    }
    
    alert('Profile saved successfully!');
}

// Allow Enter key to send messages
document.addEventListener('DOMContentLoaded', () => {
    const input = document.getElementById('userInput');
    if (input) {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
});
