// 小红书卡片生成器
class CardGenerator {
    constructor() {
        this.templates = {
            retro: {
                name: '复古怀旧',
                description: '怀旧色调，复古风情',
                style: {
                    backgroundColor: '#f4f1e8',
                    primaryColor: '#8b4513',
                    secondaryColor: '#a0522d',
                    accentColor: '#deb887',
                    borderRadius: '16px',
                    padding: '26px',
                    fontFamily: '"STKaiti", "KaiTi", serif'
                }
            },
            artistic: {
                name: '艺术气息',
                description: '富有艺术感，适合创意作品',
                style: {
                    backgroundColor: '#faf9f7',
                    primaryColor: '#8b4513',
                    secondaryColor: '#5d4037',
                    accentColor: '#f5f5dc',
                    borderRadius: '20px',
                    padding: '28px',
                    fontFamily: '"STKaiti", "KaiTi", serif'
                }
            },
            elegant: {
                name: '优雅经典',
                description: '典雅风格，适合正式场合',
                style: {
                    backgroundColor: '#f8f9fa',
                    primaryColor: '#2c3e50',
                    secondaryColor: '#7f8c8d',
                    accentColor: '#ecf0f1',
                    borderRadius: '12px',
                    padding: '32px',
                    fontFamily: '"Times New Roman", "STSong", serif'
                }
            },
            vibrant: {
                name: '活力青春',
                description: '色彩鲜明，充满活力',
                style: {
                    backgroundColor: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    primaryColor: '#ffffff',
                    secondaryColor: '#f0f0f0',
                    accentColor: 'rgba(255,255,255,0.1)',
                    borderRadius: '24px',
                    padding: '24px',
                    fontFamily: '"PingFang SC", "Helvetica Neue", Arial, sans-serif'
                }
            }
        };

        this.cardSize = {
            width: 320,
            height: 568, // 设置固定高度为568px
            minHeight: 568, // 最小高度
            maxHeight: 568, // 最大高度
            scale: 2
        };
    }

    // 保证 html2canvas 依赖已加载
    async ensureHtml2CanvasLoaded() {
        if (window.html2canvas) return true;
        return new Promise((resolve, reject) => {
            const exist = document.querySelector('script[data-lib="html2canvas"]');
            if (exist) {
                exist.addEventListener('load', () => resolve(true));
                exist.addEventListener('error', () => reject(new Error('html2canvas 加载失败')));
                return;
            }
            const script = document.createElement('script');
            script.src = 'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js';
            script.setAttribute('data-lib', 'html2canvas');
            script.onload = () => resolve(true);
            script.onerror = () => reject(new Error('html2canvas 加载失败'));
            document.head.appendChild(script);
        });
    }

    // 生成卡片
    generateCard(templateId, data) {
        const template = this.templates[templateId];
        if (!template) {
            const defaultId = Object.keys(this.templates)[0] || 'retro';
            console.warn(`模板 ${templateId} 不存在，使用默认模板 ${defaultId}`);
            return this.generateCard(defaultId, data);
        }

        const cardHTML = `
            <div class="xiaohongshu-card card-template template-${templateId}" style="
                width: ${this.cardSize.width}px;
                height: ${this.cardSize.height}px;
                background: ${template.style.backgroundColor};
                border-radius: ${template.style.borderRadius};
                padding: ${template.style.padding};
                font-family: ${template.style.fontFamily};
                position: relative;
                overflow: hidden;
                box-shadow: 0 8px 32px rgba(0,0,0,0.1), 10px 10px 0px rgba(0, 0, 0, 0.08);
                display: flex;
                flex-direction: column;
            ">
                ${this.generateCardHeader(template.style, data)}
                ${this.generateCardImage(template.style, data)}
                ${this.generateCardContent(template.style, data)}
                ${this.generateCardTags(template.style, data)}
                ${this.generateCardFooter(template.style, data)}
            </div>
        `;

        return cardHTML;
    }

    // 生成卡片头部 - 简化版本，不显示用户头像和信息
    generateCardHeader(style, data) {
        return ''; // 返回空字符串，不显示头部
    }

    // 生成卡片图片
    generateCardImage(style, data) {
        if (!data.image) return '';
        const pad = parseInt(style.padding) || 0;
        
        return `
            <div class="card-image" style="
                position: absolute;
                top: 20px; /* 顶部留出20px边，底部保持在300px */
                left: 20px; /* 绝对定位居中，避免百分比在导出时偏移 */
                transform: none;
                width: 280px;
                height: 280px;
                border-radius: 0;
                overflow: hidden;
                margin-bottom: 0;
                background: ${style.accentColor};
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 1;
            ">
                <img src="${data.image}" style="
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                " crossorigin="anonymous" alt="卡片图片" />
            </div>
        `;
    }

    // 生成卡片头部 - 简化版本，不显示用户头像和信息
    generateCardHeader(style, data) {
        return ''; // 返回空字符串，不显示头部
    }

    // 生成卡片内容
    generateCardContent(style, data) {
        console.log('generateCardContent called with:');
        console.log('Style:', style);
        console.log('Data:', data);
        console.log('Data aesthetic:', data.aesthetic);
        console.log('Data style:', data.style);
        console.log('Data tags:', data.tags);
        
        // 确保文本内容完整显示，处理对象类型的数据
        let aestheticText = '';
        let styleText = '';
        
        if (typeof data.aesthetic === 'string') {
            aestheticText = data.aesthetic;
        } else if (typeof data.aesthetic === 'object' && data.aesthetic !== null) {
            aestheticText = data.aesthetic.description || data.aesthetic.text || '这是一幅富有艺术感的作品，展现了独特的美学价值。';
        } else {
            aestheticText = '这是一幅富有艺术感的作品，展现了独特的美学价值。';
        }
        
        if (typeof data.style === 'string') {
            styleText = data.style;
        } else if (typeof data.style === 'object' && data.style !== null) {
            styleText = data.style.description || data.style.text || data.style.primary || '作品风格独特，具有现代艺术的特征。';
        } else {
            styleText = '作品风格独特，具有现代艺术的特征。';
        }
        
        console.log('Final aestheticText:', aestheticText);
        console.log('Final styleText:', styleText);

        // 不进行自动截断，采用固定区域裁切的版式要求
        const truncatedAesthetic = aestheticText;
        const truncatedStyle = styleText;
        
        const tags = data.tags || ['艺术', '创意', '美学'];
        
        // 计算白色底膜位置：卡片高度568px - 底膜高度248px - 底边距20px + 向下移动20px = 320px
        const pad = parseInt(style.padding) || 0;
        const contentTop = 320 - pad; // 白色底膜顶部位置（向下移动20px）
        
        // 按用户要求进行绝对定位：卡片尺寸 320x568，内容区域按坐标定位
        // 注意：.card-content 在 CSS 中已定位到卡片 300px 顶部
        const content = `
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
            </div>
        `;
        
        console.log('Final card content:', content);
        return content;
    }

    // 生成卡片标签 - 简化版本，不显示标签
    generateCardTags(style, data) {
        return ''; // 返回空字符串，不显示标签
    }

    // 生成卡片页脚 - 简化版本，不显示点赞等统计信息
    generateCardFooter(style, data) {
        return ''; // 返回空字符串，不显示页脚
    }

    // 生成卡片预览
    generateCardPreview(templateId, data) {
        const cardHTML = this.generateCard(templateId, data);
        return `
            <div class="card-preview" style="
                transform: scale(0.5);
                transform-origin: top left;
                margin-bottom: 20px;
            ">
                ${cardHTML}
            </div>
        `;
    }

    // 导出为图片（更稳健的多重回退方案）
    async exportCardAsImage(templateId, data, format = 'png') {
        // 兜底确保依赖与字体加载
        try {
            await this.ensureHtml2CanvasLoaded();
            console.log('html2canvas 库已加载');
        } catch (e) {
            console.warn('html2canvas 加载失败，尝试继续:', e);
        }

        if (document.fonts && typeof document.fonts.ready?.then === 'function') {
            try { await document.fonts.ready; } catch (e) { console.warn('字体加载等待失败，继续', e); }
        }

        const cardHTML = this.generateCard(templateId, data);
        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = cardHTML;
        tempDiv.style.cssText = 'position:fixed;left:-99999px;top:0;opacity:1;pointer-events:none;transform:none;width:320px;height:568px;';
        document.body.appendChild(tempDiv);

        const element = tempDiv.firstElementChild;
        
        // 确保元素有正确的尺寸
        if (element) {
            element.style.width = '320px';
            element.style.height = '568px';
            element.style.position = 'relative';
            element.style.display = 'block';
        }

        // 等待图片加载并转换为base64（避免CORS问题）
        const waitImages = async (root) => {
            const imgs = root.querySelectorAll('img');
            const tasks = Array.from(imgs).map(async (img, i) => {
                return new Promise((resolve) => {
                    if (img.complete && img.src.startsWith('data:')) {
                        return resolve();
                    }
                    
                    // 将图片转换为base64以避免CORS问题
                    const convertToBase64 = () => {
                        try {
                            const canvas = document.createElement('canvas');
                            const ctx = canvas.getContext('2d');
                            canvas.width = img.naturalWidth || img.width || 300;
                            canvas.height = img.naturalHeight || img.height || 300;
                            
                            // 创建一个新的Image对象来加载图片
                            const tempImg = new Image();
                            tempImg.crossOrigin = 'anonymous';
                            tempImg.onload = () => {
                                try {
                                    ctx.drawImage(tempImg, 0, 0);
                                    const dataURL = canvas.toDataURL('image/png');
                                    img.src = dataURL;
                                    resolve();
                                } catch (e) {
                                    console.warn('图片转换base64失败:', e);
                                    resolve();
                                }
                            };
                            tempImg.onerror = () => {
                                console.warn('图片加载失败:', img.src);
                                resolve();
                            };
                            tempImg.src = img.src;
                        } catch (e) {
                            console.warn('图片处理异常:', e);
                            resolve();
                        }
                    };
                    
                    if (img.complete) {
                        convertToBase64();
                    } else {
                        img.onload = convertToBase64;
                        img.onerror = () => resolve();
                        setTimeout(() => resolve(), 15000);
                    }
                });
            });
            try { 
                await Promise.all(tasks); 
            } catch (e) { 
                console.warn('等待图片加载异常', e); 
            }
        };

        await waitImages(element);

        const baseOptions = {
            scale: (this.cardSize && this.cardSize.scale) ? this.cardSize.scale : 2,
            useCORS: false,  // 禁用CORS，因为我们已经转换为base64
            allowTaint: true,  // 允许污染画布
            backgroundColor: '#ffffff',
            width: 320,  // 明确设置画布宽度
            height: 568, // 明确设置画布高度
            x: 0,        // 从左上角开始
            y: 0,        // 从左上角开始
            logging: false,
            imageTimeout: 15000,
            scrollX: 0,
            scrollY: 0,
            removeContainer: true,
            // 修正导出时的文本遮挡/截断：解除克隆文档中的 overflow/line-clamp
            onclone: (clonedDoc) => {
                try {
                    // 确保克隆的卡片元素有正确的尺寸
                    const cardElement = clonedDoc.querySelector('.xiaohongshu-card, .card-template');
                    if (cardElement) {
                        cardElement.style.width = '320px';
                        cardElement.style.height = '568px';
                        cardElement.style.position = 'relative';
                        cardElement.style.display = 'block';
                        cardElement.style.overflow = 'visible';
                    }

                    // 确保卡片图片在克隆文档中保持顶部20px、底部300px
                    const imgWrapper = clonedDoc.querySelector('.card-image');
                    if (imgWrapper) {
                        imgWrapper.style.position = 'absolute';
                        imgWrapper.style.top = '20px';
                        imgWrapper.style.left = '20px';
                        imgWrapper.style.width = '280px';
                        imgWrapper.style.height = '280px';
                        imgWrapper.style.transform = 'none';
                    }
                    
                    const content = clonedDoc.querySelector('.card-content');
                    if (content) {
                        // 仅移除可能影响渲染的 line-clamp，保留固定高度与overflow以维持版式
                        content.querySelectorAll('span').forEach(s => {
                            s.style.display = 'block';
                            s.style.whiteSpace = 'pre-wrap';
                            s.style.textOverflow = 'clip';
                            try { s.style.setProperty('-webkit-line-clamp', 'unset'); } catch {}
                            try { s.style.setProperty('-webkit-box-orient', 'unset'); } catch {}
                        });
                    }
                } catch (e) {
                    console.warn('onclone 文本样式修正失败，跳过', e);
                }
            }
        };

        const tryRender = async (opts) => {
            if (typeof html2canvas === 'undefined') {
                throw new Error('html2canvas 库未加载');
            }
            return await html2canvas(element, opts);
        };

        let canvas;
        try {
            // 首选：启用 FO 渲染以更好保留文本布局
            canvas = await tryRender({ ...baseOptions, foreignObjectRendering: true });
        } catch (e1) {
            console.warn('首次渲染失败，禁用 foreignObjectRendering 重试', e1);
            try {
                canvas = await tryRender({ ...baseOptions, foreignObjectRendering: false });
            } catch (e2) {
                console.warn('二次渲染失败，尝试直接渲染页面中的卡片元素', e2);
                // 最后回退：渲染页面现有的卡片DOM
                const live = document.querySelector('.card-template');
                if (live) {
                    await waitImages(live);
                    try {
                        canvas = await html2canvas(live, { ...baseOptions, foreignObjectRendering: true });
                    } catch (e3) {
                        document.body.removeChild(tempDiv);
                        const err = (e3 instanceof Event) ? new Error('html2canvas渲染失败: 资源加载或渲染异常') : e3;
                        throw err;
                    }
                } else {
                    document.body.removeChild(tempDiv);
                    const err = (e2 instanceof Event) ? new Error('html2canvas渲染失败: 资源加载或渲染异常') : e2;
                    throw err;
                }
            }
        }

        // 清理并返回数据URL
        document.body.removeChild(tempDiv);
        const mime = (format === 'jpg' || format === 'jpeg') ? 'image/jpeg' : 'image/png';
        const quality = mime === 'image/jpeg' ? 0.92 : undefined;
        const dataURL = quality !== undefined ? canvas.toDataURL(mime, quality) : canvas.toDataURL(mime);
        console.log('图片转换完成，dataURL长度:', dataURL.length);
        return dataURL;
    }

    // 下载卡片
    downloadCard(dataURL, filename = 'xiaohongshu-card') {
        const link = document.createElement('a');
        link.download = `${filename}.png`;
        link.href = dataURL;
        link.click();
    }

    // 获取模板列表
    getTemplateList() {
        return Object.keys(this.templates).map(id => ({
            id: id,
            name: this.templates[id].name,
            description: this.templates[id].description,
            preview: this.generateTemplatePreview(id)
        }));
    }

    // 生成模板预览
    generateTemplatePreview(templateId) {
        const style = this.templates[templateId].style;
        return `
            <div class="template-preview" style="
                width: 60px;
                height: 80px;
                background: ${style.backgroundColor};
                border-radius: 8px;
                padding: 8px;
                position: relative;
                border: 2px solid ${style.accentColor};
            ">
                <div style="
                    width: 100%;
                    height: 12px;
                    background: ${style.primaryColor};
                    border-radius: 2px;
                    margin-bottom: 4px;
                    opacity: 0.8;
                "></div>
                <div style="
                    width: 80%;
                    height: 8px;
                    background: ${style.secondaryColor};
                    border-radius: 2px;
                    margin-bottom: 4px;
                    opacity: 0.6;
                "></div>
                <div style="
                    width: 100%;
                    height: 20px;
                    background: ${style.accentColor};
                    border-radius: 4px;
                    margin-bottom: 4px;
                "></div>
                <div style="
                    display: flex;
                    gap: 2px;
                    margin-bottom: 4px;
                ">
                    <div style="
                        width: 12px;
                        height: 8px;
                        background: ${style.primaryColor};
                        border-radius: 4px;
                        opacity: 0.8;
                    "></div>
                    <div style="
                        width: 18px;
                        height: 8px;
                        background: ${style.primaryColor};
                        border-radius: 4px;
                        opacity: 0.8;
                    "></div>
                </div>
                <div class="template-name" style="
                    position: absolute;
                    bottom: 4px;
                    left: 50%;
                    transform: translateX(-50%);
                    font-size: 8px;
                    color: ${style.primaryColor};
                    font-weight: 600;
                ">${this.templates[templateId].name}</div>
            </div>
        `;
    }

    // 自定义卡片样式
    customizeCard(templateId, customStyles) {
        const template = { ...this.templates[templateId] };
        template.style = { ...template.style, ...customStyles };
        return template;
    }

    // 批量生成卡片
    async generateMultipleCards(data, templateIds = null) {
        const templates = templateIds || Object.keys(this.templates);
        const cards = [];

        for (const templateId of templates) {
            try {
                const cardData = await this.exportCardAsImage(templateId, data);
                cards.push({
                    templateId,
                    templateName: this.templates[templateId].name,
                    data: cardData
                });
            } catch (error) {
                console.error(`生成模板 ${templateId} 失败:`, error);
            }
        }

        return cards;
    }
}

// 导出模块
window.CardGenerator = CardGenerator;