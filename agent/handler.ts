// ─── HANDLER de l'agent : validation, limite par visiteur, appel Claude, logs ───
// Séparé de api/chat.ts pour que les évals (scripts/eval-agent.ts) appellent
// exactement le même code que la production, sans serveur.

import Anthropic from '@anthropic-ai/sdk';
import { cannedAnswer } from './canned.js';
import { MODEL, systemPrompt } from './prompt.js';

export type ChatMessage = { role: 'user' | 'assistant'; content: string };

// Limites d'entrée : un recruteur n'a pas besoin de plus, un abus si
export const LIMITS = {
  userChars: 500,        // longueur max d'une question
  assistantChars: 4000,  // au-delà, la réponse « renvoyée » par le client est forcément forgée
  assistantKept: 1200,   // une vraie réponse fait moins de 90 mots : le reste est coupé avant le modèle
  historyKept: 7,        // seuls les derniers messages partent au modèle (impair : on commence par le visiteur)
  turnsPerChat: 29,      // questions max par conversation (même chiffre dans site/agent.html, TURNS)
  // Plafond de sortie. Claude Haiku 5.5 réfléchit par défaut, et cette réflexion compte dans le plafond : à 500, elle
  // le consommait parfois en entier (réponse vide, affichée comme un problème technique) ou coupait la réponse en pleine
  // phrase. La longueur des réponses (3 bulles courtes et les suggestions) est tenue par le prompt, pas par ce plafond.
  maxTokens: 2000,
};

export interface Store {
  // true (ou le nombre de messages qu'il lui reste ensuite) si le visiteur peut encore envoyer un message,
  // false s'il a atteint sa limite, 'paused' si le plafond du site est atteint
  allow(visitor: string): Promise<boolean | number | 'paused'>;
  log(entry: Record<string, unknown>): Promise<void>;
}

// Le 👍 / 👎 sous une réponse : un vote, la question et la réponse, rien d'autre
export interface FeedbackStore {
  allow(visitor: string): Promise<boolean>;
  save(entry: Record<string, unknown>): Promise<void>;
}

export function validateFeedback(body: unknown): { vote: 'up' | 'down'; question: string; answer: string; lang: 'fr' | 'en'; cid?: string } | string {
  if (!body || typeof body !== 'object') return 'invalid_body';
  const { vote, question, answer, lang, cid } = body as Record<string, unknown>;
  if (vote !== 'up' && vote !== 'down') return 'invalid_vote';
  if (typeof question !== 'string' || !question.trim() || question.length > LIMITS.userChars) return 'invalid_question';
  if (typeof answer !== 'string' || !answer.trim() || answer.length > LIMITS.assistantChars) return 'invalid_answer';
  return { vote, question, answer, lang: lang === 'en' ? 'en' : 'fr', cid: cidOf(cid) };
}

export async function handleFeedback(req: Request, deps: { store?: FeedbackStore; visitor: string }) {
  if (req.method !== 'POST') return json(405, 'method_not_allowed');
  let body: unknown;
  try { body = await req.json(); } catch { return json(400, 'invalid_body'); }
  const input = validateFeedback(body);
  if (typeof input === 'string') return json(400, input);
  if (deps.store && !(await deps.store.allow(deps.visitor))) return json(429, 'rate_limited');
  await deps.store?.save({ at: new Date().toISOString(), ...input }).catch((e) => console.error('feedback error', e));
  return new Response(null, { status: 204 });
}

const FALLBACK = {
  fr: 'Je préfère rester sur le parcours d’Olivier. Une question sur ses projets ou sa façon de travailler ?',
  en: 'I’d rather stay on Olivier’s background. Any question about his projects or how he works?',
};

const json = (status: number, error: string) =>
  new Response(JSON.stringify({ error }), { status, headers: { 'content-type': 'application/json' } });

export const ENDED = /\[\[\s*(FIN|END)\s*\]\]\s*$/;

// Identifiant aléatoire d'une conversation, tiré par la page : il regroupe les logs, sans rien dire du visiteur
const cidOf = (v: unknown) => (typeof v === 'string' && /^[a-z0-9]{8,40}$/i.test(v) ? v : undefined);

// D'où vient le visiteur, noté par la page à son arrivée sur le site : un nom de domaine (sans chemin), un utm_source
// (« utm:… »), « direct » ou « site ». Les sources connues prennent leur nom ; « site » ne dit rien, on l'oublie
const SOURCES: [RegExp, string][] = [
  [/(^|\.)(linkedin\.com|lnkd\.in)$|^utm:linkedin/, 'LinkedIn'], [/(^|\.)google\.[a-z.]+$|^utm:google/, 'Google'],
  [/(^|\.)bing\.com$/, 'Bing'], [/(^|\.)duckduckgo\.com$/, 'DuckDuckGo'], [/(^|\.)(chatgpt\.com|openai\.com)$|^utm:chatgpt/, 'ChatGPT'],
  [/(^|\.)perplexity\.ai$/, 'Perplexity'], [/(^|\.)malt\.[a-z]+$|^utm:malt/, 'Malt'], [/(^|\.)welcometothejungle\.com$|^utm:wttj/, 'Welcome to the Jungle'],
  [/(^|\.)github\.com$/, 'GitHub'], [/(^|\.)(x\.com|t\.co|twitter\.com)$/, 'X'], [/(^|\.)(facebook\.com|instagram\.com)$/, 'Meta'],
];
export function source(from: unknown): string | undefined {
  if (typeof from !== 'string' || !/^(utm:)?[a-z0-9_.-]{1,60}$/.test(from) || from === 'site') return undefined;
  if (from === 'direct') return 'direct';
  return SOURCES.find(([re]) => re.test(from))?.[1] ?? from.replace(/^utm:/, '');
}

export function validate(body: unknown): { messages: ChatMessage[]; lang: 'fr' | 'en'; cid?: string; from?: string } | string {
  if (!body || typeof body !== 'object') return 'invalid_body';
  const { messages, lang, cid, from } = body as { messages?: unknown; lang?: unknown; cid?: unknown; from?: unknown };
  if (!Array.isArray(messages) || messages.length === 0) return 'invalid_messages';
  for (const [i, m] of messages.entries()) {
    if (!m || typeof m !== 'object') return 'invalid_messages';
    const { role, content } = m as Record<string, unknown>;
    // Alternance stricte, en commençant et finissant par le visiteur
    if (role !== (i % 2 === 0 ? 'user' : 'assistant')) return 'invalid_messages';
    if (typeof content !== 'string' || !content.trim()) return 'invalid_messages';
    if (content.length > (role === 'user' ? LIMITS.userChars : LIMITS.assistantChars)) return 'message_too_long';
  }
  if (messages.length % 2 === 0) return 'invalid_messages';
  // L'agent a clos la conversation après trop de tentatives de détournement : on ne relance pas le modèle
  if ((messages as ChatMessage[]).some((m) => m.role === 'assistant' && ENDED.test(m.content))) return 'conversation_ended';
  if ((messages.length + 1) / 2 > LIMITS.turnsPerChat) return 'conversation_too_long';
  return {
    messages: (messages as ChatMessage[]).slice(-LIMITS.historyKept).map(({ role, content }) => ({ role, content: role === 'assistant' ? content.slice(0, LIMITS.assistantKept) : content })),
    lang: lang === 'en' ? 'en' : 'fr',
    cid: cidOf(cid),
    from: source(from),
  };
}

// Langue de la réponse : celle de la question, sinon celle de la page. Le modèle, briefé en
// français, glisse parfois vers le français face à une question en anglais ; on le lui dit donc.
const FR = /[éèêàâçùûôîœ]|\b(le|la|les|des|du|est|une|il|elle|vous|quel|quelle|quels|pour|avec|sur|son|sa|ses|qui|que|quoi|comment|pourquoi|bonjour|merci|moi|parlez|avez|sont|aussi|projets?)\b|\b[dlnjqs][’']/gi;
const EN = /\b(the|is|are|what|how|why|does|did|do|his|he|him|you|your|with|for|about|and|of|can|which|who|hello|thanks)\b/gi;
export function replyLang(text: string, fallback: 'fr' | 'en'): 'fr' | 'en' {
  const fr = text.match(FR)?.length ?? 0, en = text.match(EN)?.length ?? 0;
  return fr === en ? fallback : fr > en ? 'fr' : 'en';
}

// L'âge change avec le temps : on le calcule à chaque requête plutôt que de le figer dans le profil.
// La date de naissance reste ici, côté serveur, jamais dans le texte envoyé au modèle.
const BIRTH = { year: 1992, month: 2, day: 1 };
export function ageOn(now: Date) {
  const m = now.getMonth() + 1, d = now.getDate();
  return now.getFullYear() - BIRTH.year - (m < BIRTH.month || (m === BIRTH.month && d < BIRTH.day) ? 1 : 0);
}

export async function handleChat(req: Request, deps: { client: Anthropic; store?: Store; visitor: string }) {
  if (req.method !== 'POST') return json(405, 'method_not_allowed');
  let body: unknown;
  try { body = await req.json(); } catch { return json(400, 'invalid_body'); }
  const input = validate(body);
  if (typeof input === 'string') return json(input === 'invalid_body' || input === 'invalid_messages' ? 400 : input === 'conversation_ended' ? 409 : 413, input);
  // Question suggérée au démarrage : réponse toute prête, sans modèle ni décompte de quota
  const canned = cannedAnswer(input.messages.at(-1)!.content);
  if (canned) {
    await deps.store?.log({ at: new Date().toISOString(), cid: input.cid, from: input.from, lang: input.lang, turn: (input.messages.length + 1) / 2, question: input.messages.at(-1)!.content, answer: canned, outcome: 'canned' })
      .catch((e) => console.error('log error', e));
    return new Response(canned, { headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' } });
  }

  const allowed = deps.store ? await deps.store.allow(deps.visitor) : true;
  if (allowed === 'paused') return json(503, 'paused');
  if (allowed === false) return json(429, 'rate_limited');
  // Ce qu'il reste au visiteur avant sa limite : la page le prévient quand il en approche
  const left: Record<string, string> = typeof allowed === 'number' ? { 'x-agent-left': String(allowed) } : {};

  const { messages } = input;
  const lang = replyLang(messages.at(-1)!.content, input.lang);
  // Haiku redonne le contact à chaque réponse malgré le prompt : on lui rappelle qu'il l'a déjà donné.
  // Le rappel de forme vient en fin de consignes, là où il pèse le plus
  const shared = messages.some((m) => m.role === 'assistant' && m.content.includes('otousche@gmail.com'));
  const came = input.from && input.from !== 'direct' ? input.from : '';
  const reminder = lang === 'en'
    ? `${came ? `\nThe visitor came to the site from ${came}.` : ''}${shared ? "\nYou already gave Olivier's contact details in this conversation: don't give them again unless the visitor asks." : ''}\nReminder: 3 bubbles and 90 words at most, no colons to introduce a list.`
    : `${came ? `\nLe visiteur est arrivé sur le site depuis ${came}.` : ''}${shared ? "\nTu as déjà donné le contact d'Olivier dans cette conversation : ne le redonne pas, sauf si le visiteur le demande." : ''}\nRappel : 3 bulles et 90 mots au plus, pas de deux-points pour annoncer une liste.`;
  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      let answer = '';
      let outcome = 'ok';
      let usage: Anthropic.Usage | undefined;
      try {
        const run = deps.client.messages.stream({
          model: MODEL,
          max_tokens: LIMITS.maxTokens,
          output_config: { effort: 'low' },
          // Le bloc en cache reste identique d'une requête à l'autre ; la consigne de langue vient après
          system: [
            { type: 'text', text: systemPrompt, cache_control: { type: 'ephemeral' } },
            { type: 'text', text: (lang === 'en' ? 'The visitor writes in English: answer entirely in English.' : 'Le visiteur écrit en français : réponds en français.') + `\nÂge d'Olivier aujourd'hui : ${ageOn(new Date())} ans.` + reminder },
          ],
          messages,
        });
        for await (const event of run) {
          if (event.type === 'content_block_delta' && event.delta.type === 'text_delta') {
            answer += event.delta.text;
            controller.enqueue(encoder.encode(event.delta.text));
          }
        }
        const final = await run.finalMessage();
        usage = final.usage;
        if (final.stop_reason === 'refusal') {
          outcome = 'refusal';
          const text = (answer ? '\n---\n' : '') + FALLBACK[lang];
          answer += text;
          controller.enqueue(encoder.encode(text));
        } else if (final.stop_reason === 'max_tokens') {
          outcome = 'max_tokens';
        }
      } catch (error) {
        outcome = error instanceof Anthropic.APIError ? `api_${error.status}` : 'error';
        console.error('agent error', outcome, error instanceof Error ? error.message : error);
        const text = lang === 'en'
          ? 'I can’t answer you right now, there’s a technical issue… In the meantime, you can reach Olivier at otousche@gmail.com or on [LinkedIn](https://www.linkedin.com/in/olivier-tousche-a6160b122/).'
          : 'Je ne peux pas vous répondre pour le moment, il y a un problème technique… En attendant, vous pouvez joindre Olivier à otousche@gmail.com ou sur [LinkedIn](https://www.linkedin.com/in/olivier-tousche-a6160b122/).';
        controller.enqueue(encoder.encode((answer ? '\n---\n' : '') + text));
      }
      controller.close();
      // Log anonymisé : la question, la réponse, la langue, les tokens facturés (pour le coût). Ni IP ni identifiant.
      const tokens = usage && { in: usage.input_tokens, out: usage.output_tokens, cr: usage.cache_read_input_tokens ?? 0, cw: usage.cache_creation_input_tokens ?? 0 };
      await deps.store?.log({ at: new Date().toISOString(), cid: input.cid, from: input.from, lang, turn: (messages.length + 1) / 2, question: messages.at(-1)!.content, answer, outcome, tokens })
        .catch((e) => console.error('log error', e));
    },
  });
  return new Response(stream, {
    headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff', ...left },
  });
}
