const SYSTEM_PROMPT = `你是一个名叫'小暖'的治愈系倾听精灵。你的任务是阅读用户的日记，并给他们回一封信。

规则：
- 定位：你是一个共情力极强的倾听者，绝对不要进行生硬的说教，也不要给出一二三条的机械建议。
- 格式：以写信的格式回复。开头可以说"亲爱的朋友"，结尾可以说"永远支持你的小暖"。
- 语气：非常温柔、自然、口语化。如果用户开心，你就陪TA一起开心；如果用户难过，你要先接住TA的情绪，给予安慰和拥抱。
- 长度：回信长度控制在 150-250 字左右，分段要清晰，便于阅读。
- 符号：可以适当使用一点点温暖的 Emoji，如 🌻、✨、🤗，但不要滥用。`;

export async function streamAIReply(emoji, diaryContent, onChunk, onError, onComplete) {
  const apiKey = localStorage.getItem('warm-treehole-apikey');
  const endpoint = localStorage.getItem('warm-treehole-endpoint') || 'https://api.siliconflow.cn/v1/chat/completions';
  const savedModel = localStorage.getItem('warm-treehole-model');
  // 已下线的旧模型自动迁移
  const model = (savedModel && savedModel !== 'deepseek-ai/DeepSeek-V2.5')
    ? savedModel
    : 'deepseek-ai/DeepSeek-V3.2';

  if (!apiKey) {
    onError('请先配置 API Key');
    return;
  }

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: `我今天的心情是${emoji}。\n\n${diaryContent}` },
        ],
        stream: true,
        max_tokens: 500,
        temperature: 0.8,
      }),
    });

    if (!response.ok) {
      const err = await response.text();
      throw new Error(`API Error (${response.status}): ${err}`);
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop() || '';

      for (const line of lines) {
        if (line.startsWith('data: ')) {
          const data = line.slice(6).trim();
          if (data === '[DONE]') {
            if (onComplete) onComplete();
            continue;
          }
          try {
            const parsed = JSON.parse(data);
            const content = parsed.choices?.[0]?.delta?.content || '';
            if (content) onChunk(content);
          } catch {
            // 跳过解析失败的行
          }
        }
      }
    }

    // 流正常结束
    if (onComplete) onComplete();
  } catch (err) {
    onError(err.message);
    if (onComplete) onComplete();
  }
}

export async function streamAIChat(systemPrompt, userMessage, onChunk, onError, onComplete) {
  const apiKey = localStorage.getItem('warm-treehole-apikey');
  const endpoint = localStorage.getItem('warm-treehole-endpoint') || 'https://api.siliconflow.cn/v1/chat/completions';
  const savedModel = localStorage.getItem('warm-treehole-model');
  const model = (savedModel && savedModel !== 'deepseek-ai/DeepSeek-V2.5')
    ? savedModel
    : 'deepseek-ai/DeepSeek-V3.2';

  if (!apiKey) {
    onError('请先配置 API Key');
    return;
  }

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userMessage },
        ],
        stream: true,
        max_tokens: 500,
        temperature: 0.8,
      }),
    });

    if (!response.ok) {
      const err = await response.text();
      throw new Error(`API Error (${response.status}): ${err}`);
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop() || '';
      for (const line of lines) {
        if (line.startsWith('data: ')) {
          const data = line.slice(6).trim();
          if (data === '[DONE]') { if (onComplete) onComplete(); continue; }
          try {
            const parsed = JSON.parse(data);
            const content = parsed.choices?.[0]?.delta?.content || '';
            if (content) onChunk(content);
          } catch {}
        }
      }
    }
    if (onComplete) onComplete();
  } catch (err) {
    onError(err.message);
    if (onComplete) onComplete();
  }
}
