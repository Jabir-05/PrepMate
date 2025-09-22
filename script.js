let currentWeek = 1;
let summaryChart;

const tableBody = document.getElementById('tableBody');
const progressBar = document.getElementById('progressBar');
const dailyList = document.getElementById('dailyList');
const notesArea = document.getElementById('notes');
const summaryChartEl = document.getElementById('summaryChart');

// Full 6-week plan
const allWeeks = {
  1:[{day:'Mon',DSA:'Arrays',SQL:'Basic Queries',FullStack:'HTML',CS:'OOP',English:'Grammar',done:false},{day:'Tue',DSA:'LinkedList',SQL:'Joins',FullStack:'CSS',CS:'DB',English:'Reading',done:false},{day:'Wed',DSA:'Stack',SQL:'Aggregation',FullStack:'JS',CS:'Networking',English:'Writing',done:false},{day:'Thu',DSA:'Queue',SQL:'Views',FullStack:'React',CS:'OS',English:'Speaking',done:false},{day:'Fri',DSA:'Tree',SQL:'Triggers',FullStack:'Node',CS:'Algorithms',English:'Listening',done:false},{day:'Sat',DSA:'Graph',SQL:'Indexing',FullStack:'Express',CS:'Design',English:'Conversation',done:false},{day:'Sun',DSA:'Recursion',SQL:'Procedures',FullStack:'MongoDB',CS:'Testing',English:'Vocabulary',done:false}],
  2:[{day:'Mon',DSA:'Binary Search',SQL:'Functions',FullStack:'React Hooks',CS:'OOP',English:'Grammar',done:false},{day:'Tue',DSA:'Heap',SQL:'Transactions',FullStack:'Redux',CS:'DB',English:'Reading',done:false},{day:'Wed',DSA:'HashMap',SQL:'Indexing',FullStack:'Node APIs',CS:'Networking',English:'Writing',done:false},{day:'Thu',DSA:'Recursion',SQL:'Triggers',FullStack:'Express Routes',CS:'OS',English:'Speaking',done:false},{day:'Fri',DSA:'Sorting',SQL:'Views',FullStack:'Mongo Queries',CS:'Algorithms',English:'Listening',done:false},{day:'Sat',DSA:'Searching',SQL:'Joins',FullStack:'Deployment',CS:'Design',English:'Conversation',done:false},{day:'Sun',DSA:'DP Intro',SQL:'Stored Procedures',FullStack:'React Projects',CS:'Testing',English:'Vocabulary',done:false}],
  3:[{day:'Mon',DSA:'Dynamic Programming',SQL:'Advanced Queries',FullStack:'React Router',CS:'OOP',English:'Grammar',done:false},{day:'Tue',DSA:'Greedy',SQL:'Indexes',FullStack:'State Management',CS:'DB',English:'Reading',done:false},{day:'Wed',DSA:'Graphs',SQL:'Triggers',FullStack:'Backend Integration',CS:'Networking',English:'Writing',done:false},{day:'Thu',DSA:'Trees',SQL:'Views',FullStack:'Node Middleware',CS:'OS',English:'Speaking',done:false},{day:'Fri',DSA:'Heap',SQL:'Transactions',FullStack:'Mongo Aggregation',CS:'Algorithms',English:'Listening',done:false},{day:'Sat',DSA:'Backtracking',SQL:'Procedures',FullStack:'Express APIs',CS:'Design',English:'Conversation',done:false},{day:'Sun',DSA:'Bit Manipulation',SQL:'Functions',FullStack:'Full Project',CS:'Testing',English:'Vocabulary',done:false}],
  4:[{day:'Mon',DSA:'Advanced DP',SQL:'Complex Queries',FullStack:'React + Node',CS:'OOP',English:'Grammar',done:false},{day:'Tue',DSA:'Graphs Advanced',SQL:'Transactions',FullStack:'REST APIs',CS:'DB',English:'Reading',done:false},{day:'Wed',DSA:'Trie',SQL:'Indexes',FullStack:'MongoDB Schema',CS:'Networking',English:'Writing',done:false},{day:'Thu',DSA:'Segment Tree',SQL:'Triggers',FullStack:'Deployment',CS:'OS',English:'Speaking',done:false},{day:'Fri',DSA:'Fenwick Tree',SQL:'Views',FullStack:'Projects',CS:'Algorithms',English:'Listening',done:false},{day:'Sat',DSA:'Greedy Advanced',SQL:'Procedures',FullStack:'Express + React',CS:'Design',English:'Conversation',done:false},{day:'Sun',DSA:'Backtracking Advanced',SQL:'Functions',FullStack:'Full Project',CS:'Testing',English:'Vocabulary',done:false}],
  5:[{day:'Mon',DSA:'Graph Algorithms',SQL:'Advanced Joins',FullStack:'Node + React Full Stack',CS:'OOP',English:'Grammar',done:false},{day:'Tue',DSA:'Shortest Path',SQL:'Index Optimization',FullStack:'State Management',CS:'DB',English:'Reading',done:false},{day:'Wed',DSA:'Minimum Spanning Tree',SQL:'Transactions',FullStack:'Backend Integration',CS:'Networking',English:'Writing',done:false},{day:'Thu',DSA:'Flow Algorithms',SQL:'Triggers',FullStack:'Deployment',CS:'OS',English:'Speaking',done:false},{day:'Fri',DSA:'Advanced Trees',SQL:'Views',FullStack:'Projects',CS:'Algorithms',English:'Listening',done:false},{day:'Sat',DSA:'DP Hard',SQL:'Procedures',FullStack:'Express + React',CS:'Design',English:'Conversation',done:false},{day:'Sun',DSA:'Contest Practice',SQL:'Functions',FullStack:'Full Project',CS:'Testing',English:'Vocabulary',done:false}],
  6:[{day:'Mon',DSA:'Final DP',SQL:'Advanced Queries',FullStack:'React Full Project',CS:'OOP',English:'Grammar',done:false},{day:'Tue',DSA:'Graphs Contest',SQL:'Indexing',FullStack:'Node + Express',CS:'DB',English:'Reading',done:false},{day:'Wed',DSA:'Advanced Trees',SQL:'Joins',FullStack:'MongoDB Integration',CS:'Networking',English:'Writing',done:false},{day:'Thu',DSA:'Bit Manipulation',SQL:'Triggers',FullStack:'React + Node Deployment',CS:'OS',English:'Speaking',done:false},{day:'Fri',DSA:'Greedy Advanced',SQL:'Stored Procedures',FullStack:'Express Projects',CS:'Algorithms',English:'Listening',done:false},{day:'Sat',DSA:'Backtracking Contest',SQL:'Functions',FullStack:'Full Stack Project',CS:'Design',English:'Conversation',done:false},{day:'Sun',DSA:'Mock Tests',SQL:'Review',FullStack:'Full Project Final',CS:'Testing',English:'Vocabulary',done:false}]
};

// --- Load Week ---
function loadWeek(){
  let weekData = JSON.parse(localStorage.getItem('week'+currentWeek)) || JSON.parse(JSON.stringify(allWeeks[currentWeek]));
  localStorage.setItem('week'+currentWeek, JSON.stringify(weekData));

  tableBody.innerHTML = '';
  weekData.forEach((task,idx)=>{
    const tr = document.createElement('tr');
    if(task.done) tr.classList.add('completed');
    tr.innerHTML = `<td>${task.day}</td>
      <td>${task.DSA}</td><td>${task.SQL}</td><td>${task.FullStack}</td><td>${task.CS}</td><td>${task.English}</td>
      <td>
        <input type="checkbox" ${task.done?'checked':''} onchange="toggleDone(${idx})">
        <button onclick="editTask(${idx})"><i class="fas fa-edit"></i></button>
        <button onclick="deleteTask(${idx})"><i class="fas fa-trash"></i></button>
      </td>`;
    tableBody.appendChild(tr);
  });

  loadProgress();
  loadDaily();
  renderSummaryChart();
  document.getElementById('notes').value = localStorage.getItem('notes_week'+currentWeek) || '';
  checkBadge();
}

// --- Toggle Done ---
function toggleDone(idx){
  let weekData = JSON.parse(localStorage.getItem('week'+currentWeek));
  weekData[idx].done = !weekData[idx].done;
  localStorage.setItem('week'+currentWeek, JSON.stringify(weekData));
  loadWeek();
}

// --- Progress Bar ---
function loadProgress(){
  let weekData = JSON.parse(localStorage.getItem('week'+currentWeek));
  let total = weekData.length;
  let done = weekData.filter(t=>t.done).length;
  let percent = total ? Math.round((done/total)*100) : 0;
  progressBar.style.width = percent+'%';
  progressBar.innerText = percent+'%';
}

// --- Daily Tracker ---
function loadDaily(){
  let weekData = JSON.parse(localStorage.getItem('week'+currentWeek));
  dailyList.innerHTML = '';
  weekData.forEach(t=>{
    const li = document.createElement('li');
    li.textContent = `${t.day}: ${t.done?'✅':'❌'}`;
    dailyList.appendChild(li);
  });
}

// --- Notes ---
function saveNotes(){ 
  localStorage.setItem('notes_week'+currentWeek, notesArea.value);
  alert('Notes saved!');
}
function showNotes(){ 
  document.getElementById('showNotesArea').innerText = notesArea.value || 'No notes';
}
function downloadPDF(){
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  doc.text(notesArea.value || 'No notes', 10, 10);
  doc.save('Weekly_Notes.pdf');
}

// --- Badge ---
function checkBadge(){
  let weekData = JSON.parse(localStorage.getItem('week'+currentWeek));
  document.getElementById('badge').style.display = weekData.every(t=>t.done)?'block':'none';
}

// --- Custom Tasks ---
function addCustomTask(){
  const day=document.getElementById('customDay').value.trim();
  if(!day) return alert('Day required!');
  const task={day,DSA:document.getElementById('customDSA').value,SQL:document.getElementById('customSQL').value,FullStack:document.getElementById('customFull').value,CS:document.getElementById('customCS').value,English:document.getElementById('customEnglish').value,done:false};
  let weekData=JSON.parse(localStorage.getItem('week'+currentWeek));
  weekData.push(task);
  localStorage.setItem('week'+currentWeek,JSON.stringify(weekData));
  loadWeek();
}

// --- Edit / Delete ---
function editTask(idx){
  let weekData=JSON.parse(localStorage.getItem('week'+currentWeek));
  const task=weekData[idx];
  task.DSA=prompt('Edit DSA',task.DSA)||task.DSA;
  task.SQL=prompt('Edit SQL',task.SQL)||task.SQL;
  task.FullStack=prompt('Edit FullStack',task.FullStack)||task.FullStack;
  task.CS=prompt('Edit CS',task.CS)||task.CS;
  task.English=prompt('Edit English',task.English)||task.English;
  localStorage.setItem('week'+currentWeek,JSON.stringify(weekData));
  loadWeek();
}
function deleteTask(idx){
  if(!confirm('Delete this task?')) return;
  let weekData=JSON.parse(localStorage.getItem('week'+currentWeek));
  weekData.splice(idx,1);
  localStorage.setItem('week'+currentWeek,JSON.stringify(weekData));
  loadWeek();
}

// --- Summary Chart ---
function renderSummaryChart(){
  const weekData = JSON.parse(localStorage.getItem('week'+currentWeek));
  const done = weekData.filter(t=>t.done).length;
  const pending = weekData.length - done;
  if(summaryChart) summaryChart.destroy();
  summaryChart = new Chart(summaryChartEl,{
    type:'doughnut',
    data:{labels:['Done','Pending'],datasets:[{data:[done,pending],backgroundColor:['#2ecc71','#e74c3c'],borderWidth:1}]},
    options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:'bottom',labels:{font:{size:12}}}}}
  });
  summaryChartEl.style.width='250px';
  summaryChartEl.style.height='250px';
}

// --- Theme ---
document.getElementById('themeToggle').addEventListener('click',()=>{document.body.classList.toggle('dark');});

// --- Week Select ---
document.getElementById('weekSelect').addEventListener('change',()=>{
  currentWeek=parseInt(document.getElementById('weekSelect').value);
  loadWeek();
});

// --- Init ---
window.onload=()=>{loadWeek();};
