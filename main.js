"use strict";
let jsonFile = {};
const loadData = async (data) => {
    console.log(data);
    const ul = document.getElementById('stats');
    if (!ul)
        return;
    ul.innerHTML = '';
    Object.entries(data).forEach(([exerciseName, stats]) => {
        const li = document.createElement('li');
        li.innerHTML = `
    <div class="exercise-card">
        <strong>${exerciseName}</strong>
        <div class="stats-detail">Started at ${stats.startWeight}kg with ${stats.startReps} Reps</div>
        <div class="stats-detail">Currently at ${stats.currentWeight}kg with ${stats.currentReps} Reps</div>
      </div>
  `;
        ul.appendChild(li);
    });
};
async function downloadJson() {
    const a = document.createElement('a');
    const jsonString = JSON.stringify(jsonFile, null, 2);
    console.log(jsonFile);
    const blob = new Blob([jsonString], { type: 'application/json' });
    a.href = URL.createObjectURL(blob);
    a.download = 'stats.json';
    document.body.appendChild(a);
    a.click();
}
function addExercise() {
    const fields = ['startWeight', 'startReps', 'currentReps', 'currentWeight', 'exerciseName'];
    const values = {};
    fields.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            values[id] = id === 'exerciseName' ? element.value : Number(element.value);
        }
    });
    const name = values['exerciseName'];
    if (!name)
        return alert('Exercise Missing');
    if (values['startWeight'] === 0 && jsonFile[name]) {
        jsonFile[name] = {
            startReps: jsonFile[name].startReps,
            startWeight: jsonFile[name].startWeight,
            currentReps: values['currentReps'],
            currentWeight: values['currentWeight']
        };
    }
    else {
        jsonFile[name] = {
            startWeight: values['startWeight'],
            startReps: values['startReps'],
            currentReps: values['currentReps'],
            currentWeight: values['currentWeight']
        };
    }
    loadData(jsonFile);
}
const jsonInput = document.getElementById('jsonInput');
jsonInput.addEventListener('change', async (event) => {
    const target = event.target;
    if (!target.files || target.files.length === 0) {
        return;
    }
    const file = target.files[0];
    const text = await file.text();
    const json = JSON.parse(text);
    jsonFile = json;
    console.log('File upload sucsessful:', jsonFile);
    loadData(jsonFile);
});
