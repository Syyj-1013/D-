// API配置文件
class APIConfig {
    constructor() {
        // 火山方舟API配置
        this.volcanoAPI = {
            baseURL: (localStorage.getItem('ark_base_url') || 'https://ark.cn-beijing.volces.com/api/v3'),
            apiKey: (localStorage.getItem('ark_api_key') || '3ed9c15b-b02c-4283-90f1-5ca9cdd55759'),
            // 支持直接填入 Ark 推理 Endpoint ID 或模型ID
            model: (localStorage.getItem('ark_model_or_endpoint_id') || 'doubao-seed-1-6-thinking-250715'),
            maxTokens: 3000, // 增加token限制以获得更详细的分析
            temperature: 0.3 // 降低温度以获得更精确的分析
        };
        
        // API请求配置
        this.requestConfig = {
            timeout: 30000, // 30秒超时
            retryCount: 3,
            retryDelay: 1000
        };
    }
    
    // 获取火山方舟API配置
    getVolcanoConfig() {
        return this.volcanoAPI;
    }
    
    // 获取请求配置
    getRequestConfig() {
        return this.requestConfig;
    }
    
    // 验证API Key是否有效
    validateAPIKey(apiKey) {
        return apiKey && apiKey.length > 0 && apiKey.includes('-');
    }
    
    // 构建API请求头
    buildHeaders() {
        return {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${this.volcanoAPI.apiKey}`
        };
    }
    
    // 构建图片分析请求体
    buildImageAnalysisRequest(imageBase64, prompt = null) {
        const defaultPrompt = `你是一位专业的艺术评论家和视觉分析师。请仔细观察这张图片，并进行深入的艺术分析。

请按照以下结构进行详细分析：

**1. 主要内容描述**
- 详细描述图片中的主要元素、对象、人物或场景
- 分析画面的构图和布局
- 识别图片的主题和核心内容

**2. 艺术风格分析**
- 识别艺术风格（如现实主义、印象派、抽象派、超现实主义等）
- 分析绘画技法和表现手法
- 评价艺术表现力和创作技巧

**3. 色彩与构图**
- 分析主要色调和色彩搭配
- 评价色彩的和谐性和对比度
- 分析构图的平衡性和视觉引导

**4. 情感表达**
- 分析图片传达的情感和氛围
- 描述观者可能产生的感受
- 评价情感表达的深度和感染力

**5. 美学价值**
- 评价作品的艺术价值和美学意义
- 分析作品的创新性和独特性
- 总结作品的艺术成就

**6. 推荐标签**
- 提供5-8个适合的标签关键词
- 标签应涵盖风格、主题、情感等方面

请用专业而生动的语言进行分析，每个部分都要详细具体，避免空泛的描述。分析应该深入、准确，体现专业的艺术鉴赏水平。`;
        
        return {
            model: this.volcanoAPI.model,
            messages: [
                {
                    role: "user",
                    content: [
                        {
                            type: "image_url",
                            image_url: {
                                url: `https://ark-project.tos-cn-beijing.ivolces.com/images/view.jpeg`
                            }
                        },
                        {
                            type: "text", 
                            text: prompt || defaultPrompt
                        }
                    ]
                }
            ],
            max_tokens: this.volcanoAPI.maxTokens,
            temperature: this.volcanoAPI.temperature
        };
    }
}

// 导出模块
window.APIConfig = APIConfig;