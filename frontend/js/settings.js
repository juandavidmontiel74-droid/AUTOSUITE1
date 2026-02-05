// Settings JavaScript
let currentSettings = {
    theme: 'light',
    primaryColor: 'blue',
    fontSize: 'medium',
    systemNotifications: true,
    appointmentReminders: true,
    quoteAlerts: true,
    autoBackup: true,
    analytics: false,
    performanceMode: 'balanced',
    syncFrequency: 'realtime'
};

let previewTheme = null;

document.addEventListener('DOMContentLoaded', function() {
    loadSettings();
    setupEventListeners();
    applyCurrentTheme();
    
    // Add smooth transitions
    document.body.style.transition = 'background-color 0.3s ease, color 0.3s ease';
    
    // Add entrance animations
    setTimeout(() => {
        document.querySelectorAll('.settings-section').forEach((section, index) => {
            setTimeout(() => {
                section.classList.add('fade-in');
            }, index * 100);
        });
    }, 100);
    
    // Show welcome message
    setTimeout(() => {
        showMessage('⚙️ Configuración cargada correctamente', 'success');
    }, 500);
});

function setupEventListeners() {
    // Theme selector
    document.querySelectorAll('.theme-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const theme = this.dataset.theme;
            selectTheme(theme);
        });
    });

    // Color selector
    document.querySelectorAll('.color-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const color = this.dataset.color;
            selectColor(color);
        });
    });

    // Font size selector
    document.querySelectorAll('.font-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const size = this.dataset.size;
            selectFontSize(size);
        });
    });

    // Toggle switches
    document.querySelectorAll('input[type="checkbox"]').forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            updateSetting(this.id, this.checked);
        });
    });

    // Select dropdowns
    document.querySelectorAll('.setting-select').forEach(select => {
        select.addEventListener('change', function() {
            updateSetting(this.id, this.value);
        });
    });

    // Auto theme detection
    if (window.matchMedia) {
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
        mediaQuery.addListener(handleAutoThemeChange);
    }
}

function loadSettings() {
    // Load from localStorage or use defaults
    const savedSettings = localStorage.getItem('autosuiteSettings');
    if (savedSettings) {
        currentSettings = { ...currentSettings, ...JSON.parse(savedSettings) };
    }

    // Apply loaded settings to UI
    updateUIFromSettings();
}

function updateUIFromSettings() {
    // Theme buttons
    document.querySelectorAll('.theme-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.theme === currentSettings.theme);
    });

    // Color buttons
    document.querySelectorAll('.color-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.color === currentSettings.primaryColor);
    });

    // Font size buttons
    document.querySelectorAll('.font-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.size === currentSettings.fontSize);
    });

    // Checkboxes
    document.getElementById('systemNotifications').checked = currentSettings.systemNotifications;
    document.getElementById('appointmentReminders').checked = currentSettings.appointmentReminders;
    document.getElementById('quoteAlerts').checked = currentSettings.quoteAlerts;
    document.getElementById('autoBackup').checked = currentSettings.autoBackup;
    document.getElementById('analytics').checked = currentSettings.analytics;

    // Selects
    document.getElementById('performanceMode').value = currentSettings.performanceMode;
    document.getElementById('syncFrequency').value = currentSettings.syncFrequency;
}

function selectTheme(theme) {
    // Update UI
    document.querySelectorAll('.theme-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.theme === theme);
    });

    // Show preview if not auto
    if (theme !== 'auto') {
        previewTheme = theme;
        showThemePreview(theme);
    } else {
        // Apply auto theme immediately
        currentSettings.theme = theme;
        applyCurrentTheme();
        showMessage('Tema automático aplicado', 'success');
    }
}

function selectColor(color) {
    document.querySelectorAll('.color-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.color === color);
    });

    currentSettings.primaryColor = color;
    applyPrimaryColor(color);
    showMessage('Color principal actualizado', 'success');
}

function selectFontSize(size) {
    document.querySelectorAll('.font-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.size === size);
    });

    currentSettings.fontSize = size;
    applyFontSize(size);
    showMessage('Tamaño de fuente actualizado', 'success');
}

function updateSetting(settingName, value) {
    currentSettings[settingName] = value;
    
    // Apply specific setting changes
    switch (settingName) {
        case 'performanceMode':
            applyPerformanceMode(value);
            break;
        case 'syncFrequency':
            applySyncFrequency(value);
            break;
    }
    
    showMessage(`Configuración de ${getSettingDisplayName(settingName)} actualizada`, 'info');
}

function applyCurrentTheme() {
    const theme = getEffectiveTheme();
    
    // Remove existing theme classes
    document.body.classList.remove('light-theme', 'dark-theme');
    
    // Apply new theme
    document.body.classList.add(`${theme}-theme`);
    
    // Update CSS custom properties
    const root = document.documentElement;
    
    if (theme === 'dark') {
        root.style.setProperty('--bg-primary', '#1a1a1a');
        root.style.setProperty('--bg-secondary', '#2d3748');
        root.style.setProperty('--text-primary', '#e9ecef');
        root.style.setProperty('--text-secondary', '#a0aec0');
        root.style.setProperty('--border-color', '#4a5568');
    } else {
        root.style.setProperty('--bg-primary', '#ffffff');
        root.style.setProperty('--bg-secondary', '#f8f9fa');
        root.style.setProperty('--text-primary', '#333333');
        root.style.setProperty('--text-secondary', '#6c757d');
        root.style.setProperty('--border-color', '#e9ecef');
    }
}

function getEffectiveTheme() {
    if (currentSettings.theme === 'auto') {
        // Detect system preference
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            return 'dark';
        }
        return 'light';
    }
    return currentSettings.theme;
}

function applyPrimaryColor(color) {
    const colorMap = {
        blue: '#007bff',
        green: '#28a745',
        purple: '#6f42c1',
        red: '#dc3545',
        orange: '#fd7e14',
        teal: '#20c997'
    };

    const root = document.documentElement;
    root.style.setProperty('--primary-color', colorMap[color]);
    
    // Update all primary color elements
    document.querySelectorAll('.btn-primary, .theme-btn.active').forEach(el => {
        el.style.backgroundColor = colorMap[color];
    });
}

function applyFontSize(size) {
    const sizeMap = {
        small: '14px',
        medium: '16px',
        large: '18px'
    };

    document.documentElement.style.fontSize = sizeMap[size];
}

function applyPerformanceMode(mode) {
    const body = document.body;
    
    // Remove existing performance classes
    body.classList.remove('performance-high', 'performance-balanced', 'performance-battery');
    
    // Apply new performance mode
    body.classList.add(`performance-${mode}`);
    
    // Adjust animations based on performance mode
    if (mode === 'battery') {
        body.style.setProperty('--animation-duration', '0s');
    } else if (mode === 'performance') {
        body.style.setProperty('--animation-duration', '0.2s');
    } else {
        body.style.setProperty('--animation-duration', '0.3s');
    }
}

function applySyncFrequency(frequency) {
    // This would typically configure the actual sync mechanism
    console.log(`Sync frequency set to: ${frequency}`);
    
    // For demo purposes, just show a message
    const frequencyNames = {
        realtime: 'Tiempo Real',
        '5min': 'Cada 5 minutos',
        '15min': 'Cada 15 minutos',
        '30min': 'Cada 30 minutos',
        manual: 'Manual'
    };
    
    showMessage(`Sincronización configurada: ${frequencyNames[frequency]}`, 'info');
}

function handleAutoThemeChange(e) {
    if (currentSettings.theme === 'auto') {
        applyCurrentTheme();
    }
}

function showThemePreview(theme) {
    const modal = document.getElementById('themePreviewModal');
    const preview = document.getElementById('themePreview');
    
    // Generate preview content
    preview.innerHTML = generateThemePreview(theme);
    
    // Apply theme to preview
    preview.className = `theme-preview ${theme}-theme`;
    
    // Show modal
    modal.style.display = 'block';
    
    // Add animation
    setTimeout(() => {
        modal.classList.add('fade-in');
    }, 10);
}

function generateThemePreview(theme) {
    const isDark = theme === 'dark';
    const bgColor = isDark ? '#2d3748' : '#ffffff';
    const textColor = isDark ? '#e9ecef' : '#333333';
    const secondaryColor = isDark ? '#a0aec0' : '#6c757d';
    
    return `
        <div class="preview-section" style="background: ${bgColor}; color: ${textColor};">
            <div class="preview-header" style="color: var(--primary-color, #007bff);">
                Vista Previa del Tema ${theme === 'dark' ? 'Oscuro' : 'Claro'}
            </div>
            <div class="preview-content" style="color: ${secondaryColor};">
                <p>Este es un ejemplo de cómo se verá el sistema con el tema ${theme === 'dark' ? 'oscuro' : 'claro'}.</p>
                <div style="display: flex; gap: 1rem; margin-top: 1rem;">
                    <button style="background: var(--primary-color, #007bff); color: white; border: none; padding: 0.5rem 1rem; border-radius: 6px;">
                        Botón Primario
                    </button>
                    <button style="background: ${isDark ? '#4a5568' : '#f8f9fa'}; color: ${textColor}; border: 1px solid ${isDark ? '#718096' : '#dee2e6'}; padding: 0.5rem 1rem; border-radius: 6px;">
                        Botón Secundario
                    </button>
                </div>
            </div>
        </div>
        <div class="preview-section" style="background: ${isDark ? '#4a5568' : '#f8f9fa'}; color: ${textColor};">
            <div class="preview-header" style="color: ${textColor};">
                Tarjetas y Contenido
            </div>
            <div class="preview-content" style="color: ${secondaryColor};">
                Las tarjetas, formularios y otros elementos se verán con estos colores y contrastes.
            </div>
        </div>
    `;
}

function closeThemePreview() {
    const modal = document.getElementById('themePreviewModal');
    modal.style.display = 'none';
    modal.classList.remove('fade-in');
    previewTheme = null;
}

function applyTheme() {
    if (previewTheme) {
        currentSettings.theme = previewTheme;
        applyCurrentTheme();
        showMessage(`Tema ${previewTheme} aplicado correctamente`, 'success');
        closeThemePreview();
    }
}

function saveSettings() {
    try {
        localStorage.setItem('autosuiteSettings', JSON.stringify(currentSettings));
        showMessage('Configuración guardada exitosamente', 'success');
        
        // Add loading animation
        const saveBtn = event.target;
        saveBtn.classList.add('loading');
        
        setTimeout(() => {
            saveBtn.classList.remove('loading');
        }, 1000);
        
    } catch (error) {
        console.error('Error saving settings:', error);
        showMessage('Error al guardar la configuración', 'error');
    }
}

function resetSettings() {
    if (confirm('¿Estás seguro de que deseas restaurar todas las configuraciones a sus valores por defecto?')) {
        // Reset to defaults
        currentSettings = {
            theme: 'light',
            primaryColor: 'blue',
            fontSize: 'medium',
            systemNotifications: true,
            appointmentReminders: true,
            quoteAlerts: true,
            autoBackup: true,
            analytics: false,
            performanceMode: 'balanced',
            syncFrequency: 'realtime'
        };
        
        // Clear localStorage
        localStorage.removeItem('autosuiteSettings');
        
        // Update UI
        updateUIFromSettings();
        applyCurrentTheme();
        applyPrimaryColor(currentSettings.primaryColor);
        applyFontSize(currentSettings.fontSize);
        
        showMessage('Configuración restaurada a valores por defecto', 'success');
    }
}

function exportSettings() {
    try {
        const settingsData = {
            version: '2.1.0',
            timestamp: new Date().toISOString(),
            settings: currentSettings
        };
        
        const dataStr = JSON.stringify(settingsData, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        
        const link = document.createElement('a');
        link.href = URL.createObjectURL(dataBlob);
        link.download = `autosuite-settings-${new Date().toISOString().split('T')[0]}.json`;
        link.click();
        
        showMessage('Configuración exportada exitosamente', 'success');
        
    } catch (error) {
        console.error('Error exporting settings:', error);
        showMessage('Error al exportar la configuración', 'error');
    }
}

function clearCache() {
    if (confirm('¿Estás seguro de que deseas limpiar el caché? Esto puede afectar el rendimiento temporalmente.')) {
        try {
            // Clear various caches
            if ('caches' in window) {
                caches.keys().then(names => {
                    names.forEach(name => {
                        caches.delete(name);
                    });
                });
            }
            
            // Clear localStorage except settings
            const settings = localStorage.getItem('autosuiteSettings');
            localStorage.clear();
            if (settings) {
                localStorage.setItem('autosuiteSettings', settings);
            }
            
            // Clear sessionStorage
            sessionStorage.clear();
            
            showMessage('Caché limpiado exitosamente', 'success');
            
        } catch (error) {
            console.error('Error clearing cache:', error);
            showMessage('Error al limpiar el caché', 'error');
        }
    }
}

function checkUpdates() {
    const btn = event.target;
    btn.classList.add('loading');
    btn.textContent = 'Verificando...';
    
    // Simulate update check
    setTimeout(() => {
        btn.classList.remove('loading');
        btn.textContent = 'Buscar Actualizaciones';
        showMessage('Sistema actualizado. Tienes la versión más reciente.', 'success');
    }, 2000);
}

function showMessage(text, type = 'info') {
    // Remove existing messages
    document.querySelectorAll('.message').forEach(msg => msg.remove());
    
    // Create new message
    const message = document.createElement('div');
    message.className = `message ${type}`;
    
    const icon = type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️';
    message.innerHTML = `${icon} ${text}`;
    
    // Insert after settings header or at the beginning of settings content
    const header = document.querySelector('.settings-header');
    const content = document.querySelector('.settings-content');
    
    if (header) {
        header.parentNode.insertBefore(message, header.nextSibling);
    } else if (content) {
        content.insertBefore(message, content.firstChild);
    } else {
        document.body.appendChild(message);
    }
    
    // Add entrance animation
    setTimeout(() => {
        message.classList.add('fade-in');
    }, 10);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (message.parentNode) {
            message.style.opacity = '0';
            message.style.transform = 'translateY(-20px)';
            setTimeout(() => {
                message.remove();
            }, 300);
        }
    }, 5000);
}

function getSettingDisplayName(settingName) {
    const displayNames = {
        systemNotifications: 'notificaciones del sistema',
        appointmentReminders: 'recordatorios de citas',
        quoteAlerts: 'alertas de cotizaciones',
        autoBackup: 'respaldo automático',
        analytics: 'análisis de uso',
        performanceMode: 'modo de rendimiento',
        syncFrequency: 'frecuencia de sincronización'
    };
    
    return displayNames[settingName] || settingName;
}

// Export settings object for other modules
window.AutoSuiteSettings = {
    get: (key) => currentSettings[key],
    set: (key, value) => {
        currentSettings[key] = value;
        saveSettings();
    },
    getAll: () => ({ ...currentSettings }),
    apply: () => {
        applyCurrentTheme();
        applyPrimaryColor(currentSettings.primaryColor);
        applyFontSize(currentSettings.fontSize);
    }
};