import crypto from 'node:crypto';

const ALGORITMO = 'aes-256-gcm';
const TAMANHO_IV_BYTES = 12;
const TAMANHO_MINIMO_SEGREDO = 32;

export class ErroConfiguracaoCriptografia extends Error {
  constructor(mensagem: string) {
    super(mensagem);
    this.name = 'ErroConfiguracaoCriptografia';
  }
}

export interface PayloadChaveCriptografada {
  encryptedKey: string;
  iv: string;
  authTag: string;
}

/**
 * Obtém a chave mestra de 32 bytes derivada via SHA-256 a partir de AI_KEY_ENCRYPTION_SECRET.
 */
export function obterChaveMestra(): Buffer {
  const segredo = process.env.AI_KEY_ENCRYPTION_SECRET?.trim();
  if (!segredo || segredo.length < TAMANHO_MINIMO_SEGREDO) {
    throw new ErroConfiguracaoCriptografia(
      'AI_KEY_ENCRYPTION_SECRET ausente ou com menos de 32 caracteres.'
    );
  }
  return crypto.createHash('sha256').update(segredo, 'utf8').digest();
}

/**
 * Criptografa uma chave de API usando AES-256-GCM vinculada ao userId e provider via AAD.
 */
export function criptografarChave(
  apiKey: string,
  userId: string,
  provider = 'gemini'
): PayloadChaveCriptografada {
  const chaveMestra = obterChaveMestra();
  const iv = crypto.randomBytes(TAMANHO_IV_BYTES);
  const cipher = crypto.createCipheriv(ALGORITMO, chaveMestra, iv);
  cipher.setAAD(Buffer.from(`${userId}:${provider}`, 'utf8'));

  const criptografado = Buffer.concat([cipher.update(apiKey, 'utf8'), cipher.final()]);
  const authTag = cipher.getAuthTag();

  return {
    encryptedKey: criptografado.toString('base64'),
    iv: iv.toString('base64'),
    authTag: authTag.toString('base64'),
  };
}

/**
 * Descriptografa uma chave de API validando AAD (userId:provider) e authTag do AES-256-GCM.
 */
export function descriptografarChave(
  payload: PayloadChaveCriptografada,
  userId: string,
  provider = 'gemini'
): string {
  const chaveMestra = obterChaveMestra();
  const iv = Buffer.from(payload.iv, 'base64');
  const authTag = Buffer.from(payload.authTag, 'base64');
  const dadosCriptografados = Buffer.from(payload.encryptedKey, 'base64');

  const decipher = crypto.createDecipheriv(ALGORITMO, chaveMestra, iv);
  decipher.setAAD(Buffer.from(`${userId}:${provider}`, 'utf8'));
  decipher.setAuthTag(authTag);

  const descriptografado = Buffer.concat([
    decipher.update(dadosCriptografados),
    decipher.final(),
  ]);

  return descriptografado.toString('utf8');
}

/**
 * Gera uma dica mascarada segura para exibição na interface (ex: AIza...9xQp).
 */
export function gerarKeyHint(apiKey: string): string {
  const limpa = apiKey.trim();
  if (limpa.length <= 10) {
    return '****';
  }
  return `${limpa.slice(0, 4)}...${limpa.slice(-4)}`;
}
