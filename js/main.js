// 主要应用逻辑
class XiaohongshuGenerator {
    constructor() {
        this.currentStep = 1;
        this.uploadedImage = null;
        this.analysisResults = null;
        this.selectedTemplate = 'retro';
        // 裁剪相关状态
        this.cropper = null;
        this.pendingFile = null;
        this.pendingOriginalDataUrl = null;
        
        this.init();
    }

    // 将可能为对象的字段统一转换为可显示的纯文本
    getText(value, fallback = '这是一幅富有艺术感的作品，展现了独特的美学价值。') {
        if (typeof value === 'string') return value;
        if (value && typeof value === 'object') {
            return value.description || value.text || value.primary || fallback;
        }
        return fallback;
    }

    // 初始化应用
    init() {
        console.log('Initializing XiaohongshuGenerator...');
        this.initCardGenerator();
        
        // 确保DOM加载完成后再加载模板
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                this.loadCardTemplates();
                this.bindEvents();
                this.updateStepDisplay();
                this.initEditFunctionality();
                this.initTextCustomization();
            });
        } else {
            this.loadCardTemplates();
            this.bindEvents();
            this.updateStepDisplay();
            this.initEditFunctionality();
            this.initTextCustomization();
        }
        
        console.log('XiaohongshuGenerator initialized');
    }

    // 初始化卡片生成器
    initCardGenerator() {
        this.cardGenerator = new CardGenerator();
        this.loadCardTemplates();
    }

    // 加载卡片模板
    loadCardTemplates() {
        console.log('Loading card templates...');
        const templatesContainer = document.querySelector('.template-grid');
        if (!templatesContainer) {
            console.error('Template container not found');
            return;
        }

        const templates = this.cardGenerator.getTemplateList();
        console.log('Available templates:', templates);
        templatesContainer.innerHTML = '';

        templates.forEach(template => {
            const templateElement = document.createElement('div');
            templateElement.className = 'template-item';
            templateElement.dataset.templateId = template.id;
            templateElement.innerHTML = `
                <div class="template-preview">
                    ${this.cardGenerator.generateTemplatePreview(template.id)}
                </div>
                <div class="template-info">
                    <h4>${template.name}</h4>
                    <p>${template.description}</p>
                </div>
            `;
            
            // 添加点击事件
            templateElement.addEventListener('click', () => {
                console.log('Template clicked:', template.id);
                this.selectTemplate(template.id);
            });

            templatesContainer.appendChild(templateElement);
        });

        // 默认选择第一个模板
        if (templates.length > 0) {
            console.log('Auto-selecting first template:', templates[0].id);
            setTimeout(() => {
                this.selectTemplate(templates[0].id);
            }, 100); // 延迟确保DOM元素已创建
        }
        
        console.log('Card templates loaded successfully');
    }

    // 选择模板
    selectTemplate(templateId) {
        console.log('selectTemplate called with:', templateId);
        
        // 移除所有模板的选中状态
        document.querySelectorAll('.template-item').forEach(item => {
            item.classList.remove('selected');
        });
        
        // 添加选中状态到当前模板
        const selectedTemplate = document.querySelector(`[data-template-id="${templateId}"]`);
        if (selectedTemplate) {
            selectedTemplate.classList.add('selected');
            console.log('Template selected in UI:', templateId);
        } else {
            console.log('Template element not found for:', templateId);
        }
        
        this.selectedTemplate = templateId;
        console.log('selectedTemplate set to:', this.selectedTemplate);
        
        // 如果有分析结果，立即生成预览
        if (this.analysisResult || this.analysisResults) {
            console.log('Analysis result available, generating preview');
            this.generateCardPreview();
        } else {
            console.log('No analysis result yet, preview will be generated after analysis');
        }
    }

    // 生成卡片预览
    generateCardPreview() {
        console.log('generateCardPreview called');
        console.log('selectedTemplate:', this.selectedTemplate);
        console.log('analysisResult:', this.analysisResult);
        console.log('uploadedImage:', this.uploadedImage);
        
        if (!this.selectedTemplate) {
            console.log('No template selected');
            return;
        }
        
        if (!this.analysisResult && !this.analysisResults) {
            console.log('No analysis result available');
            return;
        }

        const analysisData = this.analysisResult || this.analysisResults;
        if (!analysisData || !this.uploadedImage) {
            console.log('Missing analysis data or uploaded image');
            console.log('analysisData:', analysisData);
            console.log('uploadedImage:', this.uploadedImage);
            return;
        }

        // 确保数据完整性，添加默认值
        const cardData = {
            image: this.uploadedImage.dataUrl,
            title: this.generateCardTitle(),
            aesthetic: this.getText(analysisData.aesthetic, '这是一幅富有艺术感的作品，展现了独特的美学价值和视觉冲击力。'),
            style: this.getText(analysisData.style, '作品风格独特，具有现代艺术的特征，色彩搭配和谐。'),
            tags: analysisData.tags || ['艺术', '创意', '美学']
        };

        console.log('Generating card with data:', cardData);
        console.log('Card data aesthetic:', cardData.aesthetic);
        console.log('Card data style:', cardData.style);
        
        try {
            const cardHtml = this.cardGenerator.generateCard(this.selectedTemplate, cardData);
            console.log('Generated card HTML:', cardHtml);
            
            const previewContainer = document.querySelector('.card-preview-container');
            if (previewContainer) {
                previewContainer.innerHTML = cardHtml;
                console.log('Card preview updated successfully');
                
                // 显示生成卡片按钮
                const generateBtn = document.getElementById('generateCardBtn');
                if (generateBtn) {
                    generateBtn.style.display = 'block';
                }
            } else {
                console.log('Preview container not found');
            }
        } catch (error) {
            console.error('Error generating card preview:', error);
        }
    }

    // 生成卡片标题
    generateCardTitle() {
        const titles = [
            'AI艺术创作分享',
            'Midjourney作品解读',
            '数字艺术美学探索',
            'AI绘画技巧分享',
            '创意设计灵感',
            '视觉艺术欣赏',
            '美学设计分享',
            'AI创作心得'
        ];
        
        return titles[Math.floor(Math.random() * titles.length)];
    }

    bindEvents() {
        // 文件上传相关事件
        const fileInput = document.getElementById('fileInput');
        const uploadBtn = document.getElementById('uploadBtn');
        const uploadArea = document.getElementById('uploadArea');
        const changeImageBtn = document.getElementById('changeImageBtn');
        const analyzeBtn = document.getElementById('analyzeBtn');

        console.log('绑定上传事件...', { fileInput, uploadBtn, uploadArea });

        if (uploadBtn) {
            uploadBtn.addEventListener('click', (e) => {
                console.log('上传按钮被点击');
                e.preventDefault();
                if (fileInput) {
                    fileInput.click();
                } else {
                    console.error('fileInput 元素未找到');
                }
            });
        } else {
            console.error('uploadBtn 元素未找到');
        }

        if (changeImageBtn) {
            changeImageBtn.addEventListener('click', (e) => {
                console.log('更换图片按钮被点击');
                e.preventDefault();
                if (fileInput) {
                    fileInput.click();
                } else {
                    console.error('fileInput 元素未找到');
                }
            });
        }

        if (fileInput) {
            fileInput.addEventListener('change', (e) => {
                console.log('文件输入变化', e.target.files);
                this.handleFileSelect(e);
            });
        } else {
            console.error('fileInput 元素未找到');
        }
        
        // 拖拽上传
        if (uploadArea) {
            uploadArea.addEventListener('dragover', (e) => this.handleDragOver(e));
            uploadArea.addEventListener('dragleave', (e) => this.handleDragLeave(e));
            uploadArea.addEventListener('drop', (e) => this.handleDrop(e));
        }

        // 分析按钮
        if (analyzeBtn) {
            analyzeBtn.addEventListener('click', () => this.startAnalysis());
        }

        // 模板选择
        const templateCards = document.querySelectorAll('.template-card');
        templateCards.forEach(card => {
            card.addEventListener('click', () => this.selectTemplate(card.dataset.template));
        });

        // 标签页切换
        const tabBtns = document.querySelectorAll('.tab-btn');
        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => this.switchTab(btn.dataset.tab));
        });

        // 导出相关
        const downloadBtn = document.getElementById('downloadBtn');
        const shareBtn = document.getElementById('shareBtn');
        const previewBtn = document.getElementById('previewBtn');
        const generateCardBtn = document.getElementById('generateCardBtn');

        if (downloadBtn) downloadBtn.addEventListener('click', () => this.downloadCard());
        if (shareBtn) shareBtn.addEventListener('click', () => this.shareToXiaohongshu());
        if (previewBtn) previewBtn.addEventListener('click', () => this.previewCard());
        if (generateCardBtn) generateCardBtn.addEventListener('click', () => this.generateCard());

        // 步骤导航
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');

        if (prevBtn) prevBtn.addEventListener('click', () => this.previousStep());
        if (nextBtn) nextBtn.addEventListener('click', () => this.nextStep());

        // 裁剪弹窗事件
        const confirmCropBtn = document.getElementById('confirmCropBtn');
        const cancelCropBtn = document.getElementById('cancelCropBtn');
        if (confirmCropBtn) confirmCropBtn.addEventListener('click', () => this.confirmCrop());
        if (cancelCropBtn) cancelCropBtn.addEventListener('click', () => this.cancelCrop());
    }

    // 文件选择处理
    handleFileSelect(event) {
        const file = event.target.files[0];
        if (file) {
            this.processFile(file);
        }
    }

    // 拖拽处理
    handleDragOver(event) {
        event.preventDefault();
        event.currentTarget.classList.add('dragover');
    }

    handleDragLeave(event) {
        event.currentTarget.classList.remove('dragover');
    }

    handleDrop(event) {
        event.preventDefault();
        event.currentTarget.classList.remove('dragover');
        
        const files = event.dataTransfer.files;
        if (files.length > 0) {
            this.processFile(files[0]);
        }
    }

    // 处理上传的文件
    processFile(file) {
        // 验证文件类型
        if (!file.type.startsWith('image/')) {
            this.showMessage('请选择图片文件！', 'error');
            return;
        }

        // 验证文件大小（10MB限制）
        if (file.size > 10 * 1024 * 1024) {
            this.showMessage('图片文件不能超过10MB！', 'error');
            return;
        }

        // 读取文件并打开裁剪弹窗
        const reader = new FileReader();
        reader.onload = (e) => {
            this.pendingFile = file;
            this.pendingOriginalDataUrl = e.target.result;
            this.openCropModal(e.target.result);
        };
        reader.readAsDataURL(file);
    }

    // 裁剪图片为正方形
    cropImageToSquare(dataUrl, callback) {
        const img = new Image();
        img.onload = () => {
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            
            // 计算正方形尺寸（取较小的边）
            const size = Math.min(img.width, img.height);
            canvas.width = size;
            canvas.height = size;
            
            // 计算裁剪起始位置（居中裁剪）
            const startX = (img.width - size) / 2;
            const startY = (img.height - size) / 2;
            
            // 绘制裁剪后的图片
            ctx.drawImage(img, startX, startY, size, size, 0, 0, size, size);
            
            // 转换为dataURL并回调
            const croppedDataUrl = canvas.toDataURL('image/jpeg', 0.9);
            callback(croppedDataUrl);
        };
        img.src = dataUrl;
    }

    // 打开裁剪弹窗并初始化固定1:1裁剪
    openCropModal(dataUrl) {
        const modal = document.getElementById('cropModal');
        const cropImg = document.getElementById('cropImage');
        if (!modal || !cropImg) return;
        modal.style.display = 'flex';
        cropImg.src = dataUrl;

        // 销毁旧实例
        if (this.cropper && typeof this.cropper.destroy === 'function') {
            this.cropper.destroy();
            this.cropper = null;
        }

        // 初始化 Cropper 固定正方形
        this.cropper = new window.Cropper(cropImg, {
            aspectRatio: 1,
            viewMode: 1,
            autoCropArea: 0.9,
            dragMode: 'move',
            background: false,
            movable: true,
            zoomable: true,
            responsive: true,
        });
    }

    // 确认裁剪，生成正方形图片并更新预览
    confirmCrop() {
        if (!this.cropper) return;
        const canvas = this.cropper.getCroppedCanvas({ width: 1080, height: 1080 });
        const croppedDataUrl = canvas.toDataURL('image/jpeg', 0.9);

        this.uploadedImage = {
            file: this.pendingFile,
            dataUrl: croppedDataUrl,
            originalDataUrl: this.pendingOriginalDataUrl,
            name: this.pendingFile ? this.pendingFile.name : `cropped_${Date.now()}.jpg`
        };

        this.showImagePreview(croppedDataUrl);
        this.closeCropModal();
    }

    // 取消裁剪
    cancelCrop() {
        this.closeCropModal();
    }

    // 关闭裁剪弹窗并清理
    closeCropModal() {
        const modal = document.getElementById('cropModal');
        if (modal) modal.style.display = 'none';
        if (this.cropper && typeof this.cropper.destroy === 'function') {
            this.cropper.destroy();
            this.cropper = null;
        }
    }

    // 显示图片预览
    showImagePreview(dataUrl) {
        const uploadPlaceholder = document.querySelector('.upload-placeholder');
        const uploadPreview = document.getElementById('uploadPreview');
        const previewImage = document.getElementById('previewImage');

        uploadPlaceholder.style.display = 'none';
        uploadPreview.style.display = 'block';
        previewImage.src = dataUrl;

        this.showMessage('图片上传成功！点击"开始分析"继续。', 'success');
    }

    // 开始AI分析
    async startAnalysis() {
        if (!this.uploadedImage) {
            this.showMessage('请先上传图片！', 'error');
            return;
        }

        this.currentStep = 2;
        this.updateStepDisplay();
        
        // 准备完整的图片数据对象传递给分析器
        const imageDataForAnalysis = {
            dataUrl: this.uploadedImage.dataUrl,
            file: this.uploadedImage.file,
            name: this.uploadedImage.name,
            originalDataUrl: this.uploadedImage.originalDataUrl
        };
        
        // 开始AI分析
        const analysisResult = await this.performAIAnalysis(imageDataForAnalysis);
        
        // 显示分析结果
        this.displayAnalysisResults(analysisResult);
        
        // 自动跳转到下一步
        setTimeout(() => {
            this.currentStep = 3;
            this.updateStepDisplay();
        }, 1000);
    }

    // AI分析过程
    async performAIAnalysis(imageData) {
        const analyzer = new ImageAnalyzer();
        const progressRing = document.querySelector('.progress-ring-circle');
        const progressPercentage = document.querySelector('.progress-percentage');
        const progressLabel = document.querySelector('.progress-label');
        
        try {
            // 显示分析进度
            let progress = 0;
            const progressInterval = setInterval(() => {
                progress += Math.random() * 10 + 5;
                if (progress >= 95) progress = 95; // 保持在95%直到分析完成
                
                if (progressRing && progressPercentage && progressLabel) {
                    const circumference = 2 * Math.PI * 52;
                    const offset = circumference - (progress / 100) * circumference;
                    progressRing.style.strokeDasharray = `${circumference} ${circumference}`;
                    progressRing.style.strokeDashoffset = offset;
                    progressPercentage.textContent = Math.round(progress) + '%';
                    progressLabel.textContent = `AI分析中... ${Math.round(progress)}%`;
                }
            }, 200);
            
            // 执行真实的图片分析
            const analysisResult = await analyzer.analyzeImage(imageData);
            // 如果为真实API返回，弹出提示以确认真实调用
            if (analysisResult && analysisResult.source === 'volcano_api') {
                const modelName = analysisResult?.meta?.model || '未知模型';
                this.showMessage(`已调用火山方舟模型（${modelName}）并完成分析`, 'success');
            }
            
            // 完成进度
            clearInterval(progressInterval);
            if (progressRing && progressPercentage && progressLabel) {
                const circumference = 2 * Math.PI * 52;
                progressRing.style.strokeDashoffset = 0;
                progressPercentage.textContent = '100%';
                progressLabel.textContent = '分析完成！';
            }
            
            return {
                aesthetic: analysisResult.aesthetic || '这是一幅富有艺术感的作品，展现了独特的美学价值。',
                style: analysisResult.style || '作品风格独特，具有现代艺术的特征。',
                tags: analysisResult.tags || ['艺术', '创意', '美学'],
                features: analysisResult.features || {},
                confidence: Math.round((analysisResult.confidence || 0.85) * 100),
                source: analysisResult.source || 'simulation',
                meta: analysisResult.meta || null
            };
            
        } catch (error) {
            console.error('AI分析失败:', error);
            // 如果分析失败，回退到模拟结果
            return await this.generateAnalysisResults();
        }
    }

    // 动画进度条
    animateProgress(ring, percentage, startPercent, endPercent, duration) {
        return new Promise(resolve => {
            const startTime = Date.now();
            const circumference = 2 * Math.PI * 52; // 半径52
            
            const animate = () => {
                const elapsed = Date.now() - startTime;
                const progress = Math.min(elapsed / duration, 1);
                const currentPercent = startPercent + (endPercent - startPercent) * progress;
                
                const offset = circumference - (currentPercent / 100) * circumference;
                ring.style.strokeDasharray = `${circumference} ${circumference}`;
                ring.style.strokeDashoffset = offset;
                percentage.textContent = Math.round(currentPercent) + '%';
                
                if (progress < 1) {
                    requestAnimationFrame(animate);
                } else {
                    resolve();
                }
            };
            
            animate();
        });
    }

    // 显示分析结果
    displayAnalysisResults(result) {
        // 更新审美解读
        const aestheticText = document.getElementById('aestheticText');
        if (aestheticText) {
            aestheticText.textContent = this.getText(result.aesthetic, '这是一幅富有艺术感的作品，展现了独特的美学价值。');
        }

        // 更新风格分析
        const styleText = document.getElementById('styleText');
        if (styleText) {
            styleText.textContent = this.getText(result.style, '作品风格独特，具有现代艺术的特征。');
        }

        // 更新智能标签
        const tagsContainer = document.getElementById('tagsContainer');
        if (tagsContainer && result.tags) {
            tagsContainer.innerHTML = '';
            result.tags.forEach(tag => {
                const tagElement = document.createElement('span');
                tagElement.className = 'tag';
                tagElement.textContent = '#' + tag;
                
                // 添加点击事件使标签可选择
                tagElement.addEventListener('click', () => {
                    tagElement.classList.toggle('selected');
                });
                
                tagsContainer.appendChild(tagElement);
            });
        }

        // 更新置信度显示
        const confidenceElement = document.querySelector('.confidence-score');
        if (confidenceElement && result.confidence) {
            confidenceElement.textContent = `AI分析置信度: ${result.confidence}%`;
        }

        // 存储分析结果供后续使用
        this.analysisResult = result;
        this.analysisResults = result;
        
        // 重新绑定编辑功能事件监听器
        this.initEditFunctionality();
        
        // 生成卡片预览
        this.generateCardPreview();
    }

    // 模拟AI生成的分析结果
    async generateAnalysisResults() {
        this.analysisResults = {
            aesthetic: this.generateAestheticAnalysis(),
            style: this.generateStyleAnalysis(),
            tags: this.generateTags()
        };

        // 更新界面显示
        this.updateAnalysisDisplay();
    }

    // 生成审美解读
    generateAestheticAnalysis() {
        const aestheticTemplates = [
            "这幅作品展现了独特的视觉魅力，构图层次分明，色彩搭配和谐统一。画面中的光影处理恰到好处，营造出深邃的空间感丰富层次变化。整体风格既保持了现代感，又不失艺术的经典趣味。",
            "从审美来看，这件作品在色彩运用上极具表现力，冷暖色调的对比创造出强烈的视觉冲击。构图采用了黄金分割的比例，使画面达到了完美的平衡状态。细节处理精致入微，代表了创作者深深的艺术家功底。",
            "这幅画作在视觉表现上富有诗意，色彩的渐变和过渡自然流畅，给人以梦幻般的感受。构图简洁而不简单，通过巧妙的留白处理，让观者的想象空间得到了充分的延展。整体呈现出一种宁静致远的美学境界。"
        ];
        
        return aestheticTemplates[Math.floor(Math.random() * aestheticTemplates.length)];
    }

    // 生成风格分析
    generateStyleAnalysis() {
        const styleTemplates = [
            "这件作品融合了印象派的光影技法和现代数字艺术的表现手法，色彩饱和度适中，笔触感自然。整体风格偏向于浪漫主义，带有一定的超现实色彩，体现了AI绘画在传统艺术基础上的创新突破。",
            "从技法角度分析，这幅作品运用了类似油画的厚涂技法，层次丰富，质感强烈。风格上融合了古典主义的严谨构图和现代艺术的自由表达，形成了独特的视觉语言。色彩运用大胆而不失和谐，展现了数字艺术的无限可能。",
            "这幅画作展现了新古典主义的优雅与现代抽象艺术的自由相结合的特点。线条流畅有力，色彩层次分明，既有传统绘画的扎实基础，又体现了AI创作的独特美学。整体风格清新脱俗，富有现代感。"
        ];
        
        return styleTemplates[Math.floor(Math.random() * styleTemplates.length)];
    }

    // 生成标签
    generateTags() {
        const tagPool = [
            'AI绘画', 'Midjourney', '数字艺术', '人工智能', '创意设计',
            '视觉艺术', '现代艺术', '色彩美学', '构图技巧', '光影效果',
            '艺术创作', '美学欣赏', '设计灵感', '创意分享', '艺术学习',
            '绘画技法', '视觉设计', '艺术风格', '创作心得', '美术欣赏'
        ];
        
        // 随机选择6-10个标签
        const selectedTags = [];
        const tagCount = Math.floor(Math.random() * 5) + 6;
        
        while (selectedTags.length < tagCount) {
            const randomTag = tagPool[Math.floor(Math.random() * tagPool.length)];
            if (!selectedTags.includes(randomTag)) {
                selectedTags.push(randomTag);
            }
        }
        
        return selectedTags;
    }

    // 更新分析结果显示
    updateAnalysisDisplay() {
        // 更新审美解读
        const aestheticText = document.getElementById('aestheticText');
        if (aestheticText) {
            aestheticText.textContent = this.getText(this.analysisResults.aesthetic, '这是一幅富有艺术感的作品，展现了独特的美学价值。');
        }

        // 更新风格分析
        const styleText = document.getElementById('styleText');
        if (styleText) {
            styleText.textContent = this.getText(this.analysisResults.style, '作品风格独特，具有现代艺术的特征。');
        }

        // 更新标签
        const tagsContainer = document.getElementById('tagsContainer');
        if (tagsContainer) {
            tagsContainer.innerHTML = '';
            this.analysisResults.tags.forEach(tag => {
                const tagElement = document.createElement('span');
                tagElement.className = 'tag';
                tagElement.textContent = '#' + tag;
                
                // 添加点击事件使标签可选择
                tagElement.addEventListener('click', () => {
                    tagElement.classList.toggle('selected');
                });
                
                tagsContainer.appendChild(tagElement);
            });
        }
    }

    // 选择模板
    // 生成最终卡片预览
    generateFinalCardPreview() {
        if (!this.uploadedImage || (!this.analysisResults && !this.analysisResult)) {
            return;
        }

        const previewContainer = document.getElementById('finalCardPreview');
        if (!previewContainer) return;

        // 使用CardGenerator生成完整的卡片预览
        const analysisData = this.analysisResults || this.analysisResult;
        const cardData = {
            image: this.uploadedImage.dataUrl,
            title: this.generateCardTitle(),
            aesthetic: analysisData.aesthetic,
            style: analysisData.style,
            tags: analysisData.tags
        };

        const cardHtml = this.cardGenerator.generateCard(this.selectedTemplate || 'retro', cardData);
        previewContainer.innerHTML = cardHtml;

        // 自动跳转到导出步骤
        setTimeout(() => {
            this.currentStep = 4;
            this.updateStepDisplay();
        }, 1000);
    }

    // 创建卡片HTML
    createCardHtml() {
        const template = this.selectedTemplate;
        const image = this.uploadedImage.dataUrl;
        const analysisData = this.analysisResults || this.analysisResult;
        const aesthetic = this.getText(analysisData?.aesthetic, '暂无审美解读');
        const style = this.getText(analysisData?.style, '暂无风格分析');
        const tags = analysisData.tags.slice(0, 5); // 只显示前5个标签
    
        return `
            <div class="xiaohongshu-card card-template">
                <img src="${image}" alt="Generated Card" class="card-image">
                <div class="card-content" style="position:absolute; top:300px; left:0; right:0; height:268px;">
                    <!-- 标题：美学解读 310-322px -->
                    <div style="position:absolute; top:10px; left:30px; right:30px; height:12px; line-height:12px;">
                        <span style="font-size:12px; font-family:'SimHei','Heiti SC','Microsoft YaHei',sans-serif; font-weight:700; color:#2c3e50;">🎨 美学解读</span>
                    </div>

                    <!-- 正文：美学解读 与小标题底边稳定8px间距（标题底22→正文top:30） -->
                    <div class="aesthetic-text" style="position:absolute; top:4px; left:30px; width:260px; height:100px; overflow:hidden;">
                        <span style="font-size:10px; font-family:'PingFang SC','Microsoft YaHei','Segoe UI',sans-serif; font-weight:400; color:#34495e; line-height:1.3 !important; display:block; white-space:pre-wrap; text-indent:0;">${truncatedAesthetic}</span>
                    </div>

                    <!-- 标题：风格特征 440-452px -->
                    <div style="position:absolute; top:140px; left:30px; right:30px; height:12px; line-height:12px;">
                        <span style="font-size:12px; font-family:'SimHei','Heiti SC','Microsoft YaHei',sans-serif; font-weight:700; color:#2c3e50;">✨ 风格特征</span>
                    </div>

                    <!-- 正文：风格特征 与小标题底边稳定8px间距（标题底152→正文top:160） -->
                    <div class="style-text" style="position:absolute; top:134px; left:30px; width:260px; height:100px; overflow:hidden;">
                        <span style="font-size:10px; font-family:'PingFang SC','Microsoft YaHei','Segoe UI',sans-serif; font-weight:400; color:#34495e; line-height:1.3 !important; display:block; white-space:pre-wrap; text-indent:0;">${truncatedStyle}</span>
                    </div>

                    <div class="card-tags" style="
                        display: flex !important;
                        flex-wrap: wrap !important;
                        gap: 8px !important;
                        margin-bottom: 15px !important;
                        margin-top: 20px !important;
                    ">
                        ${tags.map(tag => `
                            <span class="card-tag" style="
                                background: linear-gradient(135deg, #ff6b6b, #ee5a24) !important;
                                color: white !important;
                                padding: 8px 16px !important;
                                border-radius: 20px !important;
                                font-size: 13px !important;
                                font-weight: 500 !important;
                                display: inline-block !important;
                                word-wrap: break-word !important;
                                word-break: break-word !important;
                                overflow-wrap: break-word !important;
                                box-shadow: 0 2px 8px rgba(255, 107, 107, 0.3) !important;
                            ">${tag}</span>
                        `).join('')}
                    </div>
                    <div class="card-footer" style="
                        display: flex !important;
                        justify-content: space-between !important;
                        align-items: center !important;
                        padding-top: 20px !important;
                        margin-top: 20px !important;
                        border-top: 1px solid #eee !important;
                    ">
                        <div class="card-author" style="
                            display: flex !important;
                            align-items: center !important;
                            gap: 10px !important;
                        ">
                            <div class="author-avatar" style="
                                width: 32px !important;
                                height: 32px !important;
                                border-radius: 50% !important;
                                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
                                display: flex !important;
                                align-items: center !important;
                                justify-content: center !important;
                                color: white !important;
                                font-weight: 600 !important;
                                font-size: 14px !important;
                            ">AI</div>
                            <span class="author-name" style="
                                font-size: 14px !important;
                                color: #666 !important;
                                font-weight: 500 !important;
                            ">AI生成器</span>
                        </div>
                        <div class="card-stats" style="
                            display: flex !important;
                            gap: 15px !important;
                            color: #999 !important;
                            font-size: 13px !important;
                        ">
                            <span class="stat-item">❤️ ${Math.floor(Math.random() * 1000) + 100}</span>
                            <span class="stat-item">💬 ${Math.floor(Math.random() * 100) + 10}</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    // 标签页切换
    switchTab(tabName) {
        try {
            // 更新标签页按钮状态
            document.querySelectorAll('.tab-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            
            const targetBtn = document.querySelector(`[data-tab="${tabName}"]`);
            if (targetBtn) {
                targetBtn.classList.add('active');
            }

            // 更新标签页内容
            document.querySelectorAll('.tab-content').forEach(content => {
                content.classList.remove('active');
            });
            
            const targetTab = document.getElementById(`${tabName}-tab`);
            if (targetTab) {
                targetTab.classList.add('active');
            }
        } catch (error) {
            console.error('切换标签页时出错:', error);
        }
    }

    // 下载卡片
    async downloadCard() {
        const cardElement = document.querySelector('.card-template');
        if (!cardElement) {
            this.showMessage('请先生成卡片预览！', 'error');
            return;
        }

        try {
            this.showLoading(true);
            const settings = this.getExportSettings();
            
            // 直接使用备用导出，更稳定可靠
            console.log('开始下载卡片，使用备用导出方案');
            await this.fallbackExport(settings, cardElement);
            
        } catch (error) {
            console.error('下载失败:', error);
            this.showMessage('下载失败，请重试！', 'error');
        } finally {
            this.showLoading(false);
        }
    }

    // 等待图片加载完成
    async waitForImagesToLoad(element) {
        const images = element.querySelectorAll('img');
        const imagePromises = Array.from(images).map(img => {
            return new Promise((resolve) => {
                if (img.complete) {
                    resolve();
                } else {
                    img.onload = () => resolve();
                    img.onerror = () => resolve(); // 即使加载失败也继续
                    // 设置超时，避免无限等待
                    setTimeout(() => resolve(), 5000);
                }
            });
        });
        
        await Promise.all(imagePromises);
        // 额外等待一点时间确保渲染完成
        await new Promise(resolve => setTimeout(resolve, 500));
    }

    // 分享到小红书
    shareToXiaohongshu() {
        // 这里可以集成小红书的分享API或提供分享指导
        const analysisData = this.analysisResults || this.analysisResult;
        const shareText = `刚用AI生成了一幅超棒的数字画作！${analysisData.tags.slice(0, 3).map(tag => '#' + tag).join(' ')} 
        
快来看看我的AI艺术创作心得～`;

        if (navigator.share) {
            navigator.share({
                title: 'AI数字绘画作品分享',
                text: shareText,
                url: window.location.href
            });
        } else {
            // 复制到剪贴板
            navigator.clipboard.writeText(shareText).then(() => {
                this.showMessage('分享文案已复制到剪贴板！可以直接粘贴到小红书～', 'success');
            });
        }
    }

    // 预览卡片
    previewCard() {
        this.generateFinalCardPreview();
        this.showMessage('预览已更新！', 'success');
    }

    // 步骤导航
    nextStep() {
        if (this.currentStep < 4) {
            this.currentStep++;
            this.updateStepDisplay();
            
            // 如果到达第4步，初始化文字自定义功能
            if (this.currentStep === 4) {
                setTimeout(() => {
                    this.initTextCustomization();
                }, 500); // 延迟初始化，确保DOM已更新
            }
        }
    }

    previousStep() {
        if (this.currentStep > 1) {
            this.currentStep--;
            this.updateStepDisplay();
        }
    }

    // 更新步骤显示
    updateStepDisplay() {
        // 更新步骤指示器
        document.querySelectorAll('.step').forEach((step, index) => {
            const stepNumber = index + 1;
            step.classList.remove('active', 'completed');
            
            if (stepNumber === this.currentStep) {
                step.classList.add('active');
            } else if (stepNumber < this.currentStep) {
                step.classList.add('completed');
            }
        });

        // 更新内容显示
        document.querySelectorAll('.step-content').forEach((content, index) => {
            content.classList.remove('active');
            if (index + 1 === this.currentStep) {
                content.classList.add('active');
            }
        });

        // 更新导航按钮
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');

        if (prevBtn) {
            prevBtn.style.display = this.currentStep > 1 ? 'inline-block' : 'none';
        }

        if (nextBtn) {
            nextBtn.style.display = this.currentStep < 4 ? 'inline-block' : 'none';
        }
    }

    // 初始化文字自定义功能
    initTextCustomization() {
        // 只在第4步（导出分享）时初始化文字自定义功能
        if (this.currentStep >= 4 && window.TextCustomization) {
            this.textCustomization = new TextCustomization();
        }
    }

    // 显示消息提示
    showMessage(message, type = 'info') {
        // 创建消息元素
        const messageEl = document.createElement('div');
        messageEl.className = `message message-${type}`;
        messageEl.textContent = message;
        
        // 添加样式
        Object.assign(messageEl.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            padding: '15px 20px',
            borderRadius: '10px',
            color: 'white',
            fontWeight: '500',
            zIndex: '10000',
            transform: 'translateX(100%)',
            transition: 'transform 0.3s ease'
        });

        // 设置背景色
        const colors = {
            success: '#4CAF50',
            error: '#f44336',
            info: '#2196F3',
            warning: '#ff9800'
        };
        messageEl.style.background = colors[type] || colors.info;

        // 添加到页面
        document.body.appendChild(messageEl);

        // 显示动画
        setTimeout(() => {
            messageEl.style.transform = 'translateX(0)';
        }, 100);

        // 自动隐藏
        setTimeout(() => {
            messageEl.style.transform = 'translateX(100%)';
            setTimeout(() => {
                document.body.removeChild(messageEl);
            }, 300);
        }, 3000);
    }

    // 显示加载状态
    showLoading(show = true) {
        const loadingOverlay = document.getElementById('loadingOverlay');
        if (loadingOverlay) {
            loadingOverlay.style.display = show ? 'flex' : 'none';
        }
    }
    // 获取用户选择的导出参数
    getExportSettings() {
        // 固定导出设置，使用高质量的正方形格式
        return {
            width: 1080,
            height: 1080,
            scale: 2,
            quality: 0.9,
            format: 'png'
        };
    }

    // 生成卡片功能
    async generateCard() {
        // 检查是否有卡片预览存在
        const cardElement = document.querySelector('.card-template');
        if (!cardElement) {
            this.showMessage('请先完成图片分析和模板选择！', 'error');
            return;
        }

        try {
            this.showLoading(true);
            
            // 生成最终卡片预览
            this.generateFinalCardPreview();
            
            // 显示成功消息
            this.showMessage('卡片生成成功！可以下载和分享了！', 'success');
            
            // 确保卡片预览已更新
            setTimeout(() => {
                this.showLoading(false);
            }, 500);
            
        } catch (error) {
            console.error('生成卡片失败:', error);
            this.showMessage('生成卡片失败，请重试！', 'error');
            this.showLoading(false);
        }
    }

    // 更新分享到小红书功能
    async shareToXiaohongshu() {
        const cardElement = document.querySelector('.card-template');
        if (!cardElement) {
            this.showMessage('请先生成卡片预览！', 'error');
            return;
        }

        try {
            this.showLoading(true);
            const settings = this.getExportSettings();
            await this.ensureHtml2CanvasLoaded();
            
            // 等待所有图片加载完成
            await this.waitForImagesToLoad(cardElement);
            
            // 生成卡片图片
            const canvas = await html2canvas(cardElement, {
                scale: settings.scale || 2,
                backgroundColor: '#ffffff',
                useCORS: true,
                allowTaint: false,
                scrollX: -window.scrollX,
                scrollY: -window.scrollY,
                logging: false,
                imageTimeout: 15000,
                onclone: (clonedDoc) => {
                    // 确保克隆文档中的图片也能正确显示
                    const clonedImages = clonedDoc.querySelectorAll('img');
                    clonedImages.forEach(img => {
                        if (img.src.startsWith('data:')) {
                            img.style.display = 'block';
                        }
                    });
                }
            });

            // 生成分享文案
            const analysisData = this.analysisResults || this.analysisResult;
            const shareText = `🎨 AI艺术创作分享 🎨

刚用AI生成了一幅超棒的数字画作！
${analysisData.tags.slice(0, 5).map(tag => '#' + tag).join(' ')}

✨ 审美解读：${analysisData.aesthetic.substring(0, 50)}...
🎭 风格分析：${analysisData.style.substring(0, 50)}...

快来看看我的AI艺术创作心得～
#AI绘画 #数字艺术 #创意分享`;

            // 尝试使用Web Share API
            if (navigator.share && navigator.canShare) {
                // 将canvas转换为blob
                canvas.toBlob(async (blob) => {
                    const file = new File([blob], `小红书卡片_${Date.now()}.png`, { type: 'image/png' });
                    
                    try {
                        await navigator.share({
                            title: 'AI数字绘画作品分享',
                            text: shareText,
                            files: [file]
                        });
                        this.showMessage('分享成功！', 'success');
                    } catch (error) {
                        if (error.name !== 'AbortError') {
                            this.fallbackShare(shareText, canvas);
                        }
                    }
                });
            } else {
                this.fallbackShare(shareText, canvas);
            }
            
        } catch (error) {
            console.error('分享失败:', error);
            this.showMessage('分享失败，请重试！', 'error');
        } finally {
            this.showLoading(false);
        }
    }

    // 确保 html2canvas 已加载
    async ensureHtml2CanvasLoaded() {
        // 由于已在HTML中直接引入，直接检查是否可用
        if (window.html2canvas) {
            console.log('html2canvas 已可用');
            return true;
        }
        
        // 如果仍未加载，等待一段时间再检查
        return new Promise((resolve, reject) => {
            let attempts = 0;
            const maxAttempts = 10;
            const checkInterval = setInterval(() => {
                attempts++;
                if (window.html2canvas) {
                    clearInterval(checkInterval);
                    console.log('html2canvas 加载完成');
                    resolve(true);
                } else if (attempts >= maxAttempts) {
                    clearInterval(checkInterval);
                    console.error('html2canvas 加载超时');
                    reject(new Error('html2canvas 库加载超时'));
                }
            }, 100);
        });
    }

    // 备用导出方案：主流程失败时仍尝试生成图片并下载
    async fallbackExport(settings, cardElement) {
        try {
            console.log('执行备用导出方案');
            
            const analysis = this.analysisResults || this.analysisResult || {};
            const data = {
                image: this.uploadedImage?.dataUrl || '',
                title: typeof this.generateCardTitle === 'function' ? this.generateCardTitle() : (analysis.title || 'AI解析'),
                aesthetic: analysis.aesthetic || '',
                style: analysis.style || '',
                tags: analysis.tags || []
            };

            const template = this.selectedTemplate || 'retro';
            const format = settings?.format || 'png';

            console.log('备用导出数据:', { template, format, hasImage: !!data.image });

            // 使用 CardGenerator 兜底导出为图片（返回 dataURL）
            const dataURL = await this.cardGenerator.exportCardAsImage(template, data, format);

            if (!dataURL || typeof dataURL !== 'string' || !dataURL.startsWith('data:image/')) {
                throw new Error('备用导出未生成有效图片');
            }

            console.log('备用导出生成图片成功，开始下载');

            // 创建下载链接
            const link = document.createElement('a');
            const ts = new Date();
            const pad = (n) => String(n).padStart(2, '0');
            const timestamp = `${ts.getFullYear()}${pad(ts.getMonth()+1)}${pad(ts.getDate())}_${pad(ts.getHours())}${pad(ts.getMinutes())}${pad(ts.getSeconds())}`;
            link.download = `小红书卡片_${timestamp}.png`;
            link.href = dataURL;
            
            // 确保链接被添加到DOM中再点击
            document.body.appendChild(link);
            
            // 使用setTimeout确保浏览器有时间处理DOM变化
            setTimeout(() => {
                try {
                    link.click();
                    console.log('下载链接已点击');
                    this.showMessage('卡片下载成功！', 'success');
                } catch (clickError) {
                    console.error('点击下载链接失败:', clickError);
                    this.showMessage('下载失败，请重试！', 'error');
                } finally {
                    // 清理DOM
                    if (document.body.contains(link)) {
                        document.body.removeChild(link);
                    }
                }
            }, 100);
            
        } catch (err) {
            console.error('备用导出失败：', err);
            this.showMessage('下载失败，请稍后重试', 'error');
        }
    }

    // 备用分享方案
    fallbackShare(shareText, canvas) {
        // 复制文案到剪贴板
        navigator.clipboard.writeText(shareText).then(() => {
            // 同时下载图片
            const link = document.createElement('a');
            link.download = `小红书卡片_${Date.now()}.png`;
            link.href = canvas.toDataURL();
            link.click();
            
            this.showMessage('分享文案已复制到剪贴板，图片已下载！\n可以直接粘贴到小红书～', 'success');
        }).catch(() => {
            // 如果复制失败，显示文案供用户手动复制
            this.showShareDialog(shareText, canvas);
        });
    }

    // 显示分享对话框
    showShareDialog(shareText, canvas) {
        const dialog = document.createElement('div');
        dialog.className = 'share-dialog';
        dialog.innerHTML = `
            <div class="share-dialog-content">
                <h3>分享到小红书</h3>
                <p>请复制以下文案并保存图片：</p>
                <textarea readonly>${shareText}</textarea>
                <div class="share-dialog-buttons">
                    <button onclick="this.parentElement.parentElement.parentElement.remove()">关闭</button>
                    <button onclick="
                        const link = document.createElement('a');
                        link.download = '小红书卡片_${Date.now()}.png';
                        link.href = '${canvas.toDataURL()}';
                        link.click();
                    ">下载图片</button>
                </div>
            </div>
        `;
        
        // 添加样式
        Object.assign(dialog.style, {
            position: 'fixed',
            top: '0',
            left: '0',
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0,0,0,0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: '10001'
        });
        
        document.body.appendChild(dialog);
    }

    // 初始化编辑功能
    initEditFunctionality() {
        // 绑定编辑按钮事件
        document.querySelectorAll('.edit-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const type = e.target.dataset.type;
                this.startAnalysisEdit(type);
            });
        });

        // 绑定保存按钮事件
        document.querySelectorAll('.save-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const type = e.target.dataset.type;
                this.saveAnalysisEdit(type);
            });
        });

        // 绑定取消按钮事件
        document.querySelectorAll('.cancel-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const type = e.target.dataset.type;
                this.cancelAnalysisEdit(type);
            });
        });

        // 添加实时监听文本框变化
        ['aesthetic', 'style', 'tags'].forEach(type => {
            const textarea = document.getElementById(`${type}Textarea`);
            if (textarea) {
                textarea.addEventListener('input', () => {
                    this.updateCardPreviewFromTextarea(type);
                });
            }
        });
    }

    // 从文本框实时更新卡片预览
    updateCardPreviewFromTextarea(type) {
        const textarea = document.getElementById(`${type}Textarea`);
        if (!textarea || !this.selectedTemplate) return;

        const newContent = textarea.value.trim();
        
        // 临时更新analysisResults用于预览
        if (!this.analysisResults) {
            this.analysisResults = {};
        }

        if (type === 'tags') {
            this.analysisResults.tags = newContent.split(',').map(tag => tag.trim()).filter(tag => tag);
        } else {
            this.analysisResults[type] = newContent;
        }

        // 实时更新卡片预览
        this.generateCardPreview();
    }

    // 开始编辑分析结果
    startAnalysisEdit(type) {
        console.log('Starting edit for type:', type);
        
        const displayElement = document.getElementById(`${type}Display`);
        const editorElement = document.getElementById(`${type}Editor`);
        const textareaElement = document.getElementById(`${type}Textarea`);

        console.log('Display element:', displayElement);
        console.log('Editor element:', editorElement);
        console.log('Textarea element:', textareaElement);

        if (!displayElement || !editorElement || !textareaElement) {
            console.error('Missing elements for type:', type);
            return;
        }

        // 获取当前内容
        let currentContent = '';
        if (type === 'tags') {
            // 对于标签，从analysisResults中获取并转换为逗号分隔的字符串
            if (this.analysisResults && this.analysisResults.tags) {
                currentContent = this.analysisResults.tags.join(', ');
            }
        } else {
            // 对于审美解读和风格分析，从文本元素获取
            const textElement = document.getElementById(`${type}Text`);
            if (textElement) {
                currentContent = textElement.textContent;
            }
        }

        console.log('Current content:', currentContent);

        // 设置textarea内容
        textareaElement.value = currentContent;

        // 切换显示状态
        displayElement.style.display = 'none';
        editorElement.style.display = 'block';

        // 聚焦到textarea
        textareaElement.focus();
        
        console.log('Edit mode activated for:', type);
    }

    // 保存编辑的分析结果
    saveAnalysisEdit(type) {
        const textareaElement = document.getElementById(`${type}Textarea`);
        if (!textareaElement) return;

        const newContent = textareaElement.value.trim();
        if (!newContent) {
            this.showMessage('内容不能为空', 'error');
            return;
        }

        // 更新analysisResults
        if (!this.analysisResults) {
            this.analysisResults = {};
        }

        if (type === 'tags') {
            // 对于标签，将逗号分隔的字符串转换为数组
            this.analysisResults.tags = newContent.split(',').map(tag => tag.trim()).filter(tag => tag);
            this.updateTagsDisplay();
        } else {
            // 对于审美解读和风格分析，直接更新文本
            this.analysisResults[type] = newContent;
            const textElement = document.getElementById(`${type}Text`);
            if (textElement) {
                textElement.textContent = newContent;
            }
        }

        // 退出编辑模式
        this.exitEditMode(type);

        // 显示成功消息
        this.showMessage('修改已保存');

        // 重新生成卡片预览（如果已经生成过）
        if (this.selectedTemplate) {
            this.generateFinalCardPreview();
        }
    }

    // 取消编辑
    cancelAnalysisEdit(type) {
        this.exitEditMode(type);
    }

    // 退出编辑模式
    exitEditMode(type) {
        const displayElement = document.getElementById(`${type}Display`);
        const editorElement = document.getElementById(`${type}Editor`);

        if (displayElement && editorElement) {
            displayElement.style.display = 'block';
            editorElement.style.display = 'none';
        }
    }

    // 更新标签显示
    updateTagsDisplay() {
        const tagsContainer = document.getElementById('tagsContainer');
        if (!tagsContainer || !this.analysisResults || !this.analysisResults.tags) return;

        tagsContainer.innerHTML = '';
        this.analysisResults.tags.forEach(tag => {
            const tagElement = document.createElement('span');
            tagElement.className = 'tag';
            tagElement.textContent = '#' + tag;
            
            // 添加点击事件使标签可选择
            tagElement.addEventListener('click', () => {
                tagElement.classList.toggle('selected');
            });
            
            tagsContainer.appendChild(tagElement);
        });
    }

    // 显示消息提示
    showMessage(message, type = 'success') {
        // 移除已存在的消息
        const existingMessage = document.querySelector('.edit-message');
        if (existingMessage) {
            existingMessage.remove();
        }

        // 创建新消息
        const messageElement = document.createElement('div');
        messageElement.className = 'edit-message';
        messageElement.textContent = message;
        
        if (type === 'error') {
            messageElement.style.background = '#e74c3c';
        }

        document.body.appendChild(messageElement);

        // 显示动画
        setTimeout(() => {
            messageElement.classList.add('show');
        }, 100);

        // 3秒后自动隐藏
        setTimeout(() => {
            messageElement.classList.remove('show');
            setTimeout(() => {
                if (messageElement.parentNode) {
                    messageElement.remove();
                }
            }, 300);
        }, 3000);
    }
}

// 页面加载完成后初始化应用
document.addEventListener('DOMContentLoaded', () => {
    window.app = new XiaohongshuGenerator();
});

// 添加html2canvas库的CDN引用（如果需要下载功能）
// 由于已在HTML中直接引入html2canvas，移除重复加载代码