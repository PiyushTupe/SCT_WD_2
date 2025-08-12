        const display = document.getElementById('display');
        const startPauseBtn = document.getElementById('start-pause-btn');
        const resetBtn = document.getElementById('reset-btn');
        const lapBtn = document.getElementById('lap-btn');
        const lapsList = document.getElementById('laps-list');

        let startTime;
        let elapsedTime = 0;
        let timerInterval;
        let isRunning = false;
        let lapCount = 0;
        let lastLapTime = 0;

        function formatTime(ms) {
            const totalSeconds = Math.floor(ms / 1000);
            const hours = Math.floor(totalSeconds / 3600);
            const minutes = Math.floor((totalSeconds % 3600) / 60);
            const seconds = totalSeconds % 60;
            const milliseconds = Math.floor((ms % 1000));

            return (
                String(hours).padStart(2, '0') + ':' +
                String(minutes).padStart(2, '0') + ':' +
                String(seconds).padStart(2, '0') + '.' +
                String(milliseconds).padStart(3, '0')
            );
        }

        function updateDisplay() {
            const now = Date.now();
            elapsedTime = now - startTime;
            display.textContent = formatTime(elapsedTime);
        }

        function start() {
            if (isRunning) return;

            isRunning = true;
            startTime = Date.now() - elapsedTime;
            timerInterval = setInterval(updateDisplay, 10);
            
            startPauseBtn.textContent = 'Pause';
            startPauseBtn.classList.remove('start-btn');
            startPauseBtn.classList.add('pause-btn');
            resetBtn.disabled = false;
            lapBtn.disabled = false;
        }

        function pause() {
            if (!isRunning) return;

            isRunning = false;
            clearInterval(timerInterval);
            
            startPauseBtn.textContent = 'Start';
            startPauseBtn.classList.remove('pause-btn');
            startPauseBtn.classList.add('start-btn');
        }

        function reset() {
            pause();
            
            elapsedTime = 0;
            lapCount = 0;
            lastLapTime = 0;
            display.textContent = formatTime(elapsedTime);
            lapsList.innerHTML = ''; 

            startPauseBtn.disabled = false;
            resetBtn.disabled = true;
            lapBtn.disabled = true;
            startPauseBtn.textContent = 'Start';
            startPauseBtn.classList.remove('pause-btn');
            startPauseBtn.classList.add('start-btn');
        }

        function recordLap() {
            if (!isRunning) return;

            lapCount++;
            const currentLapTime = elapsedTime - lastLapTime;
            lastLapTime = elapsedTime;

            const lapItem = document.createElement('li');
            lapItem.classList.add('lap-item');
            lapItem.innerHTML = `
                <span>Lap ${lapCount}</span>
                <span>${formatTime(currentLapTime)}</span>
            `;
            lapsList.prepend(lapItem);
        }
        
        startPauseBtn.addEventListener('click', () => {
            if (isRunning) {
                pause();
            } else {
                start();
            }
        });
        resetBtn.addEventListener('click', reset);
        lapBtn.addEventListener('click', recordLap);