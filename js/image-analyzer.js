// AI图片分析模块
class ImageAnalyzer {
    constructor() {
        // 初始化火山方舟API
        this.volcanoAPI = new VolcanoAPI();
        this.useRealAPI = true; // 是否使用真实API
        
        this.analysisTemplates = {
            // 审美分析模板
            aesthetic: [
                {
                    keywords: ['风景', '自然', '山水', '天空', '云朵'],
                    template: "这幅风景作品展现了大自然的壮美与宁静。构图采用了经典的三分法则，天空与地面的比例恰到好处，营造出开阔的视觉感受。色彩层次丰富，从前景到远景的过渡自然流畅，光影的处理更是为画面增添了诗意的氛围。整体给人以心旷神怡的美感体验。"
                },
                {
                    keywords: ['人物', '肖像', '面部', '表情', '眼神'],
                    template: "这幅人物作品在肖像表现上极具感染力。面部表情的刻画细腻入微，眼神中透露出丰富的情感层次。光影的运用恰到好处，既突出了人物的立体感，又营造了温暖的氛围。色彩搭配和谐统一，整体呈现出一种优雅而深邃的美学品质。"
                },
                {
                    keywords: ['抽象', '几何', '线条', '形状', '图案'],
                    template: "这件抽象作品在视觉表现上富有现代感和创新性。几何形状的组合巧妙而富有节奏感，线条的运用流畅有力，展现了独特的艺术语言。色彩的对比强烈而不失和谐，整体构图平衡稳定，体现了抽象艺术的精髓和魅力。"
                },
                {
                    keywords: ['建筑', '城市', '街道', '房屋', '桥梁'],
                    template: "这幅建筑作品展现了人文与艺术的完美结合。建筑线条的处理精准而富有韵律感，透视关系准确，空间层次分明。光影的变化为建筑增添了生动的表情，色彩的运用既保持了建筑的真实感，又增强了艺术的表现力。"
                },
                {
                    keywords: ['花卉', '植物', '花朵', '叶子', '花园'],
                    template: "这幅花卉作品充满了生机与活力。花朵的形态刻画精美，色彩饱满而富有层次感。构图疏密有致，既突出了主体花卉的美丽，又营造了整体的和谐氛围。细节处理精致入微，展现了自然之美的无穷魅力。"
                }
            ],
            
            // 风格分析模板
            style: [
                {
                    keywords: ['印象派', '光影', '色彩', '笔触'],
                    template: "这件作品明显受到印象派风格的影响，色彩运用大胆而富有表现力。笔触感自然流畅，光影变化丰富，营造出强烈的视觉冲击力。整体风格既保持了印象派的经典特征，又融入了现代数字艺术的创新元素。"
                },
                {
                    keywords: ['现实主义', '写实', '细节', '质感'],
                    template: "这幅作品采用了现实主义的表现手法，细节刻画精准细腻，质感表现真实可信。色彩还原度高，光影处理自然，整体呈现出强烈的真实感和立体感。体现了艺术家扎实的基本功和对现实的深刻观察。"
                },
                {
                    keywords: ['超现实', '梦幻', '想象', '奇幻'],
                    template: "这件作品展现了超现实主义的独特魅力，想象力丰富，创意新颖。色彩搭配大胆而富有想象力，构图打破常规，营造出梦幻般的视觉效果。整体风格既有超现实的奇幻色彩，又保持了艺术的美感和协调性。"
                },
                {
                    keywords: ['极简', '简约', '几何', '纯色'],
                    template: "这幅作品体现了极简主义的美学理念，构图简洁而不简单，色彩纯净统一。通过精简的元素和纯粹的形式语言，达到了'少即是多'的艺术效果。整体风格清新脱俗，富有现代感和时尚气息。"
                },
                {
                    keywords: ['古典', '传统', '优雅', '庄重'],
                    template: "这件作品融合了古典艺术的优雅与现代技法的精湛。构图严谨而富有古典美感，色彩搭配典雅庄重。整体风格既保持了传统艺术的传统艺术，又体现了现代创作的技术优势，呈现出独特的艺术魅力。"
                }
            ]
        };

        this.tagCategories = {
            style: ['印象派', '现实主义', '抽象派', '超现实', '极简主义', '古典主义', '现代艺术', '数字艺术'],
            subject: ['风景画', '人物画', '静物画', '抽象画', '建筑画', '花卉画', '动物画', '城市风光'],
            color: ['暖色调', '冷色调', '高饱和', '低饱和', '单色调', '彩色', '黑白', '渐变色'],
            mood: ['宁静', '活力', '神秘', '浪漫', '忧郁', '欢快', '庄重', '梦幻'],
            technique: ['厚涂', '薄涂', '写实', '写意', '细腻', '粗犷', '精细', '简约'],
            theme: ['自然', '人文', '科幻', '奇幻', '日常', '情感', '哲学', '美学']
        };
    }

    // 主要分析方法 - 集成真实API和模拟分析
    async analyzeImage(imageData) {
        this.showLoadingState();
        try {
            // 如果启用真实API且有图片文件，使用火山方舟API
            if (this.useRealAPI && imageData.file) {
                console.log('使用火山方舟API进行图片分析...');
                const apiResult = await this.volcanoAPI.analyzeImage(imageData.file);
                
                if (apiResult && apiResult.success) {
                    // 将API结果转换为标准格式
                    const analysisResult = await this.formatAPIResult(apiResult.data, imageData);
                    // 传递调用来源与元信息，便于UI显示真实模型调用状态
                    analysisResult.source = analysisResult.source || 'volcano_api';
                    analysisResult.meta = apiResult.meta || null;
                    console.log('火山方舟API分析完成:', analysisResult);
                    return analysisResult;
                } else {
                    console.warn('API分析失败，回退到模拟分析:', apiResult.error);
                    // 回退到模拟分析
                    return await this.simulateAnalysis(imageData);
                }
            } else {
                // 使用模拟分析
                console.log('使用模拟分析...');
                return await this.simulateAnalysis(imageData);
            }
        } catch (error) {
            console.error('图片分析过程中出错:', error);
            // 出错时回退到模拟分析
            return await this.simulateAnalysis(imageData);
        } finally {
            this.hideLoadingState();
        }
    }
    
    // 格式化API结果为标准分析格式
    async formatAPIResult(apiData, imageData) {
        try {
            const features = await this.extractImageFeatures(imageData);
            
            return {
                features: features,
                aesthetic: {
                    description: apiData.aestheticValue || apiData.overallDescription || '这是一幅富有艺术感染力的作品。',
                    score: this.calculateAestheticScore(apiData),
                    highlights: this.extractHighlights(apiData.mainContent || apiData.overallDescription)
                },
                style: {
                    primary: this.extractPrimaryStyle(apiData.artisticStyle || apiData.overallDescription),
                    description: apiData.artisticStyle || '作品展现了独特的艺术风格。',
                    confidence: 0.85
                },
                tags: this.combineTagsFromAPI(apiData.suggestedTags, features),
                emotions: this.extractEmotions(apiData.emotionalExpression || apiData.overallDescription),
                composition: (imageData.canvas && imageData.canvas.getContext)
                    ? this.analyzeComposition(imageData.canvas.getContext('2d', { willReadFrequently: true }), imageData.canvas)
                    : { aspectRatio: 1, goldenRatio: { x: 0.618, y: 0.618 }, centerWeight: 0.5, symmetry: { horizontal: 0.5, vertical: 0.5 } },
                colors: features.dominantColors,
                rawAPIResponse: apiData // 保存原始API响应
            };
        } catch (error) {
            console.error('格式化API结果时出错:', error);
            // 返回默认结果
            return {
                features: {},
                aesthetic: {
                    description: '这是一幅富有艺术感的作品，展现了独特的美学价值。',
                    score: 75,
                    highlights: ['视觉效果佳', '艺术感强']
                },
                style: {
                    primary: '现代艺术',
                    description: '作品风格独特，具有现代艺术的特征。',
                    confidence: 0.85
                },
                tags: ['艺术', '创意', '美学'],
                emotions: ['平静'],
                composition: {},
                colors: []
            };
        }
    }
    
    // 计算美学评分
    calculateAestheticScore(apiData) {
        let score = 75; // 基础分数
        
        // 根据描述内容的丰富程度调整分数
        const content = (apiData.overallDescription || '').toLowerCase();
        
        if (content.includes('精美') || content.includes('优秀') || content.includes('杰出')) score += 10;
        if (content.includes('和谐') || content.includes('平衡') || content.includes('协调')) score += 5;
        if (content.includes('创新') || content.includes('独特') || content.includes('原创')) score += 8;
        if (content.includes('色彩丰富') || content.includes('层次分明')) score += 5;
        
        return Math.min(score, 95); // 最高95分
    }
    
    // 提取亮点
    extractHighlights(description) {
        const highlights = [];
        const content = description || '';
        
        if (content.includes('构图') || content.includes('布局')) highlights.push('构图精妙');
        if (content.includes('色彩') || content.includes('颜色')) highlights.push('色彩和谐');
        if (content.includes('光影') || content.includes('明暗')) highlights.push('光影效果');
        if (content.includes('细节') || content.includes('精细')) highlights.push('细节丰富');
        if (content.includes('情感') || content.includes('表达')) highlights.push('情感表达');
        
        return highlights.length > 0 ? highlights : ['视觉效果佳', '艺术感强'];
    }
    
    // 提取主要风格
    extractPrimaryStyle(styleDescription) {
        const content = (styleDescription || '').toLowerCase();
        
        if (content.includes('印象派') || content.includes('印象主义')) return '印象派';
        if (content.includes('现实主义') || content.includes('写实')) return '现实主义';
        if (content.includes('抽象') || content.includes('抽象派')) return '抽象艺术';
        if (content.includes('超现实') || content.includes('梦幻')) return '超现实主义';
        if (content.includes('极简') || content.includes('简约')) return '极简主义';
        if (content.includes('古典') || content.includes('传统')) return '古典风格';
        if (content.includes('现代') || content.includes('当代')) return '现代艺术';
        if (content.includes('卡通') || content.includes('动漫')) return '卡通风格';
        
        return '现代艺术'; // 默认风格
    }
    
    // 合并API标签和特征标签
    combineTagsFromAPI(apiTags, features) {
        const allTags = [...(apiTags || [])];
        
        // 添加基于图片特征的标签
        if (features.brightness > 0.7) allTags.push('明亮');
        if (features.brightness < 0.3) allTags.push('深沉');
        if (features.contrast > 0.6) allTags.push('对比强烈');
        if (features.complexity > 0.7) allTags.push('细节丰富');
        
        // 去重并限制数量
        return [...new Set(allTags)].slice(0, 12);
    }
    
    // 提取情感
    extractEmotions(emotionDescription) {
        const emotions = [];
        const content = (emotionDescription || '').toLowerCase();
        
        if (content.includes('温暖') || content.includes('温馨')) emotions.push('温暖');
        if (content.includes('宁静') || content.includes('平静')) emotions.push('宁静');
        if (content.includes('活力') || content.includes('生机')) emotions.push('活力');
        if (content.includes('优雅') || content.includes('典雅')) emotions.push('优雅');
        if (content.includes('神秘') || content.includes('深邃')) emotions.push('神秘');
        if (content.includes('浪漫') || content.includes('梦幻')) emotions.push('浪漫');
        
        return emotions.length > 0 ? emotions : ['美感', '艺术感'];
    }
    
    // 模拟分析方法（原有逻辑）
    async simulateAnalysis(imageData) {
        try {
            // 模拟API延迟
            await new Promise(resolve => setTimeout(resolve, 1500 + Math.random() * 1000));
            
            const features = await this.extractImageFeatures(imageData);
            
            return {
                features: features,
                aesthetic: this.generateAestheticAnalysis(features),
                style: this.generateStyleAnalysis(features),
                tags: this.generateSmartTags(features),
                emotions: this.detectEmotions(features),
                composition: (imageData.canvas && imageData.canvas.getContext)
                    ? this.analyzeComposition(imageData.canvas.getContext('2d', { willReadFrequently: true }), imageData.canvas)
                    : { aspectRatio: 1, goldenRatio: { x: 0.618, y: 0.618 }, centerWeight: 0.5, symmetry: { horizontal: 0.5, vertical: 0.5 } },
                colors: features.dominantColors
            };
        } catch (error) {
            console.error('模拟分析失败:', error);
            return this.getErrorFallback();
        }
    }
    
    // 检测情感（用于模拟分析）
    detectEmotions(features) {
        const emotions = [];
        
        // 基于颜色检测情感
        if (features.dominantColors) {
            features.dominantColors.forEach(color => {
                const emotion = this.getColorEmotion(color);
                if (emotion && !emotions.includes(emotion)) {
                    emotions.push(emotion);
                }
            });
        }
        
        // 基于亮度检测情感
        if (features.brightness > 0.7) emotions.push('明快');
        if (features.brightness < 0.3) emotions.push('深沉');
        
        return emotions.slice(0, 4);
    }

    // 提取图片特征（模拟）
    async extractImageFeatures(imageData) {
        return new Promise((resolve, reject) => {
            try {
                const img = new Image();
                img.onload = () => {
                    try {
                        const canvas = document.createElement('canvas');
                const ctx = canvas.getContext('2d', { willReadFrequently: true });
                if (!ctx) {
                    console.warn('无法获取Canvas上下文，返回默认特征');
                    resolve(this.getDefaultFeatures());
                    return;
                }
                        
                        canvas.width = img.width;
                        canvas.height = img.height;
                        ctx.drawImage(img, 0, 0);

                        // 分析图片特征
                        const features = {
                            dimensions: { width: img.width, height: img.height },
                            dominantColors: this.extractDominantColors(ctx, canvas),
                            brightness: this.calculateBrightness(ctx, canvas),
                            contrast: this.calculateContrast(ctx, canvas),
                            complexity: this.calculateComplexity(ctx, canvas),
                            composition: this.analyzeComposition(ctx, canvas),
                            subjects: this.detectSubjects(imageData),
                            style: this.detectStyle(imageData)
                        };

                        resolve(features);
                    } catch (canvasError) {
                        console.error('Canvas处理错误:', canvasError);
                        resolve(this.getDefaultFeatures());
                    }
                };
                
                img.onerror = (error) => {
                    console.error('图片加载错误:', error);
                    resolve(this.getDefaultFeatures());
                };
                
                // 根据imageData的类型设置图片源
                if (typeof imageData === 'string') {
                    img.src = imageData;
                } else if (imageData && imageData.dataUrl) {
                    img.src = imageData.dataUrl;
                } else {
                    console.error('无效的图片数据格式:', imageData);
                    resolve(this.getDefaultFeatures());
                }
            } catch (error) {
                console.error('extractImageFeatures错误:', error);
                resolve(this.getDefaultFeatures());
            }
        });
    }

    // 获取默认特征
    getDefaultFeatures() {
        return {
            dimensions: { width: 512, height: 512 },
            dominantColors: ['#666666', '#999999', '#cccccc'],
            brightness: 0.5,
            contrast: 0.5,
            complexity: 0.5,
            composition: { centerWeight: 0.5, symmetry: 0.5 },
            subjects: ['未知主题'],
            style: '现代风格'
        };
    }

    // 提取主要颜色
    extractDominantColors(ctx, canvas) {
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;
        const colorMap = new Map();

        // 采样分析（每10个像素采样一次以提高性能）
        for (let i = 0; i < data.length; i += 40) {
            const r = data[i];
            const g = data[i + 1];
            const b = data[i + 2];
            
            // 将颜色量化到较少的色彩空间
            const quantizedR = Math.floor(r / 32) * 32;
            const quantizedG = Math.floor(g / 32) * 32;
            const quantizedB = Math.floor(b / 32) * 32;
            
            const colorKey = `${quantizedR},${quantizedG},${quantizedB}`;
            colorMap.set(colorKey, (colorMap.get(colorKey) || 0) + 1);
        }

        // 获取最常见的颜色
        const sortedColors = Array.from(colorMap.entries())
            .sort((a, b) => b[1] - a[1])
            .slice(0, 5)
            .map(([color]) => {
                const [r, g, b] = color.split(',').map(Number);
                return { r, g, b, hex: this.rgbToHex(r, g, b) };
            });

        return sortedColors;
    }

    // RGB转十六进制
    rgbToHex(r, g, b) {
        return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
    }

    // 计算亮度
    calculateBrightness(ctx, canvas) {
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;
        let totalBrightness = 0;
        let pixelCount = 0;

        for (let i = 0; i < data.length; i += 4) {
            const r = data[i];
            const g = data[i + 1];
            const b = data[i + 2];
            
            // 使用感知亮度公式
            const brightness = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
            totalBrightness += brightness;
            pixelCount++;
        }

        return totalBrightness / pixelCount;
    }

    // 计算对比度
    calculateContrast(ctx, canvas) {
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;
        const brightnesses = [];

        for (let i = 0; i < data.length; i += 4) {
            const r = data[i];
            const g = data[i + 1];
            const b = data[i + 2];
            const brightness = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
            brightnesses.push(brightness);
        }

        // 计算标准差作为对比度指标
        const mean = brightnesses.reduce((sum, b) => sum + b, 0) / brightnesses.length;
        const variance = brightnesses.reduce((sum, b) => sum + Math.pow(b - mean, 2), 0) / brightnesses.length;
        
        return Math.sqrt(variance);
    }

    // 计算复杂度
    calculateComplexity(ctx, canvas) {
        // 使用边缘检测来估算复杂度
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;
        let edgeCount = 0;

        for (let y = 1; y < canvas.height - 1; y++) {
            for (let x = 1; x < canvas.width - 1; x++) {
                const idx = (y * canvas.width + x) * 4;
                const current = data[idx];
                const right = data[idx + 4];
                const bottom = data[idx + canvas.width * 4];

                if (Math.abs(current - right) > 30 || Math.abs(current - bottom) > 30) {
                    edgeCount++;
                }
            }
        }

        return edgeCount / (canvas.width * canvas.height);
    }

    // 分析构图
    analyzeComposition(ctx, canvas) {
        if (!ctx || !canvas) {
            return { aspectRatio: 1, goldenRatio: { x: 0.618, y: 0.618 }, centerWeight: 0.5, symmetry: { horizontal: 0.5, vertical: 0.5 } };
        }
        const width = canvas.width || 1;
        const height = canvas.height || 1;
        
        // 分析黄金分割点附近的内容
        const goldenRatioX = width * 0.618;
        const goldenRatioY = height * 0.618;
        
        return {
            aspectRatio: width / height,
            goldenRatio: {
                x: goldenRatioX / width,
                y: goldenRatioY / height
            },
            centerWeight: this.calculateCenterWeight(ctx, canvas),
            symmetry: this.calculateSymmetry(ctx, canvas)
        };
    }

    // 计算中心权重
    calculateCenterWeight(ctx, canvas) {
        if (!ctx || !canvas) return 0.5;
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        const radius = Math.min(canvas.width, canvas.height) / 4;
        let imageData;
        try {
            imageData = ctx.getImageData(centerX - radius, centerY - radius, radius * 2, radius * 2);
        } catch (e) {
            console.warn('getImageData失败，返回默认中心权重:', e);
            return 0.5;
        }
        const data = imageData.data;
        
        let totalIntensity = 0;
        for (let i = 0; i < data.length; i += 4) {
            const intensity = (data[i] + data[i + 1] + data[i + 2]) / 3;
            totalIntensity += intensity;
        }
        
        return totalIntensity / (data.length / 4) / 255;
    }

    // 计算对称性
    calculateSymmetry(ctx, canvas) {
        if (!ctx || !canvas) return { horizontal: 0.5, vertical: 0.5 };
        let imageData;
        try {
            imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        } catch (e) {
            console.warn('getImageData失败，返回默认对称性:', e);
            return { horizontal: 0.5, vertical: 0.5 };
        }
        const data = imageData.data;
        
        let horizontalSymmetry = 0;
        let verticalSymmetry = 0;
        
        // 计算水平对称性
        for (let y = 0; y < canvas.height; y++) {
            for (let x = 0; x < canvas.width / 2; x++) {
                const leftIdx = (y * canvas.width + x) * 4;
                const rightIdx = (y * canvas.width + (canvas.width - 1 - x)) * 4;
                
                const leftIntensity = (data[leftIdx] + data[leftIdx + 1] + data[leftIdx + 2]) / 3;
                const rightIntensity = (data[rightIdx] + data[rightIdx + 1] + data[rightIdx + 2]) / 3;
                
                horizontalSymmetry += Math.abs(leftIntensity - rightIntensity);
            }
        }
        
        // 计算垂直对称性
        for (let x = 0; x < canvas.width; x++) {
            for (let y = 0; y < canvas.height / 2; y++) {
                const topIdx = (y * canvas.width + x) * 4;
                const bottomIdx = ((canvas.height - 1 - y) * canvas.width + x) * 4;
                
                const topIntensity = (data[topIdx] + data[topIdx + 1] + data[topIdx + 2]) / 3;
                const bottomIntensity = (data[bottomIdx] + data[bottomIdx + 1] + data[bottomIdx + 2]) / 3;
                
                verticalSymmetry += Math.abs(topIntensity - bottomIntensity);
            }
        }
        
        return {
            horizontal: 1 - (horizontalSymmetry / (canvas.width * canvas.height / 2) / 255),
            vertical: 1 - (verticalSymmetry / (canvas.width * canvas.height / 2) / 255)
        };
    }

    // 检测主题内容（模拟）
    detectSubjects(imageData) {
        // 这里可以集成真实的AI图像识别API
        // 目前使用随机模拟
        const subjects = ['风景', '人物', '建筑', '花卉', '抽象', '动物', '静物'];
        const detectedSubjects = [];
        
        // 随机选择1-3个主题
        const count = Math.floor(Math.random() * 3) + 1;
        for (let i = 0; i < count; i++) {
            const subject = subjects[Math.floor(Math.random() * subjects.length)];
            if (!detectedSubjects.includes(subject)) {
                detectedSubjects.push(subject);
            }
        }
        
        return detectedSubjects;
    }

    // 检测艺术风格（模拟）
    detectStyle(imageData) {
        const styles = ['印象派', '现实主义', '抽象派', '超现实', '极简主义', '古典主义'];
        return styles[Math.floor(Math.random() * styles.length)];
    }

    // 生成审美分析
    generateAestheticAnalysis(features) {
        // 根据图片特征选择合适的模板
        const subjects = features.subjects;
        let selectedTemplate = this.analysisTemplates.aesthetic[0]; // 默认模板

        for (const template of this.analysisTemplates.aesthetic) {
            for (const keyword of template.keywords) {
                if (subjects.some(subject => subject.includes(keyword))) {
                    selectedTemplate = template;
                    break;
                }
            }
        }

        // 根据特征调整分析内容
        let analysis = selectedTemplate.template;
        
        // 根据亮度调整描述
        if (features.brightness > 0.7) {
            analysis += " 画面整体明亮通透，给人以积极向上的感受。";
        } else if (features.brightness < 0.3) {
            analysis += " 画面色调偏暗，营造出深沉神秘氛围。";
        }

        // 根据对比度调整描述
        if (features.contrast > 0.3) {
            analysis += " 强烈的明暗对比增强了画面的戏剧性效果。";
        }

        return analysis;
    }

    // 生成风格分析
    generateStyleAnalysis(features) {
        const detectedStyle = features.style;
        let selectedTemplate = this.analysisTemplates.style[0]; // 默认模板

        for (const template of this.analysisTemplates.style) {
            if (template.keywords.some(keyword => detectedStyle.includes(keyword))) {
                selectedTemplate = template;
                break;
            }
        }

        let analysis = selectedTemplate.template;

        // 根据复杂度调整描述
        if (features.complexity > 0.1) {
            analysis += " 画面细节丰富，层次变化多样，展现了精湛的创作技巧。";
        } else {
            analysis += " 画面简洁明了，体现了'大道至简'的艺术理念。";
        }

        return analysis;
    }

    // 生成智能标签
    generateSmartTags(features) {
        // 使用专门的标签生成器
        const tagGenerator = new TagGenerator();
        const analysisResult = {
            features: features,
            aesthetic: this.generateAestheticAnalysis(features),
            style: this.generateStyleAnalysis(features)
        };
        
        return tagGenerator.generateSmartTags(analysisResult, 12);
    }

    // 获取颜色情感映射
    getColorEmotion(color) {
        const emotions = {
            red: ['热情', '活力', '激情'],
            blue: ['宁静', '深邃', '理性'],
            green: ['自然', '和谐', '生机'],
            yellow: ['明亮', '欢快', '温暖'],
            purple: ['神秘', '优雅', '浪漫'],
            orange: ['活泼', '温暖', '创意'],
            pink: ['温柔', '浪漫', '甜美'],
            brown: ['稳重', '自然', '朴实'],
            gray: ['中性', '平衡', '现代'],
            black: ['神秘', '优雅', '力量'],
            white: ['纯净', '简洁', '清新']
        };

        // 简单的颜色分类逻辑
        const { r, g, b } = color;
        if (r > g && r > b) return emotions.red;
        if (b > r && b > g) return emotions.blue;
        if (g > r && g > b) return emotions.green;
        if (r > 200 && g > 200 && b < 100) return emotions.yellow;
        
        return emotions.gray;
    }

    // 显示加载状态
    showLoadingState() {
        const loadingElement = document.querySelector('.analysis-loading');
        if (loadingElement) {
            loadingElement.style.display = 'block';
        }
    }

    // 隐藏加载状态
    hideLoadingState() {
        const loadingElement = document.querySelector('.analysis-loading');
        if (loadingElement) {
            loadingElement.style.display = 'none';
        }
    }

    // 将文件转换为base64
    async fileToBase64(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => {
                // 移除data:image/...;base64,前缀
                const base64 = reader.result.split(',')[1];
                resolve(base64);
            };
            reader.onerror = reject;
            reader.readAsDataURL(file);
        });
    }

    // 格式化API结果（简化版本）
    formatAPIResult(apiResult) {
        return {
            aesthetic: apiResult.aestheticValue || apiResult.overallDescription || '这是一幅富有艺术感染力的作品。',
            style: apiResult.artisticStyle || '作品展现了独特的艺术风格。',
            tags: apiResult.suggestedTags || ['艺术作品', '视觉设计', '创意表达'],
            confidence: 0.85,
            source: 'volcano_api'
        };
    }

    // 错误回退方案
    getErrorFallback() {
        return {
            features: {},
            aesthetic: {
                description: '图片分析遇到问题，但这仍然是一幅值得欣赏的作品。',
                score: 70,
                highlights: ['视觉效果', '艺术价值']
            },
            style: {
                primary: '现代艺术',
                description: '作品具有独特的视觉表现力和艺术价值。',
                confidence: 0.5
            },
            tags: ['艺术作品', '视觉艺术', '创意设计'],
            emotions: ['平静', '美感'],
            composition: {},
            colors: [],
            confidence: 0.5,
            source: 'error_fallback'
        };
    }
}

// 导出模块
window.ImageAnalyzer = ImageAnalyzer;