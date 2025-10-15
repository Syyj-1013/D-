// 火山方舟API调用模块
class VolcanoAPI {
    constructor() {
        this.config = new APIConfig();
        this.volcanoConfig = this.config.getVolcanoConfig();
        this.requestConfig = this.config.getRequestConfig();
        this._inFlight = false; // 简单并发保护，防止重复点击导致并发请求
    }
    
    // 将图片读取为 DataURL（保留原始 MIME 类型）
    imageToBase64(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => {
                // 直接返回完整的 dataURL（例如 data:image/png;base64,...），避免错误的 JPEG 前缀
                const dataUrl = reader.result;
                resolve(dataUrl);
            };
            reader.onerror = reject;
            reader.readAsDataURL(file);
        });
    }
    
    // 上传图片到火山方舟存储服务
    async uploadImageToVolcano(imageBase64) {
        try {
            console.log('开始上传图片到火山方舟存储服务...');
            
            // 模拟文件ID生成，因为实际的火山方舟存储API可能需要不同的实现
            // 在实际使用中，这里应该调用真实的文件上传API
            const fileId = `file_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
            console.log('生成文件ID:', fileId);
            
            // 暂时返回模拟的文件ID，实际项目中需要实现真实的上传逻辑
            return fileId;

        } catch (error) {
            console.error('图片上传失败:', error);
            throw error;
        }
    }
    
    // 分析图片（带防幻觉与JSON结构化输出）
    async analyzeImage(imageFile, customPrompt = null) {
        try {
            console.log('开始分析图片...');
            
            // 将图片读取为 dataURL（包含正确的MIME，例如 image/png 或 image/jpeg）
            const dataUrl = await this.imageToBase64(imageFile);
            console.log('图片读取为DataURL完成');

            // 构建分析请求（加入system防幻觉约束与JSON输出要求）
            const requestBody = {
                // Ark 支持以模型名或推理 Endpoint ID 作为 model 字段
                model: this.volcanoConfig.model,
                messages: [
                    {
                        role: "system",
                        content: [
                            {
                                type: "text",
                                text: "你是严格的视觉分析助手。仅依据图像可见信息作答，禁止臆测与外部常识。请以结构化 JSON 输出，键包含：aesthetic_summary、style、tags、emotions、color_palette、confidence、evidence。要求：\n- aesthetic_summary：140-180字中文，围绕色调/明度/对比/纹理/笔触/光影/构图/空间层次等具体要素进行审美解读，避免空泛词。\n- style：80-120字中文，概括风格流派、技法与形式特征。\n- tags：5-8个中文短词；emotions：2-3个中文词；color_palette：5个十六进制色；confidence：0.60-0.95；evidence：3-5条，以画面要素为依据的短语。\n仅输出严格 JSON，不要任何额外文本。"
                            }
                        ]
                    },
                    {
                        role: "user",
                        content: [
                            {
                                type: "image_url",
                                image_url: { url: dataUrl, detail: "auto" }
                            },
                            {
                                type: "text",
                                text: customPrompt || this.getDefaultPrompt()
                            }
                        ]
                    }
                ],
                max_tokens: this.volcanoConfig.maxTokens,
                temperature: this.volcanoConfig.temperature,
                // 如果方舟支持JSON强制格式，该字段能提升命中率；不支持时后端会忽略
                response_format: { type: "json_object" }
            };

            console.log('发送API请求:', JSON.stringify(requestBody, null, 2));

            // 发送分析请求
            const response = await this.makeAPIRequest('/chat/completions', requestBody);
            
            if (response && response.choices && response.choices.length > 0) {
                const content = response.choices[0].message?.content ?? '';
                console.log('API响应成功，原始内容:', content);

                // 优先尝试解析为JSON；失败则回退到文本解析
                let parsed;
                try {
                    parsed = this.safeJSONParse(content);
                } catch (e) {
                    console.warn('JSON解析失败，回退到文本解析:', e);
                }

                let data;
                if (parsed && typeof parsed === 'object') {
                    data = this.normalizeJSONResult(parsed);
                } else {
                    data = this.parseAnalysisResult(content);
                }

                return { 
                    success: true, 
                    data,
                    meta: {
                        provider: 'volcano_ark',
                        model: this.volcanoConfig.model,
                        id: response.id || null,
                        usage: response.usage || null
                    }
                };
            } else {
                throw new Error('API响应格式不正确');
            }

        } catch (error) {
            console.error('图片分析失败:', error);
            return { success: false, error: error?.message || String(error) };
        }
    }

    // 获取默认提示词
    getDefaultPrompt() {
        return `请面向中文卡片生成两段精炼文本：\n- 美学解读（映射到 aesthetic_summary）：140-180字，以色调、明度、对比、纹理、笔触、光影、构图与空间层次等可见要素进行具体描述；避免空话、避免重复名词。\n- 风格特征（映射到 style）：80-120字，概括风格流派与技法特征，可提及“印象派/超现实/装饰艺术/数字绘画”等，但需以画面证据为依据。\n输出严格 JSON（aesthetic_summary、style、tags、emotions、color_palette、confidence、evidence），不要任何额外文本。`;
    }

    // 发送API请求
    async delay(ms) { return new Promise(r => setTimeout(r, ms)); }

    async makeAPIRequest(endpoint, data) {
        const url = `${this.volcanoConfig.baseURL}${endpoint}`;
        const headers = this.config.buildHeaders();
        const body = JSON.stringify(data);

        // 防止并发：如已有请求在进行，等待其完成（最长等待6秒）
        let waitCycles = 0;
        while (this._inFlight && waitCycles < 12) { // 12 * 500ms = 6s
            await this.delay(500);
            waitCycles++;
        }

        let attempt = 0;
        const maxRetries = 3;
        this._inFlight = true;
        try {
            while (true) {
                console.log(`发送请求到: ${url} (attempt ${attempt + 1}/${maxRetries + 1})`);
                const response = await fetch(url, { method: 'POST', headers, body });
                const status = response.status;
                console.log('响应状态:', status, response.statusText);

                if (response.ok) {
                    const result = await response.json();
                    console.log('API响应:', result);
                    return result;
                }

                // 解析错误详情
                let errorDetail = '';
                try {
                    const errJson = await response.json();
                    errorDetail = (errJson?.error?.message || JSON.stringify(errJson));
                } catch (_) {
                    try { errorDetail = await response.text(); } catch (_) { errorDetail = ''; }
                }
                console.error('API错误响应:', errorDetail);

                // 针对 429/5xx 做重试，带指数退避与随机抖动
                if ((status === 429 || (status >= 500 && status < 600)) && attempt < maxRetries) {
                    const retryAfter = response.headers.get('retry-after');
                    const baseDelay = retryAfter ? parseInt(retryAfter, 10) * 1000 : 800 * Math.pow(2, attempt);
                    const jitter = Math.floor(Math.random() * 250);
                    const waitMs = Math.min(6000, baseDelay + jitter);
                    console.warn(`请求失败(${status})，${waitMs}ms后重试...`);
                    attempt++;
                    await this.delay(waitMs);
                    continue;
                }

                throw new Error(`API请求失败: ${status} ${response.statusText} | ${errorDetail}`);
            }
        } finally {
            this._inFlight = false;
        }
    }

    // 尝试安全解析JSON（支持被包裹在代码块中的情况）
    safeJSONParse(text) {
        const trimmed = (text || '').trim();
        // 去除可能的Markdown代码块包裹
        const cleaned = trimmed.replace(/^```json\n?|\n?```$/g, '');
        return JSON.parse(cleaned);
    }

    // 归一化JSON结果到内部标准字段
    normalizeJSONResult(json) {
        return {
            overallDescription: json.aesthetic_summary || json.description || '',
            artisticStyle: json.style || '',
            suggestedTags: Array.isArray(json.tags) ? json.tags : [],
            emotionalExpression: Array.isArray(json.emotions) ? json.emotions.join('、') : '',
            mainContent: json.subject_main || '',
            colorPalette: Array.isArray(json.color_palette) ? json.color_palette : [],
            compositionNotes: json.composition_notes || '',
            evidence: Array.isArray(json.evidence) ? json.evidence : [],
            confidence: typeof json.confidence === 'number' ? json.confidence : 0.85,
            raw: json
        };
    }

    // 解析分析结果
    parseAnalysisResult(analysisText) {
        try {
            console.log('开始解析分析结果...');
            
            // 提取美学描述（主要内容描述部分）
            const aestheticMatch = analysisText.match(/\*\*1\.\s*主要内容描述\*\*([\s\S]*?)(?=\*\*2\.|$)/);
            const aesthetic = aestheticMatch ? aestheticMatch[1].trim().replace(/^-\s*/gm, '').trim() : '暂无美学描述';

            // 提取风格描述（艺术风格分析部分）
            const styleMatch = analysisText.match(/\*\*2\.\s*艺术风格分析\*\*([\s\S]*?)(?=\*\*3\.|$)/);
            const style = styleMatch ? styleMatch[1].trim().replace(/^-\s*/gm, '').trim() : '暂无风格描述';

            // 提取标签（推荐标签部分）
            const tagsMatch = analysisText.match(/\*\*6\.\s*推荐标签\*\*([\s\S]*?)$/);
            let tags = [];
            if (tagsMatch) {
                const tagsText = tagsMatch[1].trim();
                // 提取标签关键词
                const tagMatches = tagsText.match(/[#\s]*([^\s#,，、]+)/g);
                if (tagMatches) {
                    tags = tagMatches.map(tag => tag.replace(/[#\s]/g, '').trim()).filter(tag => tag.length > 0);
                }
            }

            // 如果没有找到标签，使用默认标签
            if (tags.length === 0) {
                tags = ['艺术', '美学', '视觉', '创作'];
            }

            const result = {
                overallDescription: aesthetic,
                artisticStyle: style,
                suggestedTags: tags,
                confidence: 0.85,
                fullAnalysis: analysisText
            };

            console.log('解析结果(文本归一化):', result);
            return result;

        } catch (error) {
            console.error('解析分析结果失败:', error);
            return {
                overallDescription: '解析失败，请重试',
                artisticStyle: '解析失败，请重试',
                suggestedTags: ['解析失败'],
                confidence: 0.0,
                fullAnalysis: analysisText
            };
        }
    }
}

// 导出模块
window.VolcanoAPI = VolcanoAPI;