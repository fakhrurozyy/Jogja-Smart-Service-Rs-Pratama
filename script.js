function showScreen(id) {
  document.querySelectorAll('.screen').forEach(screen => {
    screen.classList.remove('active');
  });
  document.getElementById(id).classList.add('active');
}

function toggleRmInfo() {
  document.getElementById('rmInfo').classList.toggle('hidden');
}

function savePatient(event) {
  event.preventDefault();

  const saveBtn = document.getElementById('saveBtn');
  saveBtn.innerHTML = '⏳ Menyimpan...';
  saveBtn.disabled = true;

  setTimeout(() => {
    saveBtn.innerHTML = 'Data tersimpan';
    setTimeout(() => {
      showScreen('booking');
      saveBtn.innerHTML = 'Simpan Data Pasien';
      saveBtn.disabled = false;
    }, 700);
  }, 1000);
}

function updateQueue() {
  document.getElementById('currentQueue').innerText = 'A-018';
  document.getElementById('estimate').innerText = '±20m';
}

function saveHistory() {
  const text = document.getElementById('historySaved');
  text.classList.remove('hidden');
  setTimeout(() => {
    showScreen('history');
  }, 800);
}
