import OpenAI from 'openai';
import { config } from '../config/index.js';
import { logger } from '../utils/logger.js';

const client = new OpenAI({
  apiKey: config.deepseekApiKey || 'not-configured',
  baseURL: config.deepseekBaseUrl
});

export async function deepseekJson(systemPrompt, userPrompt, fallback = {}) {
  if (!config.deepseekApiKey) {
    return { data: fallback, usage: null, mocked: true };
  }

  try {
    const response = await client.chat.completions.create({
      model: config.deepseekModel,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ],
      response_format: { type: 'json_object' },
      temperature: 0.2,
      max_tokens: 500,
      timeout: 15000
    });

    const content = response.choices[0]?.message?.content || '{}';
    let data;
    try {
      data = JSON.parse(content);
    } catch (parseError) {
      logger.warn('AI returned malformed JSON, using fallback', { content: content.slice(0, 200) });
      data = fallback;
    }

    return {
      data,
      usage: response.usage || null,
      mocked: false
    };
  } catch (error) {
    logger.error('DeepSeek API error', { error: error.message });
    return { data: fallback, usage: null, mocked: true, error: error.message };
  }
}

export async function deepseekText(systemPrompt, userPrompt) {
  if (!config.deepseekApiKey) {
    return { text: 'DeepSeek API key chưa được cấu hình.', usage: null, mocked: true };
  }

  try {
    const response = await client.chat.completions.create({
      model: config.deepseekModel,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ],
      temperature: 0.5,
      max_tokens: 800,
      timeout: 15000
    });

    return {
      text: response.choices[0]?.message?.content || '',
      usage: response.usage || null,
      mocked: false
    };
  } catch (error) {
    logger.error('DeepSeek API error', { error: error.message });
    return { text: 'Xin lỗi, hiện tại mình không thể trả lời. Vui lòng thử lại sau.', usage: null, mocked: true };
  }
}