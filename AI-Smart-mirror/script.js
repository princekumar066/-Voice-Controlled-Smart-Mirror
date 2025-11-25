// =================== DIGITAL RAIN ===================
const canvas = document.getElementById('rainCanvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const letters = "アカサタナハマヤラワABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
const fontSize = 20;
const columns = canvas.width / fontSize;
const drops = Array(Math.floor(columns)).fill(1);

function drawRain() {
    ctx.fillStyle = "rgba(0,0,0,0.05)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#0ff";
    ctx.font = fontSize + "px monospace";

    for (let i = 0; i < drops.length; i++) {
        const text = letters.charAt(Math.floor(Math.random() * letters.length));
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);
        drops[i]++;
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
        }
    }
    requestAnimationFrame(drawRain);
}
drawRain();

// =================== TIME & DATE ===================
function updateTime() {
    const now = new Date();
    const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const date = now.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' });
    document.getElementById('time').textContent = time;
    document.getElementById('date').textContent = date;
}
setInterval(updateTime, 1000);
updateTime();

// =================== WEATHER ===================
// OpenWeatherMap API key needed
async function fetchWeather() {
    const city = 'New Delhi';
    const apiKey = 'YOUR_WEATHER_API_KEY';
    try {
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`);
        const data = await response.json();
        document.getElementById('temp').textContent = `${Math.round(data.main.temp)}°C`;
        document.getElementById('condition').textContent = data.weather[0].description;
    } catch (err) {
        console.error(err);
    }
}
fetchWeather();
setInterval(fetchWeather, 10 * 60 * 1000);

// =================== NEWS ===================
// NewsAPI key needed
async function fetchNews() {
    const apiKey = 'YOUR_NEWS_API_KEY';
    try {
        const response = await fetch(`https://newsapi.org/v2/top-headlines?country=in&apiKey=${apiKey}`);
        const data = await response.json();
        const newsList = document.getElementById('news-list');
        newsList.innerHTML = '';
        data.articles.slice(0, 5).forEach(article => {
            const li = document.createElement('li');
            li.textContent = article.title;
            newsList.appendChild(li);
        });
    } catch (err) {
        console.error(err);
    }
}
fetchNews();
setInterval(fetchNews, 30 * 60 * 1000);

// =================== QUOTES ===================
const quotes = [
    "Believe you can and you're halfway there.",
    "Every day is a second chance.",
    "Do what you can, with what you have, where you are.",
    "Dream big and dare to fail.",
    "Keep going. Be all in."
];
function displayQuote() {
    const quote = quotes[Math.floor(Math.random() * quotes.length)];
    document.getElementById('quote-text').textContent = quote;
}
displayQuote();
setInterval(displayQuote, 60 * 60 * 1000); // change hourly

// =================== CALENDAR & REMINDERS ===================
const calendarEvents = [
    "Team Meeting at 10 AM",
    "Doctor Appointment at 3 PM",
    "Project Deadline at 6 PM"
];
const reminders = [
    "Drink water",
    "Stretch for 5 minutes",
    "Check emails"
];

function displayCalendar() {
    const list = document.getElementById('calendar-list');
    list.innerHTML = '';
    calendarEvents.forEach(event => {
        const li = document.createElement('li');
        li.textContent = event;
        list.appendChild(li);
    });
}
function displayReminders() {
    const list = document.getElementById('reminder-list');
    list.innerHTML = '';
    reminders.forEach(rem => {
        const li = document.createElement('li');
        li.textContent = rem;
        list.appendChild(li);
    });
}
displayCalendar();
displayReminders();

// =================== VOICE CONTROL & AI RESPONSES ===================
const voiceStatus = document.getElementById('voice-status');

function speak(text) {
    const synth = window.speechSynthesis;
    const utter = new SpeechSynthesisUtterance(text);
    utter.rate = 1;
    utter.pitch = 1;
    synth.speak(utter);
}

function startVoiceRecognition() {
    if (!('webkitSpeechRecognition' in window)) {
        voiceStatus.textContent = "Voice recognition not supported!";
        return;
    }

    const recognition = new webkitSpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
        voiceStatus.textContent = "Listening...";
    };

    recognition.onerror = (event) => {
        voiceStatus.textContent = `Error: ${event.error}`;
    };

    recognition.onresult = (event) => {
        const transcript = event.results[event.results.length - 1][0].transcript.trim().toLowerCase();
        voiceStatus.textContent = `You said: "${transcript}"`;
        handleCommand(transcript);
    };

    recognition.start();
}

function handleCommand(command) {
    if (command.includes('hello mirror')) {
        const text = 'Hello! How can I assist you today?';
        voiceStatus.textContent = text;
        speak(text);
    } else if (command.includes('weather')) {
        fetchWeather();
        speak("Fetching weather information.");
    } else if (command.includes('news')) {
        fetchNews();
        speak("Here are the latest news headlines.");
    } else if (command.includes('time')) {
        const timeNow = document.getElementById('time').textContent;
        speak(`The current time is ${timeNow}`);
    } else if (command.includes('quote')) {
        displayQuote();
        const quoteNow = document.getElementById('quote-text').textContent;
        speak(`Here is a quote: ${quoteNow}`);
    } else if (command.includes('calendar')) {
        displayCalendar();
        speak("Here are your calendar events.");
    } else if (command.includes('reminder')) {
        displayReminders();
        speak("Here are your reminders.");
    } else {
        const text = "Sorry, I did not understand that command.";
        voiceStatus.textContent = text;
        speak(text);
    }
}

startVoiceRecognition();
