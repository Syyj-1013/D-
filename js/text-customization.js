// 文字自定义功能模块
class TextCustomization {
    constructor() {
        this.currentSettings = {
            fontSize: 14,
            fontColor: '#333333',
            fontFamily: 'PingFang SC',
            lineHeight: 1.4,
            fontWeight: 'normal',
            textAlign: 'left'
        };
        this.init();
    }

    init() {
        this.createCustomizationPanel();
        this.bindEvents();
    }

    // 创建自定义面板
    createCustomizationPanel() {
        const panel = document.createElement('div');
        panel.className = 'text-customization-panel';
        panel.innerHTML = `
            <div class="customization-header">
                <h4>文字样式设置</h4>
                <button class="toggle-panel-btn">⚙️</button>
            </div>
            <div class="customization-content">
                <div class="setting-group">
                    <label>字体大小</label>
                    <input type="range" id="fontSize" min="10" max="24" value="14" step="1">
                    <span class="value-display">${this.currentSettings.fontSize}px</span>
                </div>
                
                <div class="setting-group">
                    <label>字体颜色</label>
                    <input type="color" id="fontColor" value="${this.currentSettings.fontColor}">
                    <input type="text" id="fontColorText" value="${this.currentSettings.fontColor}" placeholder="#333333">
                </div>
                
                <div class="setting-group">
                    <label>字体</label>
                    <select id="fontFamily">
                        <option value="PingFang SC">苹方</option>
                        <option value="Microsoft YaHei">微软雅黑</option>
                        <option value="SimHei">黑体</option>
                        <option value="SimSun">宋体</option>
                        <option value="KaiTi">楷体</option>
                        <option value="Arial">Arial</option>
                        <option value="Georgia">Georgia</option>
                    </select>
                </div>
                
                <div class="setting-group">
                    <label>行高</label>
                    <input type="range" id="lineHeight" min="1.0" max="2.0" value="1.4" step="0.1">
                    <span class="value-display">${this.currentSettings.lineHeight}</span>
                </div>
                
                <div class="setting-group">
                    <label>字体粗细</label>
                    <select id="fontWeight">
                        <option value="normal">正常</option>
                        <option value="bold">粗体</option>
                        <option value="lighter">细体</option>
                        <option value="600">半粗体</option>
                    </select>
                </div>
                
                <div class="setting-group">
                    <label>对齐方式</label>
                    <div class="align-buttons">
                        <button class="align-btn" data-align="left">左对齐</button>
                        <button class="align-btn" data-align="center">居中</button>
                        <button class="align-btn" data-align="right">右对齐</button>
                    </div>
                </div>
                
                <div class="setting-actions">
                    <button class="reset-btn">重置默认</button>
                    <button class="apply-btn">应用设置</button>
                </div>
            </div>
        `;
        
        // 插入到卡片预览区域旁边
        const exportSection = document.querySelector('.export-section');
        if (exportSection) {
            exportSection.appendChild(panel);
        }
    }

    // 绑定事件
    bindEvents() {
        // 字体大小滑块
        document.getElementById('fontSize')?.addEventListener('input', (e) => {
            this.currentSettings.fontSize = parseInt(e.target.value);
            e.target.nextElementSibling.textContent = `${this.currentSettings.fontSize}px`;
            this.updatePreview();
        });

        // 字体颜色
        document.getElementById('fontColor')?.addEventListener('change', (e) => {
            this.currentSettings.fontColor = e.target.value;
            document.getElementById('fontColorText').value = e.target.value;
            this.updatePreview();
        });

        document.getElementById('fontColorText')?.addEventListener('change', (e) => {
            this.currentSettings.fontColor = e.target.value;
            document.getElementById('fontColor').value = e.target.value;
            this.updatePreview();
        });

        // 字体选择
        document.getElementById('fontFamily')?.addEventListener('change', (e) => {
            this.currentSettings.fontFamily = e.target.value;
            this.updatePreview();
        });

        // 行高
        document.getElementById('lineHeight')?.addEventListener('input', (e) => {
            this.currentSettings.lineHeight = parseFloat(e.target.value);
            e.target.nextElementSibling.textContent = this.currentSettings.lineHeight;
            this.updatePreview();
        });

        // 字体粗细
        document.getElementById('fontWeight')?.addEventListener('change', (e) => {
            this.currentSettings.fontWeight = e.target.value;
            this.updatePreview();
        });

        // 对齐方式
        document.querySelectorAll('.align-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.align-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.currentSettings.textAlign = e.target.dataset.align;
                this.updatePreview();
            });
        });

        // 重置按钮
        document.querySelector('.reset-btn')?.addEventListener('click', () => {
            this.resetToDefault();
        });

        // 应用按钮
        document.querySelector('.apply-btn')?.addEventListener('click', () => {
            this.applySettings();
        });

        // 面板切换
        document.querySelector('.toggle-panel-btn')?.addEventListener('click', () => {
            const content = document.querySelector('.customization-content');
            content.style.display = content.style.display === 'none' ? 'block' : 'none';
        });
    }

    // 更新预览
    updatePreview() {
        const cardDescription = document.querySelector('.xiaohongshu-card .card-description');
        if (cardDescription) {
            cardDescription.style.fontSize = `${this.currentSettings.fontSize}px`;
            cardDescription.style.color = this.currentSettings.fontColor;
            cardDescription.style.fontFamily = this.currentSettings.fontFamily;
            cardDescription.style.lineHeight = this.currentSettings.lineHeight;
            cardDescription.style.fontWeight = this.currentSettings.fontWeight;
            cardDescription.style.textAlign = this.currentSettings.textAlign;
        }

        // 更新所有文本元素
        const textElements = document.querySelectorAll('.xiaohongshu-card .aesthetic-text span, .xiaohongshu-card .style-text span');
        textElements.forEach(element => {
            element.style.fontSize = `${this.currentSettings.fontSize}px`;
            element.style.color = this.currentSettings.fontColor;
            element.style.fontFamily = this.currentSettings.fontFamily;
            element.style.lineHeight = this.currentSettings.lineHeight;
            element.style.fontWeight = this.currentSettings.fontWeight;
            element.style.textAlign = this.currentSettings.textAlign;
        });
    }

    // 重置为默认设置
    resetToDefault() {
        this.currentSettings = {
            fontSize: 14,
            fontColor: '#333333',
            fontFamily: 'PingFang SC',
            lineHeight: 1.4,
            fontWeight: 'normal',
            textAlign: 'left'
        };

        // 更新UI控件
        document.getElementById('fontSize').value = this.currentSettings.fontSize;
        document.getElementById('fontColor').value = this.currentSettings.fontColor;
        document.getElementById('fontColorText').value = this.currentSettings.fontColor;
        document.getElementById('fontFamily').value = this.currentSettings.fontFamily;
        document.getElementById('lineHeight').value = this.currentSettings.lineHeight;
        document.getElementById('fontWeight').value = this.currentSettings.fontWeight;
        
        document.querySelectorAll('.align-btn').forEach(btn => btn.classList.remove('active'));
        document.querySelector(`[data-align="${this.currentSettings.textAlign}"]`).classList.add('active');

        this.updatePreview();
    }

    // 应用设置
    applySettings() {
        this.updatePreview();
        // 可以在这里添加保存设置到本地存储的逻辑
        localStorage.setItem('textCustomizationSettings', JSON.stringify(this.currentSettings));
        
        // 显示应用成功提示
        const applyBtn = document.querySelector('.apply-btn');
        const originalText = applyBtn.textContent;
        applyBtn.textContent = '已应用 ✓';
        applyBtn.style.background = '#28a745';
        
        setTimeout(() => {
            applyBtn.textContent = originalText;
            applyBtn.style.background = '';
        }, 1500);
    }

    // 获取当前设置
    getCurrentSettings() {
        return { ...this.currentSettings };
    }

    // 设置样式
    setSettings(settings) {
        this.currentSettings = { ...this.currentSettings, ...settings };
        this.updatePreview();
    }
}

// 导出类
window.TextCustomization = TextCustomization;