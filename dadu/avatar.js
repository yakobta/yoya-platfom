// avatar.js - Avatar Studio Page

class AvatarStudioPage {
    constructor() {
        this.avatarState = {
            modelId: null,
            status: 'pending', // pending, processing, completed, failed
            progress: 0,
            photos: [],
            selectedStyle: 'realistic',
            expressions: [],
            gestures: [],
            voiceSync: true,
            quality: 'hd',
            previewUrl: null
        };

        this.avatarStyles = [
            { id: 'realistic', name: 'Realistic', icon: 'user', description: 'Photorealistic avatar' },
            { id: 'cartoon', name: 'Cartoon', icon: 'smile', description: 'Stylized cartoon look' },
            { id: 'artistic', name: 'Artistic', icon: 'paint-brush', description: 'Artistic rendering' },
            { id: '3d', name: '3D Anime', icon: 'cube', description: '3D anime style' }
        ];

        this.expressionLibrary = [
            { id: 'neutral', name: 'Neutral', icon: 'meh' },
            { id: 'happy', name: 'Happy', icon: 'smile' },
            { id: 'sad', name: 'Sad', icon: 'frown' },
            { id: 'angry', name: 'Angry', icon: 'angry' },
            { id: 'surprised', name: 'Surprised', icon: 'surprise' },
            { id: 'thoughtful', name: 'Thoughtful', icon: 'thinking' }
        ];

        this.gestureLibrary = [
            { id: 'nod', name: 'Nod', icon: 'arrow-down' },
            { id: 'shake', name: 'Head Shake', icon: 'arrows-left-right' },
            { id: 'wave', name: 'Wave', icon: 'hand-peace' },
            { id: 'point', name: 'Point', icon: 'hand-pointer' },
            { id: 'thumbs', name: 'Thumbs Up', icon: 'thumbs-up' },
            { id: 'clap', name: 'Clap', icon: 'hands' }
        ];

        this.uploadQueue = [];
        this.isProcessing = false;
    }

    async render() {
        return `
            <div class="content-header fade-in">
                <h1>Avatar Studio</h1>
                <div class="header-actions">
                    <span class="status-badge ${this.getStatusClass()}" id="avatarStatus">
                        <i class="fas ${this.getStatusIcon()}"></i>
                        ${this.avatarState.status}
                    </span>
                    <button class="btn btn-primary" onclick="window.avatarStudio.startCreation()" 
                            ${this.avatarState.photos.length < 3 ? 'disabled' : ''}>
                        <i class="fas fa-robot"></i>
                        Create Avatar
                    </button>
                </div>
            </div>

            <div class="avatar-studio">
                <!-- Main Preview Area -->
                <div class="avatar-main-preview fade-in">
                    <div class="avatar-preview-container">
                        <div class="avatar-preview" id="avatarPreview">
                            ${this.renderPreview()}
                        </div>
                        
                        <!-- Preview Controls -->
                        <div class="preview-controls">
                            <button class="btn btn-icon" onclick="window.avatarStudio.rotateAvatar('left')">
                                <i class="fas fa-rotate-left"></i>
                            </button>
                            <button class="btn btn-icon" onclick="window.avatarStudio.rotateAvatar('right')">
                                <i class="fas fa-rotate-right"></i>
                            </button>
                            <button class="btn btn-icon" onclick="window.avatarStudio.zoomAvatar('in')">
                                <i class="fas fa-search-plus"></i>
                            </button>
                            <button class="btn btn-icon" onclick="window.avatarStudio.zoomAvatar('out')">
                                <i class="fas fa-search-minus"></i>
                            </button>
                            <button class="btn btn-icon" onclick="window.avatarStudio.resetView()">
                                <i class="fas fa-undo"></i>
                            </button>
                        </div>

                        <!-- Progress Overlay -->
                        ${this.avatarState.status === 'processing' ? `
                            <div class="avatar-progress-overlay">
                                <div class="progress-circle" style="background: conic-gradient(var(--primary) ${this.avatarState.progress}%, var(--gray-lighter) 0)">
                                    <span>${this.avatarState.progress}%</span>
                                </div>
                                <p>Generating your avatar...</p>
                                <div class="progress-steps">
                                    <div class="progress-step ${this.avatarState.progress > 30 ? 'completed' : ''}">
                                        <i class="fas ${this.avatarState.progress > 30 ? 'fa-check' : 'fa-spinner fa-spin'}"></i>
                                        Processing photos
                                    </div>
                                    <div class="progress-step ${this.avatarState.progress > 60 ? 'completed' : ''}">
                                        <i class="fas ${this.avatarState.progress > 60 ? 'fa-check' : 'fa-spinner fa-spin'}"></i>
                                        Building 3D model
                                    </div>
                                    <div class="progress-step ${this.avatarState.progress > 90 ? 'completed' : ''}">
                                        <i class="fas ${this.avatarState.progress > 90 ? 'fa-check' : 'fa-spinner fa-spin'}"></i>
                                        Adding expressions
                                    </div>
                                </div>
                            </div>
                        ` : ''}
                    </div>
                </div>

                <!-- Avatar Creation Steps -->
                <div class="avatar-steps fade-in">
                    <!-- Step 1: Upload Photos -->
                    <div class="avatar-step-card ${this.avatarState.photos.length >= 3 ? 'completed' : ''}">
                        <div class="step-header">
                            <div class="step-number">1</div>
                            <h3>Upload Photos</h3>
                            <span class="step-status">
                                ${this.avatarState.photos.length}/3 photos
                            </span>
                        </div>
                        
                        <div class="photo-upload-grid" id="photoGrid">
                            ${this.renderPhotoGrid()}
                        </div>
                        
                        <div class="upload-tips">
                            <p><i class="fas fa-lightbulb"></i> Tips for best results:</p>
                            <ul>
                                <li>Use well-lit, front-facing photos</li>
                                <li>Include different angles (front, side, 3/4 view)</li>
                                <li>Show different expressions</li>
                                <li>Avoid glasses or heavy shadows</li>
                            </ul>
                        </div>
                    </div>

                    <!-- Step 2: Choose Style -->
                    <div class="avatar-step-card">
                        <div class="step-header">
                            <div class="step-number">2</div>
                            <h3>Choose Avatar Style</h3>
                        </div>
                        
                        <div class="avatar-style-grid">
                            ${this.renderAvatarStyles()}
                        </div>
                    </div>

                    <!-- Step 3: Customize Features -->
                    <div class="avatar-step-card">
                        <div class="step-header">
                            <div class="step-number">3</div>
                            <h3>Customize Features</h3>
                        </div>
                        
                        <div class="feature-customization">
                            <div class="feature-group">
                                <label>Face Shape</label>
                                <input type="range" min="0" max="100" value="50" 
                                       onchange="window.avatarStudio.updateFeature('faceShape', this.value)">
                            </div>
                            
                            <div class="feature-group">
                                <label>Skin Tone</label>
                                <div class="color-picker">
                                    ${this.renderSkinTones()}
                                </div>
                            </div>
                            
                            <div class="feature-group">
                                <label>Hair Style</label>
                                <select class="form-control" onchange="window.avatarStudio.updateFeature('hairStyle', this.value)">
                                    <option value="short">Short</option>
                                    <option value="medium">Medium</option>
                                    <option value="long">Long</option>
                                    <option value="curly">Curly</option>
                                    <option value="straight">Straight</option>
                                    <option value="bald">Bald</option>
                                </select>
                            </div>
                            
                            <div class="feature-group">
                                <label>Hair Color</label>
                                <div class="color-picker">
                                    ${this.renderHairColors()}
                                </div>
                            </div>
                            
                            <div class="feature-group">
                                <label>Eye Color</label>
                                <div class="color-picker">
                                    ${this.renderEyeColors()}
                                </div>
                            </div>
                            
                            <div class="feature-group">
                                <label>Accessories</label>
                                <div class="accessory-grid">
                                    <label class="accessory-option">
                                        <input type="checkbox" value="glasses" onchange="window.avatarStudio.toggleAccessory('glasses')">
                                        <i class="fas fa-glasses"></i>
                                        <span>Glasses</span>
                                    </label>
                                    <label class="accessory-option">
                                        <input type="checkbox" value="hat" onchange="window.avatarStudio.toggleAccessory('hat')">
                                        <i class="fas fa-hat-cowboy"></i>
                                        <span>Hat</span>
                                    </label>
                                    <label class="accessory-option">
                                        <input type="checkbox" value="earrings" onchange="window.avatarStudio.toggleAccessory('earrings')">
                                        <i class="fas fa-earrings"></i>
                                        <span>Earrings</span>
                                    </label>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Step 4: Expressions & Gestures -->
                    <div class="avatar-step-card">
                        <div class="step-header">
                            <div class="step-number">4</div>
                            <h3>Expressions & Gestures</h3>
                        </div>
                        
                        <div class="expression-section">
                            <h4>Facial Expressions</h4>
                            <div class="expression-grid">
                                ${this.renderExpressions()}
                            </div>
                        </div>
                        
                        <div class="gesture-section">
                            <h4>Gestures</h4>
                            <div class="gesture-grid">
                                ${this.renderGestures()}
                            </div>
                        </div>
                        
                        <div class="sync-option">
                            <label class="accessibility-toggle">
                                <span>
                                    <i class="fas fa-sync"></i>
                                    Sync with voice
                                </span>
                                <label class="switch">
                                    <input type="checkbox" id="voiceSync" 
                                           ${this.avatarState.voiceSync ? 'checked' : ''}
                                           onchange="window.avatarStudio.toggleVoiceSync()">
                                    <span class="slider"></span>
                                </label>
                            </label>
                            <p class="help-text">Automatically match expressions to voice emotion</p>
                        </div>
                    </div>

                    <!-- Step 5: Quality Settings -->
                    <div class="avatar-step-card">
                        <div class="step-header">
                            <div class="step-number">5</div>
                            <h3>Quality Settings</h3>
                        </div>
                        
                        <div class="quality-options">
                            <label class="quality-option ${this.avatarState.quality === 'sd' ? 'selected' : ''}">
                                <input type="radio" name="quality" value="sd" 
                                       ${this.avatarState.quality === 'sd' ? 'checked' : ''}
                                       onchange="window.avatarStudio.setQuality('sd')">
                                <div class="quality-info">
                                    <h4>Standard Definition</h4>
                                    <p>720p resolution, faster generation</p>
                                    <span class="quality-badge">Free</span>
                                </div>
                            </label>
                            
                            <label class="quality-option ${this.avatarState.quality === 'hd' ? 'selected' : ''}">
                                <input type="radio" name="quality" value="hd" 
                                       ${this.avatarState.quality === 'hd' ? 'checked' : ''}
                                       onchange="window.avatarStudio.setQuality('hd')">
                                <div class="quality-info">
                                    <h4>High Definition</h4>
                                    <p>1080p resolution, more detailed</p>
                                    <span class="quality-badge">Pro</span>
                                </div>
                            </label>
                            
                            <label class="quality-option ${this.avatarState.quality === '4k' ? 'selected' : ''}">
                                <input type="radio" name="quality" value="4k" 
                                       ${this.avatarState.quality === '4k' ? 'checked' : ''}
                                       onchange="window.avatarStudio.setQuality('4k')">
                                <div class="quality-info">
                                    <h4>4K Ultra HD</h4>
                                    <p>4K resolution, maximum detail</p>
                                    <span class="quality-badge">Creator</span>
                                </div>
                            </label>
                        </div>
                    </div>
                </div>

                <!-- Action Buttons -->
                <div class="avatar-actions fade-in">
                    <button class="btn btn-secondary" onclick="window.avatarStudio.saveDraft()">
                        <i class="fas fa-save"></i>
                        Save Draft
                    </button>
                    <button class="btn btn-primary" onclick="window.avatarStudio.generateAvatar()" 
                            ${this.avatarState.photos.length < 3 ? 'disabled' : ''}>
                        <i class="fas fa-magic"></i>
                        Generate Avatar
                    </button>
                    <button class="btn btn-primary" onclick="window.avatarStudio.testAvatar()" 
                            ${!this.avatarState.modelId ? 'disabled' : ''}>
                        <i class="fas fa-play"></i>
                        Test Avatar
                    </button>
                </div>
            </div>

            <!-- Test Avatar Modal -->
            <div class="modal" id="testAvatarModal">
                <div class="modal-content">
                    <div class="modal-header">
                        <h2>Test Your Avatar</h2>
                        <button class="modal-close" onclick="document.getElementById('testAvatarModal').classList.remove('active')">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                    <div class="modal-body">
                        <div class="test-avatar-container">
                            <div class="test-avatar-preview">
                                <canvas id="testAvatarCanvas" width="400" height="400"></canvas>
                            </div>
                            
                            <div class="test-controls">
                                <h3>Try different expressions:</h3>
                                <div class="expression-buttons">
                                    ${this.expressionLibrary.map(exp => `
                                        <button class="btn btn-secondary" onclick="window.avatarStudio.testExpression('${exp.id}')">
                                            <i class="fas fa-${exp.icon}"></i>
                                            ${exp.name}
                                        </button>
                                    `).join('')}
                                </div>
                                
                                <h3>Test voice synchronization:</h3>
                                <div class="voice-test">
                                    <input type="text" class="form-control" placeholder="Type something to say..." id="testText">
                                    <button class="btn btn-primary" onclick="window.avatarStudio.testVoiceSync()">
                                        <i class="fas fa-play"></i>
                                        Speak
                                    </button>
                                </div>
                                
                                <h3>Test gestures:</h3>
                                <div class="gesture-buttons">
                                    ${this.gestureLibrary.map(gest => `
                                        <button class="btn btn-secondary" onclick="window.avatarStudio.testGesture('${gest.id}')">
                                            <i class="fas fa-${gest.icon}"></i>
                                            ${gest.name}
                                        </button>
                                    `).join('')}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button class="btn btn-primary" onclick="window.avatarStudio.saveTestResult()">
                            <i class="fas fa-check"></i>
                            Looks Good!
                        </button>
                    </div>
                </div>
            </div>

            <!-- Photo Upload Modal -->
            <div class="modal" id="photoUploadModal">
                <div class="modal-content">
                    <div class="modal-header">
                        <h2>Upload Photo</h2>
                        <button class="modal-close" onclick="document.getElementById('photoUploadModal').classList.remove('active')">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                    <div class="modal-body">
                        <div class="upload-area" id="dropArea">
                            <i class="fas fa-cloud-upload-alt"></i>
                            <h3>Drag & Drop Photo Here</h3>
                            <p>or</p>
                            <input type="file" id="photoInput" accept="image/*" multiple 
                                   onchange="window.avatarStudio.handleFileSelect(this.files)">
                            <button class="btn btn-primary" onclick="document.getElementById('photoInput').click()">
                                Browse Files
                            </button>
                            <p class="help-text">Supported formats: JPG, PNG, HEIC (Max 10MB each)</p>
                        </div>
                        
                        <div class="camera-option">
                            <p>Or take a photo:</p>
                            <button class="btn btn-secondary" onclick="window.avatarStudio.openCamera()">
                                <i class="fas fa-camera"></i>
                                Open Camera
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    renderPreview() {
        if (this.avatarState.previewUrl) {
            return `<img src="${this.avatarState.previewUrl}" alt="Avatar preview">`;
        } else if (this.avatarState.photos.length > 0) {
            return `
                <div class="preview-placeholder">
                    <i class="fas fa-user-circle"></i>
                    <p>Avatar will appear here</p>
                </div>
            `;
        } else {
            return `
                <div class="preview-placeholder">
                    <i class="fas fa-camera"></i>
                    <p>Upload photos to begin</p>
                </div>
            `;
        }
    }

    renderPhotoGrid() {
        const grid = [];
        
        for (let i = 0; i < 3; i++) {
            if (this.avatarState.photos[i]) {
                const photo = this.avatarState.photos[i];
                grid.push(`
                    <div class="photo-cell filled">
                        <img src="${photo.url}" alt="Upload ${i+1}">
                        <div class="photo-overlay">
                            <button class="btn btn-icon" onclick="window.avatarStudio.removePhoto(${i})">
                                <i class="fas fa-trash"></i>
                            </button>
                            <span class="photo-angle">${photo.angle || 'Front'}</span>
                        </div>
                    </div>
                `);
            } else {
                grid.push(`
                    <div class="photo-cell empty" onclick="window.avatarStudio.openUploader(${i})">
                        <i class="fas fa-plus"></i>
                        <span>Add Photo ${i+1}</span>
                        <small>${this.getPhotoAngle(i)}</small>
                    </div>
                `);
            }
        }
        
        return grid.join('');
    }

    renderAvatarStyles() {
        return this.avatarStyles.map(style => `
            <div class="style-card ${this.avatarState.selectedStyle === style.id ? 'selected' : ''}" 
                 onclick="window.avatarStudio.selectStyle('${style.id}')">
                <div class="style-icon">
                    <i class="fas fa-${style.icon}"></i>
                </div>
                <h4>${style.name}</h4>
                <p>${style.description}</p>
            </div>
        `).join('');
    }

    renderExpressions() {
        return this.expressionLibrary.map(exp => `
            <div class="expression-card ${this.avatarState.expressions.includes(exp.id) ? 'selected' : ''}"
                 onclick="window.avatarStudio.toggleExpression('${exp.id}')">
                <i class="fas fa-${exp.icon}"></i>
                <span>${exp.name}</span>
            </div>
        `).join('');
    }

    renderGestures() {
        return this.gestureLibrary.map(gest => `
            <div class="gesture-card ${this.avatarState.gestures.includes(gest.id) ? 'selected' : ''}"
                 onclick="window.avatarStudio.toggleGesture('${gest.id}')">
                <i class="fas fa-${gest.icon}"></i>
                <span>${gest.name}</span>
            </div>
        `).join('');
    }

    renderSkinTones() {
        const tones = ['#F5D0B5', '#E0B695', '#C99C7A', '#A57258', '#7D4E3A', '#5A3A2A'];
        return tones.map(tone => `
            <button class="color-option" style="background-color: ${tone}" 
                    onclick="window.avatarStudio.updateFeature('skinTone', '${tone}')">
            </button>
        `).join('');
    }

    renderHairColors() {
        const colors = ['#000000', '#4A3728', '#8B5A2B', '#D4A76A', '#FFD700', '#C0C0C0', '#FF6B6B'];
        return colors.map(color => `
            <button class="color-option" style="background-color: ${color}" 
                    onclick="window.avatarStudio.updateFeature('hairColor', '${color}')">
            </button>
        `).join('');
    }

    renderEyeColors() {
        const colors = ['#4A2E1A', '#2E5A4A', '#5A6B8C', '#3D6B3D', '#8B4513', '#4682B4'];
        return colors.map(color => `
            <button class="color-option" style="background-color: ${color}" 
                    onclick="window.avatarStudio.updateFeature('eyeColor', '${color}')">
            </button>
        `).join('');
    }

    getStatusClass() {
        const statusClasses = {
            'pending': 'warning',
            'processing': 'info',
            'completed': 'success',
            'failed': 'danger'
        };
        return statusClasses[this.avatarState.status] || 'warning';
    }

    getStatusIcon() {
        const statusIcons = {
            'pending': 'fa-clock',
            'processing': 'fa-spinner fa-spin',
            'completed': 'fa-check-circle',
            'failed': 'fa-exclamation-circle'
        };
        return statusIcons[this.avatarState.status] || 'fa-clock';
    }

    getPhotoAngle(index) {
        const angles = ['Front view', 'Side view', '3/4 view'];
        return angles[index] || '';
    }

    async afterRender() {
        window.avatarStudio = this;
        this.initDragAndDrop();
        this.loadSavedState();
    }

    initDragAndDrop() {
        const dropArea = document.getElementById('dropArea');
        if (!dropArea) return;

        ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
            dropArea.addEventListener(eventName, (e) => {
                e.preventDefault();
                e.stopPropagation();
            });
        });

        dropArea.addEventListener('dragenter', () => {
            dropArea.classList.add('highlight');
        });

        dropArea.addEventListener('dragleave', () => {
            dropArea.classList.remove('highlight');
        });

        dropArea.addEventListener('drop', (e) => {
            dropArea.classList.remove('highlight');
            const files = e.dataTransfer.files;
            this.handleFileSelect(files);
        });
    }

    openUploader(index) {
        this.uploadQueueIndex = index;
        document.getElementById('photoUploadModal').classList.add('active');
    }

    handleFileSelect(files) {
        const validFiles = Array.from(files).filter(file => {
            return file.type.startsWith('image/') && file.size <= 10 * 1024 * 1024;
        });

        if (validFiles.length === 0) {
            Toast.show('Please select valid image files (max 10MB each)', 'error');
            return;
        }

        validFiles.forEach((file, index) => {
            this.processImage(file, index);
        });

        document.getElementById('photoUploadModal').classList.remove('active');
    }

    processImage(file, index) {
        const reader = new FileReader();
        
        reader.onload = (e) => {
            const photoData = {
                url: e.target.result,
                file: file,
                name: file.name,
                size: file.size,
                angle: this.getPhotoAngle(this.avatarState.photos.length),
                timestamp: Date.now()
            };

            this.avatarState.photos.push(photoData);
            this.updatePhotoGrid();

            // Auto-detect angle (simulated)
            setTimeout(() => {
                this.analyzePhotoAngle(this.avatarState.photos.length - 1);
            }, 500);

            Toast.show(`Photo ${this.avatarState.photos.length} uploaded successfully`, 'success');
        };

        reader.readAsDataURL(file);
    }

    analyzePhotoAngle(photoIndex) {
        // Simulate AI angle detection
        const angles = ['Front view', 'Side view', '3/4 view'];
        const detectedAngle = angles[photoIndex % 3];
        
        this.avatarState.photos[photoIndex].angle = detectedAngle;
        this.updatePhotoGrid();
        
        Toast.show(`Detected: ${detectedAngle}`, 'info');
    }

    removePhoto(index) {
        this.avatarState.photos.splice(index, 1);
        this.updatePhotoGrid();
        Toast.show('Photo removed', 'success');
    }

    updatePhotoGrid() {
        const grid = document.getElementById('photoGrid');
        if (grid) {
            grid.innerHTML = this.renderPhotoGrid();
        }
        
        // Update status
        document.getElementById('avatarStatus').innerHTML = `
            <i class="fas ${this.getStatusIcon()}"></i>
            ${this.avatarState.status}
        `;
    }

    selectStyle(styleId) {
        this.avatarState.selectedStyle = styleId;
        
        // Update UI
        document.querySelectorAll('.style-card').forEach(card => {
            card.classList.remove('selected');
        });
        event.currentTarget.classList.add('selected');
        
        Toast.show(`Style set to ${styleId}`, 'success');
    }

    toggleExpression(expressionId) {
        const index = this.avatarState.expressions.indexOf(expressionId);
        if (index === -1) {
            this.avatarState.expressions.push(expressionId);
        } else {
            this.avatarState.expressions.splice(index, 1);
        }
        
        // Update UI
        const cards = document.querySelectorAll('.expression-card');
        cards.forEach(card => {
            if (card.innerHTML.includes(expressionId)) {
                card.classList.toggle('selected');
            }
        });
    }

    toggleGesture(gestureId) {
        const index = this.avatarState.gestures.indexOf(gestureId);
        if (index === -1) {
            this.avatarState.gestures.push(gestureId);
        } else {
            this.avatarState.gestures.splice(index, 1);
        }
        
        // Update UI
        const cards = document.querySelectorAll('.gesture-card');
        cards.forEach(card => {
            if (card.innerHTML.includes(gestureId)) {
                card.classList.toggle('selected');
            }
        });
    }

    toggleVoiceSync() {
        this.avatarState.voiceSync = document.getElementById('voiceSync').checked;
        Toast.show(`Voice sync ${this.avatarState.voiceSync ? 'enabled' : 'disabled'}`, 'info');
    }

    setQuality(quality) {
        this.avatarState.quality = quality;
        
        // Update UI
        document.querySelectorAll('.quality-option').forEach(opt => {
            opt.classList.remove('selected');
        });
        event.currentTarget.classList.add('selected');
        
        Toast.show(`Quality set to ${quality.toUpperCase()}`, 'success');
    }

    updateFeature(feature, value) {
        if (!this.avatarState.features) {
            this.avatarState.features = {};
        }
        this.avatarState.features[feature] = value;
        
        // Update preview (simulated)
        this.updatePreview();
    }

    updatePreview() {
        // Simulate preview update
        const previewContainer = document.getElementById('avatarPreview');
        if (previewContainer) {
            previewContainer.style.opacity = '0.7';
            setTimeout(() => {
                previewContainer.style.opacity = '1';
            }, 300);
        }
    }

    rotateAvatar(direction) {
        // Simulate rotation
        const preview = document.getElementById('avatarPreview');
        if (preview) {
            const currentRotation = parseInt(preview.dataset.rotation || '0');
            const newRotation = direction === 'left' ? currentRotation - 15 : currentRotation + 15;
            preview.dataset.rotation = newRotation;
            preview.style.transform = `rotateY(${newRotation}deg)`;
        }
    }

    zoomAvatar(direction) {
        // Simulate zoom
        const preview = document.getElementById('avatarPreview');
        if (preview) {
            const currentZoom = parseFloat(preview.dataset.zoom || '1');
            const newZoom = direction === 'in' ? currentZoom + 0.1 : currentZoom - 0.1;
            if (newZoom >= 0.5 && newZoom <= 2) {
                preview.dataset.zoom = newZoom;
                preview.style.transform = `scale(${newZoom})`;
            }
        }
    }

    resetView() {
        const preview = document.getElementById('avatarPreview');
        if (preview) {
            preview.dataset.rotation = '0';
            preview.dataset.zoom = '1';
            preview.style.transform = 'rotateY(0deg) scale(1)';
        }
    }

    async startCreation() {
        if (this.avatarState.photos.length < 3) {
            Toast.show('Please upload at least 3 photos', 'warning');
            return;
        }

        this.avatarState.status = 'processing';
        this.avatarState.progress = 0;
        
        // Update UI
        document.getElementById('avatarStatus').innerHTML = `
            <i class="fas fa-spinner fa-spin"></i>
            processing
        `;
        
        // Re-render to show progress overlay
        const previewContainer = document.querySelector('.avatar-preview-container');
        if (previewContainer) {
            previewContainer.innerHTML += this.renderPreview() + this.renderProgressOverlay();
        }

        // Simulate progress
        const interval = setInterval(() => {
            this.avatarState.progress += 1;
            
            if (this.avatarState.progress >= 100) {
                clearInterval(interval);
                this.completeAvatarCreation();
            }
            
            // Update progress display
            const progressCircle = document.querySelector('.progress-circle');
            if (progressCircle) {
                progressCircle.style.background = `conic-gradient(var(--primary) ${this.avatarState.progress}%, var(--gray-lighter) 0)`;
                progressCircle.querySelector('span').textContent = `${this.avatarState.progress}%`;
            }
            
            // Update steps
            document.querySelectorAll('.progress-step').forEach((step, index) => {
                if (index === 0 && this.avatarState.progress > 30) {
                    step.classList.add('completed');
                } else if (index === 1 && this.avatarState.progress > 60) {
                    step.classList.add('completed');
                } else if (index === 2 && this.avatarState.progress > 90) {
                    step.classList.add('completed');
                }
            });
        }, 100);
    }

    completeAvatarCreation() {
        this.avatarState.status = 'completed';
        this.avatarState.modelId = 'avatar_' + Date.now();
        this.avatarState.previewUrl = 'https://via.placeholder.com/400?text=Your+Avatar';
        
        // Update UI
        document.getElementById('avatarStatus').innerHTML = `
            <i class="fas fa-check-circle"></i>
            completed
        `;
        
        // Remove progress overlay
        const overlay = document.querySelector('.avatar-progress-overlay');
        if (overlay) {
            overlay.remove();
        }
        
        // Show preview
        const previewContainer = document.getElementById('avatarPreview');
        if (previewContainer) {
            previewContainer.innerHTML = `<img src="${this.avatarState.previewUrl}" alt="Your avatar">`;
        }
        
        Toast.show('Avatar created successfully!', 'success');
        
        // Enable test button
        document.querySelectorAll('.avatar-actions .btn-primary')[1].disabled = false;
    }

    generateAvatar() {
        this.startCreation();
    }

    testAvatar() {
        if (!this.avatarState.modelId) {
            Toast.show('Please generate an avatar first', 'warning');
            return;
        }
        
        document.getElementById('testAvatarModal').classList.add('active');
        this.initTestCanvas();
    }

    initTestCanvas() {
        const canvas = document.getElementById('testAvatarCanvas');
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        
        // Draw simple avatar representation
        ctx.clearRect(0, 0, 400, 400);
        
        // Background
        ctx.fillStyle = '#f0f0f0';
        ctx.fillRect(0, 0, 400, 400);
        
        // Avatar circle
        ctx.beginPath();
        ctx.arc(200, 200, 150, 0, 2 * Math.PI);
        ctx.fillStyle = this.avatarState.features?.skinTone || '#F5D0B5';
        ctx.fill();
        ctx.strokeStyle = '#ccc';
        ctx.stroke();
        
        // Eyes
        ctx.beginPath();
        ctx.arc(150, 150, 20, 0, 2 * Math.PI);
        ctx.fillStyle = '#fff';
        ctx.fill();
        ctx.strokeStyle = '#000';
        ctx.stroke();
        
        ctx.beginPath();
        ctx.arc(250, 150, 20, 0, 2 * Math.PI);
        ctx.fillStyle = '#fff';
        ctx.fill();
        ctx.stroke();
        
        // Pupils
        ctx.fillStyle = this.avatarState.features?.eyeColor || '#4A2E1A';
        ctx.beginPath();
        ctx.arc(150, 150, 10, 0, 2 * Math.PI);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(250, 150, 10, 0, 2 * Math.PI);
        ctx.fill();
        
        // Mouth (neutral)
        ctx.beginPath();
        ctx.arc(200, 220, 50, 0, Math.PI);
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 3;
        ctx.stroke();
        
        // Hair
        ctx.fillStyle = this.avatarState.features?.hairColor || '#000000';
        ctx.beginPath();
        ctx.arc(200, 100, 70, 0, Math.PI, true);
        ctx.fill();
    }

    testExpression(expressionId) {
        const canvas = document.getElementById('testAvatarCanvas');
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        
        // Redraw with different expression
        this.initTestCanvas();
        
        // Modify mouth based on expression
        ctx.beginPath();
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 3;
        
        switch(expressionId) {
            case 'happy':
                ctx.beginPath();
                ctx.arc(200, 220, 50, 0, Math.PI);
                ctx.stroke();
                break;
            case 'sad':
                ctx.beginPath();
                ctx.arc(200, 260, 50, Math.PI, 0, true);
                ctx.stroke();
                break;
            case 'surprised':
                ctx.beginPath();
                ctx.arc(200, 230, 30, 0, 2 * Math.PI);
                ctx.stroke();
                break;
        }
        
        Toast.show(`Expression: ${expressionId}`, 'info');
    }

    testGesture(gestureId) {
        const canvas = document.getElementById('testAvatarCanvas');
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        
        // Draw simple arm for gestures
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 10;
        
        switch(gestureId) {
            case 'wave':
                // Draw waving arm
                ctx.beginPath();
                ctx.moveTo(300, 200);
                ctx.lineTo(350, 150);
                ctx.lineTo(370, 120);
                ctx.stroke();
                break;
            case 'thumbs':
                // Draw thumbs up
                ctx.beginPath();
                ctx.moveTo(300, 200);
                ctx.lineTo(350, 180);
                ctx.stroke();
                ctx.fillStyle = '#F5D0B5';
                ctx.beginPath();
                ctx.arc(360, 170, 15, 0, 2 * Math.PI);
                ctx.fill();
                break;
        }
        
        Toast.show(`Gesture: ${gestureId}`, 'info');
    }

    testVoiceSync() {
        const text = document.getElementById('testText')?.value;
        if (!text) {
            Toast.show('Please enter some text', 'warning');
            return;
        }
        
        Toast.show('Speaking: ' + text, 'info');
        
        // Simulate lip sync animation
        let frame = 0;
        const interval = setInterval(() => {
            const canvas = document.getElementById('testAvatarCanvas');
            if (!canvas) return;
            
            const ctx = canvas.getContext('2d');
            
            // Animate mouth
            ctx.beginPath();
            ctx.strokeStyle = '#000';
            ctx.lineWidth = 3;
            
            if (frame % 2 === 0) {
                ctx.beginPath();
                ctx.arc(200, 220, 50, 0, Math.PI);
            } else {
                ctx.beginPath();
                ctx.ellipse(200, 220, 50, 20, 0, 0, 2 * Math.PI);
            }
            ctx.stroke();
            
            frame++;
            if (frame > 10) {
                clearInterval(interval);
                this.testExpression('neutral');
            }
        }, 100);
    }

    saveTestResult() {
        document.getElementById('testAvatarModal').classList.remove('active');
        Toast.show('Avatar approved! Ready to use', 'success');
    }

    openCamera() {
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
            Toast.show('Camera not supported', 'error');
            return;
        }
        
        Toast.show('Opening camera...', 'info');
        
        // Create camera modal
        const cameraModal = document.createElement('div');
        cameraModal.className = 'modal active';
        cameraModal.id = 'cameraModal';
        cameraModal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h2>Take Photo</h2>
                    <button class="modal-close" onclick="document.getElementById('cameraModal').remove()">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="modal-body">
                    <video id="cameraFeed" autoplay playsinline></video>
                    <div class="camera-controls">
                        <button class="btn btn-primary" onclick="window.avatarStudio.capturePhoto()">
                            <i class="fas fa-camera"></i>
                            Capture
                        </button>
                        <button class="btn btn-secondary" onclick="document.getElementById('cameraModal').remove()">
                            <i class="fas fa-times"></i>
                            Cancel
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(cameraModal);
        
        // Start camera
        navigator.mediaDevices.getUserMedia({ video: true })
            .then(stream => {
                const video = document.getElementById('cameraFeed');
                video.srcObject = stream;
                this.cameraStream = stream;
            })
            .catch(err => {
                Toast.show('Failed to access camera', 'error');
                cameraModal.remove();
            });
    }

    capturePhoto() {
        const video = document.getElementById('cameraFeed');
        if (!video) return;
        
        // Create canvas and capture frame
        const canvas = document.createElement('canvas');
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        canvas.getContext('2d').drawImage(video, 0, 0);
        
        // Convert to file
        canvas.toBlob((blob) => {
            const file = new File([blob], 'camera_photo.jpg', { type: 'image/jpeg' });
            this.handleFileSelect([file]);
        }, 'image/jpeg', 0.9);
        
        // Stop camera
        if (this.cameraStream) {
            this.cameraStream.getTracks().forEach(track => track.stop());
        }
        
        // Close modal
        document.getElementById('cameraModal').remove();
    }

    saveDraft() {
        localStorage.setItem('avatar_draft', JSON.stringify(this.avatarState));
        Toast.show('Draft saved', 'success');
    }

    loadSavedState() {
        const saved = localStorage.getItem('avatar_draft');
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                this.avatarState = { ...this.avatarState, ...parsed };
                Toast.show('Draft loaded', 'info');
            } catch (e) {
                console.error('Failed to load draft', e);
            }
        }
    }

    toggleAccessory(accessory) {
        if (!this.avatarState.accessories) {
            this.avatarState.accessories = [];
        }
        
        const index = this.avatarState.accessories.indexOf(accessory);
        if (index === -1) {
            this.avatarState.accessories.push(accessory);
        } else {
            this.avatarState.accessories.splice(index, 1);
        }
        
        this.updatePreview();
        Toast.show(`${accessory} ${index === -1 ? 'added' : 'removed'}`, 'info');
    }

    // Advanced Features
    async generate3DModel() {
        Toast.show('Starting 3D model generation...', 'info');
        
        // This would integrate with a 3D modeling API
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({
                    modelUrl: '/models/avatar.glb',
                    textureUrl: '/textures/avatar.jpg',
                    riggingComplete: true
                });
            }, 5000);
        });
    }

    async applyAIAvatarEnhancement() {
        Toast.show('AI enhancing your avatar...', 'info');
        
        // Simulate AI enhancement
        return new Promise((resolve) => {
            let progress = 0;
            const interval = setInterval(() => {
                progress += 10;
                Toast.show(`Enhancing: ${progress}%`, 'info');
                
                if (progress >= 100) {
                    clearInterval(interval);
                    Toast.show('Avatar enhanced!', 'success');
                    this.updatePreview();
                    resolve(true);
                }
            }, 500);
        });
    }

    async exportAvatar(format = 'glb') {
        Toast.show(`Exporting avatar as ${format.toUpperCase()}...`, 'info');
        
        // This would trigger download of the avatar file
        return new Promise((resolve) => {
            setTimeout(() => {
                const link = document.createElement('a');
                link.download = `avatar.${format}`;
                link.href = this.avatarState.previewUrl;
                link.click();
                
                Toast.show('Export complete!', 'success');
                resolve(true);
            }, 2000);
        });
    }

    async shareAvatar(platform = 'yoya') {
        Toast.show(`Sharing avatar on ${platform}...`, 'info');
        
        // This would integrate with social media APIs
        return new Promise((resolve) => {
            setTimeout(() => {
                Toast.show('Avatar shared!', 'success');
                resolve(true);
            }, 1500);
        });
    }
}

// Add CSS for avatar studio
const style = document.createElement('style');
style.textContent = `
    .avatar-studio {
        max-width: 1200px;
        margin: 0 auto;
    }

    .avatar-main-preview {
        margin-bottom: var(--spacing-xl);
    }

    .avatar-preview-container {
        position: relative;
        width: 100%;
        height: 400px;
        background: linear-gradient(135deg, var(--primary-light), var(--secondary));
        border-radius: var(--radius-lg);
        overflow: hidden;
        box-shadow: var(--shadow-lg);
    }

    .avatar-preview {
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: transform var(--transition-normal) ease, opacity var(--transition-normal) ease;
    }

    .avatar-preview img {
        max-width: 100%;
        max-height: 100%;
        object-fit: contain;
    }

    .preview-placeholder {
        text-align: center;
        color: var(--white);
    }

    .preview-placeholder i {
        font-size: 6rem;
        margin-bottom: var(--spacing-md);
        opacity: 0.8;
    }

    .preview-placeholder p {
        font-size: var(--text-lg);
        opacity: 0.8;
    }

    .preview-controls {
        position: absolute;
        bottom: var(--spacing-lg);
        right: var(--spacing-lg);
        display: flex;
        gap: var(--spacing-sm);
        background: rgba(255, 255, 255, 0.9);
        padding: var(--spacing-sm);
        border-radius: var(--radius-lg);
        box-shadow: var(--shadow-md);
    }

    .avatar-progress-overlay {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        color: var(--white);
        z-index: 10;
    }

    .progress-steps {
        margin-top: var(--spacing-xl);
    }

    .progress-step {
        display: flex;
        align-items: center;
        gap: var(--spacing-md);
        margin-bottom: var(--spacing-md);
        color: var(--gray-light);
    }

    .progress-step.completed {
        color: var(--success);
    }

    .progress-step i {
        width: 24px;
    }

    .avatar-steps {
        display: flex;
        flex-direction: column;
        gap: var(--spacing-lg);
    }

    .avatar-step-card {
        background: var(--white);
        border-radius: var(--radius-lg);
        padding: var(--spacing-lg);
        box-shadow: var(--shadow-sm);
        border-left: 4px solid var(--border-light);
        transition: all var(--transition-fast) ease;
    }

    .avatar-step-card.completed {
        border-left-color: var(--success);
    }

    .step-header {
        display: flex;
        align-items: center;
        gap: var(--spacing-md);
        margin-bottom: var(--spacing-lg);
    }

    .step-number {
        width: 32px;
        height: 32px;
        border-radius: 50%;
        background: var(--primary);
        color: var(--white);
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 600;
    }

    .step-header h3 {
        flex: 1;
        font-size: var(--text-lg);
    }

    .step-status {
        font-size: var(--text-sm);
        color: var(--text-secondary);
    }

    .photo-upload-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: var(--spacing-md);
        margin-bottom: var(--spacing-lg);
    }

    .photo-cell {
        aspect-ratio: 1;
        border-radius: var(--radius-lg);
        overflow: hidden;
        position: relative;
        cursor: pointer;
        transition: transform var(--transition-fast) ease;
    }

    .photo-cell:hover {
        transform: scale(1.02);
    }

    .photo-cell.empty {
        background: var(--bg-secondary);
        border: 2px dashed var(--border-light);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        color: var(--text-secondary);
    }

    .photo-cell.empty i {
        font-size: 2rem;
        margin-bottom: var(--spacing-sm);
    }

    .photo-cell.empty small {
        font-size: var(--text-xs);
        color: var(--text-tertiary);
        margin-top: var(--spacing-xs);
    }

    .photo-cell.filled img {
        width: 100%;
        height: 100%;
        object-fit: cover;
    }

    .photo-overlay {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        opacity: 0;
        transition: opacity var(--transition-fast) ease;
    }

    .photo-cell:hover .photo-overlay {
        opacity: 1;
    }

    .photo-overlay .btn {
        background: var(--white);
        color: var(--danger);
    }

    .photo-angle {
        margin-top: var(--spacing-sm);
        color: var(--white);
        font-size: var(--text-sm);
    }

    .upload-tips {
        background: var(--bg-secondary);
        border-radius: var(--radius-md);
        padding: var(--spacing-md);
        font-size: var(--text-sm);
    }

    .upload-tips ul {
        margin-top: var(--spacing-sm);
        padding-left: var(--spacing-lg);
    }

    .avatar-style-grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: var(--spacing-md);
    }

    .style-card {
        background: var(--bg-secondary);
        border-radius: var(--radius-lg);
        padding: var(--spacing-lg);
        text-align: center;
        cursor: pointer;
        transition: all var(--transition-fast) ease;
        border: 2px solid transparent;
    }

    .style-card:hover {
        transform: translateY(-2px);
        box-shadow: var(--shadow-md);
    }

    .style-card.selected {
        border-color: var(--primary);
        background: rgba(99, 102, 241, 0.05);
    }

    .style-icon {
        width: 64px;
        height: 64px;
        border-radius: 50%;
        background: var(--white);
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 0 auto var(--spacing-md);
        font-size: 2rem;
        color: var(--primary);
        box-shadow: var(--shadow-md);
    }

    .feature-customization {
        display: flex;
        flex-direction: column;
        gap: var(--spacing-lg);
    }

    .feature-group {
        margin-bottom: var(--spacing-md);
    }

    .feature-group label {
        display: block;
        margin-bottom: var(--spacing-sm);
        font-weight: 500;
    }

    .color-picker {
        display: flex;
        gap: var(--spacing-sm);
        flex-wrap: wrap;
    }

    .color-option {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        border: 2px solid var(--border-light);
        cursor: pointer;
        transition: transform var(--transition-fast) ease;
    }

    .color-option:hover {
        transform: scale(1.1);
        border-color: var(--primary);
    }

    .accessory-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: var(--spacing-md);
    }

    .accessory-option {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: var(--spacing-xs);
        padding: var(--spacing-md);
        background: var(--bg-secondary);
        border-radius: var(--radius-md);
        cursor: pointer;
        transition: all var(--transition-fast) ease;
    }

    .accessory-option:hover {
        background: var(--primary-light);
        color: var(--white);
    }

    .accessory-option input {
        display: none;
    }

    .accessory-option i {
        font-size: 1.5rem;
    }

    .expression-grid,
    .gesture-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: var(--spacing-md);
        margin-bottom: var(--spacing-lg);
    }

    .expression-card,
    .gesture-card {
        display: flex;
        align-items: center;
        gap: var(--spacing-md);
        padding: var(--spacing-md);
        background: var(--bg-secondary);
        border-radius: var(--radius-md);
        cursor: pointer;
        transition: all var(--transition-fast) ease;
        border: 2px solid transparent;
    }

    .expression-card:hover,
    .gesture-card:hover {
        background: var(--white);
        box-shadow: var(--shadow-md);
    }

    .expression-card.selected,
    .gesture-card.selected {
        border-color: var(--primary);
        background: rgba(99, 102, 241, 0.05);
    }

    .quality-options {
        display: flex;
        flex-direction: column;
        gap: var(--spacing-md);
    }

    .quality-option {
        display: flex;
        align-items: center;
        gap: var(--spacing-md);
        padding: var(--spacing-lg);
        background: var(--bg-secondary);
        border-radius: var(--radius-lg);
        cursor: pointer;
        transition: all var(--transition-fast) ease;
        border: 2px solid transparent;
    }

    .quality-option:hover {
        background: var(--white);
        box-shadow: var(--shadow-md);
    }

    .quality-option.selected {
        border-color: var(--primary);
        background: rgba(99, 102, 241, 0.05);
    }

    .quality-option input[type="radio"] {
        display: none;
    }

    .quality-info {
        flex: 1;
    }

    .quality-info h4 {
        font-size: var(--text-lg);
        margin-bottom: var(--spacing-xs);
    }

    .quality-info p {
        color: var(--text-secondary);
        font-size: var(--text-sm);
    }

    .quality-badge {
        display: inline-block;
        padding: 2px 8px;
        background: var(--primary);
        color: var(--white);
        border-radius: var(--radius-full);
        font-size: var(--text-xs);
        margin-top: var(--spacing-xs);
    }

    .avatar-actions {
        display: flex;
        gap: var(--spacing-md);
        justify-content: flex-end;
        margin-top: var(--spacing-xl);
        padding-top: var(--spacing-lg);
        border-top: 1px solid var(--border-light);
    }

    .test-avatar-container {
        display: flex;
        gap: var(--spacing-xl);
    }

    .test-avatar-preview {
        flex: 1;
        background: var(--bg-secondary);
        border-radius: var(--radius-lg);
        padding: var(--spacing-lg);
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .test-avatar-preview canvas {
        max-width: 100%;
        height: auto;
        border-radius: var(--radius-lg);
        box-shadow: var(--shadow-lg);
    }

    .test-controls {
        flex: 1;
        max-height: 500px;
        overflow-y: auto;
        padding-right: var(--spacing-md);
    }

    .test-controls h3 {
        margin: var(--spacing-lg) 0 var(--spacing-md);
    }

    .expression-buttons,
    .gesture-buttons {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: var(--spacing-sm);
    }

    .voice-test {
        display: flex;
        gap: var(--spacing-sm);
        margin-top: var(--spacing-sm);
    }

    #cameraFeed {
        width: 100%;
        max-height: 400px;
        object-fit: cover;
        border-radius: var(--radius-lg);
        margin-bottom: var(--spacing-lg);
    }

    .camera-controls {
        display: flex;
        gap: var(--spacing-md);
        justify-content: center;
    }

    .help-text {
        font-size: var(--text-xs);
        color: var(--text-tertiary);
        margin-top: var(--spacing-xs);
    }

    .sync-option {
        margin-top: var(--spacing-lg);
        padding-top: var(--spacing-lg);
        border-top: 1px solid var(--border-light);
    }

    .online-dot {
        display: inline-block;
        width: 8px;
        height: 8px;
        background: var(--success);
        border-radius: 50%;
        margin-left: var(--spacing-sm);
    }

    .online-status {
        display: inline-block;
        width: 8px;
        height: 8px;
        border-radius: 50%;
        margin-right: var(--spacing-sm);
    }

    .online-status.online {
        background: var(--success);
    }

    .online-status.offline {
        background: var(--gray);
    }

    .empty-state {
        text-align: center;
        padding: var(--spacing-2xl);
        color: var(--text-secondary);
    }

    .empty-state i {
        font-size: 4rem;
        margin-bottom: var(--spacing-lg);
        opacity: 0.5;
    }

    .upload-area {
        text-align: center;
        padding: var(--spacing-2xl);
        border: 2px dashed var(--border-light);
        border-radius: var(--radius-lg);
        cursor: pointer;
        transition: all var(--transition-fast) ease;
        margin-bottom: var(--spacing-lg);
    }

    .upload-area:hover,
    .upload-area.highlight {
        border-color: var(--primary);
        background: rgba(99, 102, 241, 0.05);
    }

    .upload-area i {
        font-size: 4rem;
        color: var(--primary);
        margin-bottom: var(--spacing-md);
    }

    .upload-area input[type="file"] {
        display: none;
    }

    .camera-option {
        text-align: center;
        padding: var(--spacing-lg);
        background: var(--bg-secondary);
        border-radius: var(--radius-lg);
    }

    .recent-item {
        display: flex;
        align-items: center;
        gap: var(--spacing-md);
        padding: var(--spacing-md);
        border-radius: var(--radius-md);
        transition: background-color var(--transition-fast) ease;
        cursor: pointer;
    }

    .recent-item:hover {
        background: var(--bg-secondary);
    }

    .recent-item.unread {
        background: rgba(99, 102, 241, 0.05);
    }

    .recent-avatar {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        background: linear-gradient(135deg, var(--primary), var(--secondary));
        color: var(--white);
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 600;
    }

    .recent-info {
        flex: 1;
    }

    .recent-info h4 {
        font-size: var(--text-sm);
        margin-bottom: 2px;
    }

    .recent-info p {
        font-size: var(--text-xs);
        color: var(--text-secondary);
    }

    .recent-time {
        font-size: var(--text-xs);
        color: var(--text-tertiary);
    }

    .contacts-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(80px, 1fr));
        gap: var(--spacing-md);
        margin-top: var(--spacing-md);
    }

    .contact-card {
        text-align: center;
        padding: var(--spacing-md);
        background: var(--bg-secondary);
        border-radius: var(--radius-lg);
        transition: transform var(--transition-fast) ease;
        cursor: pointer;
        position: relative;
    }

    .contact-card:hover {
        transform: translateY(-2px);
        box-shadow: var(--shadow-md);
    }

    .contact-avatar {
        width: 48px;
        height: 48px;
        border-radius: 50%;
        background: linear-gradient(135deg, var(--primary), var(--secondary));
        color: var(--white);
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 0 auto var(--spacing-sm);
        font-weight: 600;
        position: relative;
    }

    .contact-avatar.status-online::after {
        content: '';
        position: absolute;
        bottom: 2px;
        right: 2px;
        width: 10px;
        height: 10px;
        background: var(--success);
        border-radius: 50%;
        border: 2px solid var(--white);
    }

    .contact-avatar.status-away::after {
        background: var(--warning);
        content: '';
        position: absolute;
        bottom: 2px;
        right: 2px;
        width: 10px;
        height: 10px;
        border-radius: 50%;
        border: 2px solid var(--white);
    }

    .contact-avatar.status-offline::after {
        background: var(--gray);
        content: '';
        position: absolute;
        bottom: 2px;
        right: 2px;
        width: 10px;
        height: 10px;
        border-radius: 50%;
        border: 2px solid var(--white);
    }

    .contact-name {
        font-size: var(--text-sm);
        font-weight: 500;
        display: block;
        margin-bottom: 2px;
    }

    .contact-accessibility {
        font-size: var(--text-xs);
        color: var(--primary);
    }

    .metric {
        display: flex;
        align-items: center;
        gap: var(--spacing-md);
        margin-bottom: var(--spacing-md);
    }

    .metric-bar {
        flex: 1;
        height: 8px;
        background: var(--border-light);
        border-radius: var(--radius-full);
        overflow: hidden;
    }

    .metric-fill {
        height: 100%;
        background: linear-gradient(90deg, var(--primary), var(--secondary));
        border-radius: var(--radius-full);
    }

    .tips-list {
        list-style: none;
    }

    .tips-list li {
        display: flex;
        align-items: center;
        gap: var(--spacing-md);
        padding: var(--spacing-sm) 0;
    }

    .tips-list i {
        color: var(--success);
    }

    .format-card {
        display: flex;
        align-items: center;
        gap: var(--spacing-md);
        padding: var(--spacing-lg);
        background: var(--bg-secondary);
        border-radius: var(--radius-lg);
        cursor: pointer;
        transition: all var(--transition-fast) ease;
        margin-bottom: var(--spacing-sm);
        border: 2px solid transparent;
    }

    .format-card:hover {
        background: var(--white);
        box-shadow: var(--shadow-md);
    }

    .format-card.selected {
        border-color: var(--primary);
        background: rgba(99, 102, 241, 0.05);
    }

    .format-card i {
        font-size: 2rem;
        color: var(--primary);
    }

    .format-info h4 {
        font-size: var(--text-lg);
        margin-bottom: 4px;
    }

    .format-info p {
        font-size: var(--text-sm);
        color: var(--text-secondary);
    }
`;

document.head.appendChild(style);