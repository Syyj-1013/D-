// 智能标签生成器
class TagGenerator {
    constructor() {
        // 标签数据库
        this.tagDatabase = {
            // 艺术风格标签
            artStyles: {
                '印象派': ['莫奈风格', '光影艺术', '色彩印象', '户外写生', '自然光线'],
                '现实主义': ['写实绘画', '细节刻画', '真实质感', '生活场景', '人文关怀'],
                '抽象派': ['抽象艺术', '几何构成', '色彩表现', '形式美学', '现代艺术'],
                '超现实': ['梦幻世界', '想象空间', '超现实主义', '奇幻色彩', '创意无限'],
                '极简主义': ['简约美学', '极简设计', '纯净色彩', '几何美学', '现代简约'],
                '古典主义': ['古典美学', '传统艺术', '优雅气质', '历史韵味', '文艺复兴']
            },

            // 主题内容标签
            subjects: {
                '风景': ['自然风光', '山水画', '田园风光', '城市景观', '海景', '森林', '日出日落', '四季美景'],
                '人物': ['人物肖像', '表情艺术', '人文摄影', '情感表达', '生活写真', '艺术人像'],
                '建筑': ['建筑艺术', '城市建筑', '古典建筑', '现代建筑', '建筑美学', '空间艺术'],
                '花卉': ['花卉艺术', '植物绘画', '花园美景', '自然生机', '色彩斑斓', '生命力'],
                '抽象': ['抽象表现', '色彩构成', '几何图形', '艺术创作', '视觉艺术', '现代设计'],
                '动物': ['动物世界', '生物艺术', '自然生态', '动物肖像', '野生动物', '宠物艺术'],
                '静物': ['静物画', '物品组合', '光影静物', '质感表现', '生活美学', '艺术摆拍']
            },

            // 色彩情感标签
            colorMoods: {
                '暖色调': ['温暖色彩', '暖色系', '温馨感', '活力色彩', '阳光色调'],
                '冷色调': ['冷色系', '清新色彩', '宁静色调', '理性色彩', '深邃感'],
                '高饱和': ['鲜艳色彩', '饱和色调', '强烈对比', '视觉冲击', '色彩张力'],
                '低饱和': ['柔和色彩', '淡雅色调', '温和色系', '舒适色彩', '和谐统一'],
                '单色调': ['单色艺术', '黑白艺术', '素描风格', '简约色彩', '经典色调'],
                '彩色': ['多彩世界', '色彩丰富', '彩色艺术', '绚烂色彩', '色彩盛宴'],
                '渐变色': ['渐变艺术', '色彩过渡', '渐变美学', '色彩层次', '流动色彩']
            },

            // 情感氛围标签
            emotions: {
                '宁静': ['宁静致远', '平和心境', '静谧美好', '内心平静', '禅意美学'],
                '活力': ['充满活力', '生机勃勃', '青春活力', '动感十足', '能量满满'],
                '神秘': ['神秘色彩', '未知探索', '神秘主义', '深邃内涵', '神秘美学'],
                '浪漫': ['浪漫情怀', '温馨浪漫', '爱情色彩', '浪漫主义', '情感表达'],
                '忧郁': ['忧郁美学', '深沉情感', '内省思考', '情感深度', '艺术忧郁'],
                '欢快': ['欢快心情', '快乐色彩', '轻松愉悦', '积极向上', '阳光心态'],
                '庄重': ['庄重典雅', '严肃美学', '正式感', '权威感', '经典庄重'],
                '梦幻': ['梦幻色彩', '童话世界', '奇幻美学', '想象空间', '梦境艺术']
            },

            // 技法特征标签
            techniques: {
                '厚涂': ['厚涂技法', '油画质感', '立体感强', '笔触明显', '材质丰富'],
                '薄涂': ['薄涂技法', '透明感', '轻盈质感', '细腻表现', '水彩效果'],
                '写实': ['写实技法', '真实还原', '细节精准', '质感逼真', '技法精湛'],
                '写意': ['写意风格', '意境表达', '简约表现', '神韵传达', '东方美学'],
                '细腻': ['细腻表现', '精细刻画', '细节丰富', '工艺精湛', '匠心独运'],
                '粗犷': ['粗犷风格', '豪放表现', '大胆笔触', '力量感', '原始美感'],
                '精细': ['精细工艺', '细致入微', '完美细节', '精工细作', '艺术精品'],
                '简约': ['简约风格', '简洁美学', '极简表现', '纯粹艺术', '简约之美']
            },

            // 流行标签
            trending: [
                'AI绘画', 'Midjourney', 'AIGC', '人工智能艺术', '数字艺术',
                '创意设计', '视觉艺术', '艺术创作', '设计灵感', '美学分享',
                '艺术欣赏', '创作过程', '艺术学习', '设计思维', '创意表达',
                '艺术教程', '绘画技巧', '色彩搭配', '构图美学', '艺术理论'
            ],

            // 小红书热门标签
            xiaohongshuHot: [
                '今日分享', '干货分享', '学习笔记', '创作灵感', '美学日记',
                '艺术打卡', '每日一画', '创意无限', '美好生活', '艺术生活',
                '设计师日常', '创作记录', '灵感收集', '美学修养', '艺术熏陶',
                '创意思维', '视觉盛宴', '美的发现', '艺术之美', '创作分享'
            ]
        };

        // 情感词汇映射
        this.emotionKeywords = {
            positive: ['美丽', '精彩', '优秀', '完美', '惊艳', '震撼', '绝美', '治愈'],
            negative: ['深沉', '忧郁', '神秘', '沉重', '压抑', '黑暗', '冷峻', '严肃'],
            neutral: ['平静', '和谐', '平衡', '稳定', '中性', '客观', '理性', '冷静']
        };
    }

    // 生成智能标签
    generateSmartTags(analysisResult, maxTags = 15) {
        const tags = new Set();

        try {
            // 1. 基于检测到的主题生成标签
            if (analysisResult.features && analysisResult.features.subjects) {
                analysisResult.features.subjects.forEach(subject => {
                    this.addSubjectTags(tags, subject);
                });
            }

            // 2. 基于艺术风格生成标签
            if (analysisResult.features && analysisResult.features.style) {
                this.addStyleTags(tags, analysisResult.features.style);
            }

            // 3. 基于色彩特征生成标签
            if (analysisResult.features && analysisResult.features.dominantColors) {
                this.addColorTags(tags, analysisResult.features);
            }

            // 4. 基于情感分析生成标签
            this.addEmotionTags(tags, analysisResult.aesthetic, analysisResult.style);

            // 5. 基于技法特征生成标签
            this.addTechniqueTags(tags, analysisResult.features);

            // 6. 添加流行标签
            this.addTrendingTags(tags);

            // 7. 添加小红书热门标签
            this.addXiaohongshuTags(tags);

            // 转换为数组并限制数量
            const tagArray = Array.from(tags);
            return this.prioritizeTags(tagArray, maxTags);

        } catch (error) {
            console.error('标签生成失败:', error);
            return this.getDefaultTags();
        }
    }

    // 添加主题相关标签
    addSubjectTags(tags, subject) {
        Object.keys(this.tagDatabase.subjects).forEach(key => {
            if (subject.includes(key) || key.includes(subject)) {
                // 添加主题标签
                tags.add(key);
                // 添加相关标签
                const relatedTags = this.tagDatabase.subjects[key];
                relatedTags.slice(0, 3).forEach(tag => tags.add(tag));
            }
        });
    }

    // 添加风格相关标签
    addStyleTags(tags, style) {
        Object.keys(this.tagDatabase.artStyles).forEach(key => {
            if (style.includes(key) || key.includes(style)) {
                tags.add(key);
                const styleTags = this.tagDatabase.artStyles[key];
                styleTags.slice(0, 2).forEach(tag => tags.add(tag));
            }
        });
    }

    // 添加色彩相关标签
    addColorTags(tags, features) {
        if (!features.dominantColors || features.dominantColors.length === 0) return;

        const colors = features.dominantColors;
        const avgBrightness = features.brightness || 0.5;
        const avgSaturation = this.calculateAverageSaturation(colors);

        // 根据亮度添加标签
        if (avgBrightness > 0.7) {
            this.tagDatabase.colorMoods['暖色调'].slice(0, 2).forEach(tag => tags.add(tag));
        } else if (avgBrightness < 0.3) {
            this.tagDatabase.colorMoods['冷色调'].slice(0, 2).forEach(tag => tags.add(tag));
        }

        // 根据饱和度添加标签
        if (avgSaturation > 0.7) {
            this.tagDatabase.colorMoods['高饱和'].slice(0, 2).forEach(tag => tags.add(tag));
        } else if (avgSaturation < 0.3) {
            this.tagDatabase.colorMoods['低饱和'].slice(0, 2).forEach(tag => tags.add(tag));
        }

        // 根据色彩数量判断
        if (colors.length <= 2) {
            this.tagDatabase.colorMoods['单色调'].slice(0, 1).forEach(tag => tags.add(tag));
        } else {
            this.tagDatabase.colorMoods['彩色'].slice(0, 1).forEach(tag => tags.add(tag));
        }
    }

    // 添加情感相关标签
    addEmotionTags(tags, aesthetic, style) {
        const combinedText = (aesthetic + ' ' + style).toLowerCase();

        Object.keys(this.tagDatabase.emotions).forEach(emotion => {
            const emotionWords = this.emotionKeywords.positive.concat(
                this.emotionKeywords.negative,
                this.emotionKeywords.neutral
            );

            // 检查文本中是否包含情感关键词
            if (emotionWords.some(word => combinedText.includes(word.toLowerCase()))) {
                if (combinedText.includes(emotion)) {
                    tags.add(emotion);
                    this.tagDatabase.emotions[emotion].slice(0, 1).forEach(tag => tags.add(tag));
                }
            }
        });

        // 基于文本情感分析添加标签
        if (combinedText.includes('美') || combinedText.includes('优雅') || combinedText.includes('和谐')) {
            tags.add('美学艺术');
            tags.add('视觉享受');
        }

        if (combinedText.includes('强烈') || combinedText.includes('对比') || combinedText.includes('冲击')) {
            tags.add('视觉冲击');
            tags.add('强烈对比');
        }
    }

    // 添加技法相关标签
    addTechniqueTags(tags, features) {
        if (!features) return;

        // 根据复杂度判断技法
        if (features.complexity > 0.1) {
            this.tagDatabase.techniques['细腻'].slice(0, 2).forEach(tag => tags.add(tag));
        } else {
            this.tagDatabase.techniques['简约'].slice(0, 2).forEach(tag => tags.add(tag));
        }

        // 根据对比度判断风格
        if (features.contrast > 0.3) {
            this.tagDatabase.techniques['粗犷'].slice(0, 1).forEach(tag => tags.add(tag));
        } else {
            this.tagDatabase.techniques['写意'].slice(0, 1).forEach(tag => tags.add(tag));
        }
    }

    // 添加流行标签
    addTrendingTags(tags) {
        // 随机选择3-5个流行标签
        const count = Math.floor(Math.random() * 3) + 3;
        const shuffled = this.shuffleArray([...this.tagDatabase.trending]);
        shuffled.slice(0, count).forEach(tag => tags.add(tag));
    }

    // 添加小红书热门标签
    addXiaohongshuTags(tags) {
        // 随机选择2-3个小红书热门标签
        const count = Math.floor(Math.random() * 2) + 2;
        const shuffled = this.shuffleArray([...this.tagDatabase.xiaohongshuHot]);
        shuffled.slice(0, count).forEach(tag => tags.add(tag));
    }

    // 标签优先级排序
    prioritizeTags(tags, maxTags) {
        // 定义标签权重
        const weights = {
            // 高权重标签
            'AI绘画': 10, 'Midjourney': 10, '数字艺术': 9,
            '创意设计': 8, '视觉艺术': 8, '美学分享': 8,
            '今日分享': 7, '干货分享': 7, '创作灵感': 7,
            
            // 中权重标签
            '印象派': 6, '现实主义': 6, '抽象派': 6,
            '风景画': 5, '人物画': 5, '建筑艺术': 5,
            
            // 默认权重
            default: 3
        };

        // 计算标签权重并排序
        const weightedTags = tags.map(tag => ({
            tag,
            weight: weights[tag] || weights.default + Math.random() // 添加随机因子
        })).sort((a, b) => b.weight - a.weight);

        // 返回前N个标签
        return weightedTags.slice(0, maxTags).map(item => item.tag);
    }

    // 计算平均饱和度
    calculateAverageSaturation(colors) {
        if (!colors || colors.length === 0) return 0.5;

        const saturations = colors.map(color => {
            const { r, g, b } = color;
            const max = Math.max(r, g, b) / 255;
            const min = Math.min(r, g, b) / 255;
            return max === 0 ? 0 : (max - min) / max;
        });

        return saturations.reduce((sum, s) => sum + s, 0) / saturations.length;
    }

    // 数组随机排序
    shuffleArray(array) {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }

    // 获取默认标签（备用）
    getDefaultTags() {
        return [
            'AI绘画', 'Midjourney', '数字艺术', '创意设计', '视觉艺术',
            '美学分享', '今日分享', '创作灵感', '艺术欣赏', '设计思维',
            '创意表达', '美好生活', '艺术生活', '视觉盛宴', '美的发现'
        ];
    }

    // 生成标签组合建议
    generateTagCombinations(tags, maxCombinations = 3) {
        const combinations = [];
        
        // 组合1: 风格 + 主题 + 情感
        const styleTag = tags.find(tag => 
            Object.keys(this.tagDatabase.artStyles).some(style => tag.includes(style))
        );
        const subjectTag = tags.find(tag => 
            Object.keys(this.tagDatabase.subjects).some(subject => tag.includes(subject))
        );
        const emotionTag = tags.find(tag => 
            Object.keys(this.tagDatabase.emotions).some(emotion => tag.includes(emotion))
        );

        if (styleTag && subjectTag && emotionTag) {
            combinations.push([styleTag, subjectTag, emotionTag]);
        }

        // 组合2: 技法 + 色彩 + 流行
        const techniqueTag = tags.find(tag => 
            Object.keys(this.tagDatabase.techniques).some(technique => tag.includes(technique))
        );
        const colorTag = tags.find(tag => 
            Object.keys(this.tagDatabase.colorMoods).some(color => tag.includes(color))
        );
        const trendingTag = tags.find(tag => 
            this.tagDatabase.trending.includes(tag)
        );

        if (techniqueTag && colorTag && trendingTag) {
            combinations.push([techniqueTag, colorTag, trendingTag]);
        }

        // 组合3: 小红书热门组合
        const xiaohongshuTags = tags.filter(tag => 
            this.tagDatabase.xiaohongshuHot.includes(tag)
        ).slice(0, 3);

        if (xiaohongshuTags.length >= 2) {
            combinations.push(xiaohongshuTags);
        }

        return combinations.slice(0, maxCombinations);
    }
}

// 导出模块
window.TagGenerator = TagGenerator;