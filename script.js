
// State
let tasks = [];

// DOM Elements
const taskInput = document.getElementById('taskInput');
const categoryInput = document.getElementById('categoryInput');
const taskList = document.getElementById('taskList');
const advisorSection = document.getElementById('advisorSection');
const starsContainer = document.getElementById('starsContainer');
const adviceContainer = document.getElementById('adviceContainer');
const motivationalText = document.getElementById('motivationalText');

// Advice Knowledge Base
const adviceDatabase = {
    'Exercise': [
        "Try interval training (HIIT) to maximize efficiency in short bursts.",
        "Consistency beats intensity. Just showing up is 80% of the work.",
        "Remember to hydrate and stretch before jumping into the workout."
    ],
    'Study': [
        "Break your study session into 25-minute Pomodoro intervals.",
        "Try the Feynman technique: Explain the concept simply to understand it better.",
        "Review your notes before sleeping to improve retention."
    ],
    'Programming': [
        "Don't just copy code; type it out to build muscle memory.",
        "Debug by printing constraints and variables to narrow down the issue.",
        "Take a walk if you're stuck. The solution often comes when you step away."
    ],
    'Work': [
        "Prioritize the hardest task first (Eat the Frog).",
        "Clear your workspace to clear your mind.",
        "Batch similar tasks like emails to save mental energy."
    ],
    'Other': [
        "Break big tasks into small, actionable steps.",
        "Set a 2-minute timer to just get started.",
        "Eliminate distractions—phone away, notifications off."
    ]
};

const motivationalQuotes = [
    "Great start today! Focus on small wins to build momentum.",
    "Progress is progress, no matter how small.",
    "You are capable of more than you know. Keep going!",
    "Success is the sum of small efforts repeated day in and day out.",
    "Your future self will thank you for the work you do today."
];

// Initialize with some demo data if empty
function init() {
    if (tasks.length === 0) {
        // Optional: Pre-fill for demo purposes?
        // addTaskInternal('Complete 30-minute exercise', 'Exercise');
        // addTaskInternal('Study Data Structures', 'Study');
    }
}

// Add Task - Entry Point
function addTask() {
    const text = taskInput.value.trim();
    const category = categoryInput.value;

    if (text) {
        addTaskInternal(text, category);
        taskInput.value = '';
        renderTasks();
        hideAdvisor(); // Hide old advice when state changes
    }
}

// Add Task - Internal Logic
function addTaskInternal(text, category) {
    const task = {
        id: Date.now(),
        text: text,
        category: category,
        completed: false
    };
    tasks.push(task);
}

// Toggle Task Completion
function toggleTask(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.completed = !task.completed;
        renderTasks();
        hideAdvisor();
    }
}

// Delete Task
function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    renderTasks();
    hideAdvisor();
}

// Render Tasks to DOM
function renderTasks() {
    taskList.innerHTML = '';
    tasks.forEach(task => {
        const li = document.createElement('li');
        li.className = `task-item ${task.completed ? 'completed-task' : ''}`;
        
        li.innerHTML = `
            <div class="task-info">
                <input type="checkbox" class="task-checkbox" 
                    ${task.completed ? 'checked' : ''} 
                    onchange="toggleTask(${task.id})">
                <div>
                    <span class="task-text">${escapeHtml(task.text)}</span>
                    <span class="task-category">${task.category}</span>
                </div>
            </div>
            <button class="delete-btn" onclick="deleteTask(${task.id})">
                <i class="fa-solid fa-trash"></i>
            </button>
        `;
        taskList.appendChild(li);
    });
}

// Generate Feedback / Advisor Logic
function generateFeedback() {
    if (tasks.length === 0) {
        alert("Please add some tasks first!");
        return;
    }

    const completedCount = tasks.filter(t => t.completed).length;
    const totalCount = tasks.length;
    const completionRate = completedCount / totalCount;

    // 1. Calculate Stars
    let starCount = 0;
    if (completionRate === 1) starCount = 5;
    else if (completionRate >= 0.75) starCount = 4;
    else if (completionRate >= 0.5) starCount = 3;
    else if (completionRate >= 0.25) starCount = 2;
    else starCount = 1;

    // Render Stars
    let starsHtml = '';
    for (let i = 0; i < 5; i++) {
        if (i < starCount) {
            starsHtml += '<i class="fa-solid fa-star"></i>';
        } else {
            starsHtml += '<i class="fa-regular fa-star"></i>';
        }
    }
    starsContainer.innerHTML = starsHtml;

    // 2. Generate Advice for Incomplete Tasks
    let adviceHtml = '';
    const incompleteTasks = tasks.filter(t => !t.completed);
    
    if (incompleteTasks.length === 0) {
        adviceHtml = `<div class="advice-item"><i class="fa-solid fa-check-circle advice-icon"></i> <span>All tasks completed! You are a superstar today!</span></div>`;
    } else {
        // Group by category to avoid repetitive advice
        const categoriesNeedingAdvice = [...new Set(incompleteTasks.map(t => t.category))];
        
        categoriesNeedingAdvice.forEach(cat => {
            // Pick random advice for this category
            const adviceList = adviceDatabase[cat] || adviceDatabase['Other'];
            const randomAdvice = adviceList[Math.floor(Math.random() * adviceList.length)];
            
            adviceHtml += `
                <div class="advice-item">
                    <i class="fa-solid fa-lightbulb advice-icon"></i>
                    <div>
                        <strong>${cat} Tip:</strong> ${randomAdvice}
                    </div>
                </div>
            `;
        });
    }
    adviceContainer.innerHTML = adviceHtml;

    // 3. Motivational Message
    const randomQuote = motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)];
    motivationalText.textContent = randomQuote;

    // Show Section
    advisorSection.classList.remove('hidden');
    
    // Smooth scroll to advisor
    advisorSection.scrollIntoView({ behavior: 'smooth' });
}

function hideAdvisor() {
    advisorSection.classList.add('hidden');
}

function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, function(m) { return map[m]; });
}

// Allow Enter key to add task
taskInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addTask();
    }
});
