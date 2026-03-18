// voice.js - Voice Studio Page

class VoiceStudioPage {
    constructor() {
        this.isRecording = false;
        this.recordedSamples = [];
        this.currentPhrase = 0;
        this.recordingTimer = null;
        this.recordingSeconds = 0;
        this.audioContext = null;
        this.analyser = null;
        this.mediaStream = null;
        
        this.phrases = [
            "The quick brown fox jumps over the lazy dog.",
            "Hello, my name is [Name] and I'm using YoYa.",
            "I believe technology should adapt to everyone.",
            "The weather is beautiful today.",
            "This platform will help me communicate better."
        ];
    }
    
    async render() {
        const user = Session.user;
        const progress = (this.recordedSamples.length / CONFIG.VOICE.MIN_SAMPLES) * 100;
        
        return `
            <div class="content-header fade-in">
                <h1>Voice Studio</h1>
                <div class="header-actions">
                    <span class="status-badge ${this.recordedSamples.length >= CONFIG.VOICE.MIN_SAMPLES ? 'success' : 'warning'}">
                        <i class="fas fa-microphone"></i>
                        ${this.recordedSamples.length}/${CONFIG.VOICE.MIN_SAMPLES} samples
                    </span>
                </div>
            </div>

            <div class="voice-studio">
                <!-- Main Recording Card -->
                <div class="card voice-progress fade-in">
                    <h2>Voice Training</h2>
                    <p>Read the following phrase to train your voice clone</p>
                    
                    <div class="voice-meter">
                        <div class="voice-meter-fill" style="width: ${progress}%"></div>
                    </div>
                    
                    <div class="phrase-container">
                        <div class="phrase-text" id="currentPhrase">
                            ${this.phrases[this.currentPhrase]}
                        </div>
                        
                        <div class="recording-timer" id="recordingTimer">
                            00:00
                        </div>
                        
                        <div class="voice-visualizer" id="visualizer">
                            ${this.createVisualizerBars()}
                        </div>
                        
                        <div class="button-group">
                            <button class="btn ${this.isRecording ? 'btn-danger' : 'btn-primary'}" 
                                    id="recordBtn"
                                    onclick="window.voiceStudio.toggleRecording()">
                                <i class="fas fa-${this.isRecording ? 'stop' : 'microphone'}"></i>
                                ${this.isRecording ? 'Stop Recording' : 'Start Recording'}
                            </button>
                            
                            ${this.recordedSamples.length > 0 ? `
                                <button class="btn btn-secondary" id="playbackBtn">
                                    <i class="fas fa-play"></i>
                                    Play Last
                                </button>
                            ` : ''}
                        </div>
                    </div>
                    
                    <!-- Sample List -->
                    <div class="sample-list">
                        <h3>Recorded Samples</h3>
                        ${this.renderSampleList()}
                    </div>
                    
                    ${this.recordedSamples.length >= CONFIG.VOICE.MIN_SAMPLES ? `
                        <button class="btn btn-primary" id="trainBtn" style="width: 100%; margin-top: var(--spacing-lg)">
                            <i class="fas fa-robot"></i>
                            Train Voice Clone
                        </button>
                    ` : ''}
                </div>

                <!-- Voice Quality Card -->
                <div class="card fade-in" style="margin-top: var(--spacing-lg)">
                    <h3>Voice Quality Assessment</h3>
                    <div class="quality-metrics">
                        <div class="metric">
                            <span>Clarity</span>
                            <div class="metric-bar">
                                <div class="metric-fill" style="width: 85%"></div>
                            </div>
                            <span>85%</span>
                        </div>
                        <div class="metric">
                            <span>Naturalness</span>
                            <div class="metric-bar">
                                <div class="metric-fill" style="width: 78%"></div>
                            </div>
                            <span>78%</span>
                        </div>
                        <div class="metric">
                            <span>Emotion Range</span>
                            <div class="metric-bar">
                                <div class="metric-fill" style="width: 92%"></div>
                            </div>
                            <span>92%</span>
                        </div>
                    </div>
                </div>

                <!-- Tips Card -->
                <div class="card fade-in" style="margin-top: var(--spacing-lg)">
                    <h3>Tips for Best Results</h3>
                    <ul class="tips-list">
                        <li><i class="fas fa-check-circle"></i> Record in a quiet environment</li>
                        <li><i class="fas fa-check-circle"></i> Speak at your normal volume and pace</li>
                        <li><i class="fas fa-check-circle"></i> Use different emotional tones</li>
                        <li><i class="fas fa-check-circle"></i> Hold the microphone at consistent distance</li>
                        <li><i class="fas fa-check-circle"></i> Avoid background noise</li>
                    </ul>
                </div>
            </div>
        `;
    }
    
    createVisualizerBars() {
        let bars = '';
        for (let i = 0; i < 50; i++) {
            bars += `<div class="visualizer-bar" id="bar-${i}"></div>`;
        }
        return bars;
    }
    
    renderSampleList() {
        if (this.recordedSamples.length === 0) {
            return '<p class="text-secondary">No samples recorded yet</p>';
        }
        
        return this.recordedSamples.map((sample, index) => `
            <div class="sample-item">
                <i class="fas fa-check-circle"></i>
                <span class="sample-name">Sample ${index + 1}</span>
                <span class="sample-duration">${sample.duration}s</span>
                <button class="btn btn-icon" onclick="window.voiceStudio.playSample(${index})">
                    <i class="fas fa-play"></i>
                </button>
                <button class="btn btn-icon" onclick="window.voiceStudio.deleteSample(${index})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `).join('');
    }
    
    async afterRender() {
        window.voiceStudio = this;
        this.initAudioContext();
        this.setupEventListeners();
    }
    
    async initAudioContext() {
        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            this.analyser = this.audioContext.createAnalyser();
            this.analyser.fftSize = 256;
        } catch (error) {
            console.error('Audio context initialization failed:', error);
        }
    }
    
    setupEventListeners() {
        const recordBtn = document.getElementById('recordBtn');
        const playbackBtn = document.getElementById('playbackBtn');
        const trainBtn = document.getElementById('trainBtn');
        
        if (recordBtn) {
            recordBtn.onclick = () => this.toggleRecording();
        }
        
        if (playbackBtn) {
            playbackBtn.onclick = () => this.playLastSample();
        }
        
        if (trainBtn) {
            trainBtn.onclick = () => this.trainVoiceClone();
        }
    }
    
    async toggleRecording() {
        if (this.isRecording) {
            await this.stopRecording();
        } else {
            await this.startRecording();
        }
    }
    
    async startRecording() {
        try {
            this.mediaStream = await navigator.mediaDevices.getUserMedia({ audio: true });
            
            const source = this.audioContext.createMediaStreamSource(this.mediaStream);
            source.connect(this.analyser);
            
            this.isRecording = true;
            this.recordingSeconds = 0;
            
            // Start timer
            this.recordingTimer = setInterval(() => {
                this.recordingSeconds++;
                this.updateRecordingTimer();
                this.updateVisualizer();
                
                if (this.recordingSeconds >= CONFIG.VOICE.MAX_SAMPLE_DURATION) {
                    this.stopRecording();
                }
            }, 1000);
            
            // Update UI
            const recordBtn = document.getElementById('recordBtn');
            if (recordBtn) {
                recordBtn.innerHTML = '<i class="fas fa-stop"></i> Stop Recording';
                recordBtn.classList.remove('btn-primary');
                recordBtn.classList.add('btn-danger');
            }
            
            Toast.show('Recording started', 'info');
            
        } catch (error) {
            console.error('Recording failed:', error);
            Toast.show('Failed to access microphone', 'error');
        }
    }
    
    async stopRecording() {
        if (this.mediaStream) {
            this.mediaStream.getTracks().forEach(track => track.stop());
        }
        
        clearInterval(this.recordingTimer);
        
        this.isRecording = false;
        
        // Add sample
        this.recordedSamples.push({
            duration: this.recordingSeconds,
            timestamp: new Date().toISOString()
        });
        
        // Update UI
        const recordBtn = document.getElementById('recordBtn');
        if (recordBtn) {
            recordBtn.innerHTML = '<i class="fas fa-microphone"></i> Start Recording';
            recordBtn.classList.remove('btn-danger');
            recordBtn.classList.add('btn-primary');
        }
        
        // Move to next phrase
        this.currentPhrase = (this.currentPhrase + 1) % this.phrases.length;
        document.getElementById('currentPhrase').textContent = this.phrases[this.currentPhrase];
        
        // Update sample list
        document.querySelector('.sample-list').innerHTML = this.renderSampleList();
        
        Toast.show('Sample recorded successfully', 'success');
    }
    
    updateRecordingTimer() {
        const minutes = Math.floor(this.recordingSeconds / 60);
        const seconds = this.recordingSeconds % 60;
        const timerStr = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        
        const timerEl = document.getElementById('recordingTimer');
        if (timerEl) {
            timerEl.textContent = timerStr;
        }
    }
    
    updateVisualizer() {
        if (!this.analyser) return;
        
        const dataArray = new Uint8Array(this.analyser.frequencyBinCount);
        this.analyser.getByteFrequencyData(dataArray);
        
        for (let i = 0; i < 50; i++) {
            const bar = document.getElementById(`bar-${i}`);
            if (bar) {
                const value = dataArray[i] || 0;
                const height = Math.max(20, (value / 255) * 100);
                bar.style.height = `${height}px`;
            }
        }
    }
    
    playSample(index) {
        // Play sample logic
        Toast.show('Playing sample...', 'info');
    }
    
    deleteSample(index) {
        this.recordedSamples.splice(index, 1);
        document.querySelector('.sample-list').innerHTML = this.renderSampleList();
        Toast.show('Sample deleted', 'success');
    }
    
    playLastSample() {
        if (this.recordedSamples.length > 0) {
            this.playSample(this.recordedSamples.length - 1);
        }
    }
    
    async trainVoiceClone() {
        Toast.show('Starting voice training...', 'info');
        
        // Simulate training progress
        let progress = 0;
        const interval = setInterval(() => {
            progress += 10;
            Toast.show(`Training progress: ${progress}%`, 'info');
            
            if (progress >= 100) {
                clearInterval(interval);
                Toast.show('Voice clone created successfully!', 'success');
            }
        }, 1000);
    }
}