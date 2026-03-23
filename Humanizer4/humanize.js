exports.handler = async function (event) {
  // CORS preflight
  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 200, headers: cors(), body: "" };
  }
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, headers: cors(), body: JSON.stringify({ error: "Method Not Allowed" }) };
  }

  try {
    const { text, tone, level, lang } = JSON.parse(event.body || "{}");

    if (!text || text.trim().length === 0) {
      return { statusCode: 400, headers: cors(), body: JSON.stringify({ error: "Texto vazio." }) };
    }

    // Priority: Netlify env var → client header (user's own key)
    const apiKey = process.env.ANTHROPIC_API_KEY || event.headers["x-api-key"] || "";
    if (!apiKey) {
      return { statusCode: 401, headers: cors(), body: JSON.stringify({ error: "Chave de API não configurada." }) };
    }

    const tones = {
      natural:      "natural e conversacional, como se fosse escrito por uma pessoa em seu dia a dia",
      formal:       "formal e profissional, adequado para ambientes corporativos e documentos oficiais",
      casual:       "casual e descontraído, com gírias e expressões informais do cotidiano",
      academico:    "acadêmico e técnico, com linguagem precisa mas sem soar robótico",
      criativo:     "criativo e expressivo, com metáforas, imagens e ritmo próprio",
      jornalistico: "jornalístico e objetivo, com clareza e impacto desde a primeira frase",
    };

    const levels = {
      leve:     "Faça ajustes sutis: corrija apenas os padrões mais óbvios de IA, mantenha a estrutura e a maioria das frases originais. O texto deve parecer levemente mais natural.",
      moderado: "Reescreva equilibrando fidelidade ao conteúdo e naturalidade. Reestruture parágrafos onde necessário, troque vocabulário típico de IA, varie o ritmo das frases.",
      intenso:  "Transformação completa: reescreva do zero preservando apenas as ideias centrais. Adicione voz humana autêntica — imperfeições, digressões breves, variações de ritmo marcantes, expressões idiomáticas e coloquialismos naturais.",
    };

    const langLabel = {
      portugues: "Português Brasileiro",
      ingles:    "English",
      espanhol:  "Español",
    };

    const system = `Você é o melhor humanizador de textos do mundo. Sua missão é transformar textos gerados por IA em textos que soam 100% humanos e autênticos.

TÉCNICAS QUE VOCÊ DOMINA:
• Variar comprimento das frases — alterne curtas, médias e longas de forma orgânica
• Eliminar palavras-gatilho de IA: "ademais", "outrossim", "cabe ressaltar", "é imperativo", "no âmbito de", "desta feita", "fica evidente que", "é fundamental destacar"
• Adicionar marcadores de pensamento humano: "Na verdade...", "Olha...", "É que...", "Tipo assim..."
• Usar voz ativa predominantemente
• Incluir pequenas imperfeições naturais — uma repetição de palavra ocasional, uma frase que começa com "E" ou "Mas"
• Criar variações de ritmo — às vezes um parágrafo muito curto. De propósito.
• Substituir estruturas paralelas artificiais por construções mais espontâneas
• Adicionar perspectiva e nuance humana onde couber

REGRAS ABSOLUTAS:
- Responda APENAS com o texto humanizado, zero explicações
- Mantenha o significado central intacto
- Escreva no idioma solicitado`;

    const user = `Tom desejado: ${tones[tone] || tones.natural}

Nível de humanização: ${levels[level] || levels.moderado}

Idioma de saída: ${langLabel[lang] || "Português Brasileiro"}

Texto original (gerado por IA):
"""
${text}
"""`;

    const resp = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 4096,
        system,
        messages: [{ role: "user", content: user }],
      }),
    });

    const data = await resp.json();
    if (!resp.ok) {
      return {
        statusCode: resp.status,
        headers: cors(),
        body: JSON.stringify({ error: data.error?.message || "Erro na API Anthropic" }),
      };
    }

    return {
      statusCode: 200,
      headers: { ...cors(), "Content-Type": "application/json" },
      body: JSON.stringify({ result: data.content?.[0]?.text || "" }),
    };
  } catch (err) {
    return {
      statusCode: 500,
      headers: cors(),
      body: JSON.stringify({ error: "Erro interno: " + err.message }),
    };
  }
};

function cors() {
  return {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type, x-api-key",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
  };
}
