/**
 * Manjo Payment Gateway Client — server-side only.
 * Mendukung:
 *  1. Manjo Virtual Account (Dynamic Close Amount) via X-API-KEY
 *     Docs: https://docs.manjo.co.id/docs/va
 *  2. Manjo QRIS MPM (SNAP BI) via Access Token B2B (RSA-SHA256) + HMAC-SHA512
 *     Docs: https://docs.manjo.co.id/docs/qris/api-access-token-b2b
 */
import crypto from "crypto";

// ---------------------------------------------------------------------------
// Config Helpers (evaluated dynamically so tests & runtime env changes work)
// ---------------------------------------------------------------------------

export function isManjoProduction(): boolean {
  return process.env.MANJO_ENV === "production";
}

export function getManjoVaBaseUrl(): string {
  return (
    process.env.MANJO_VA_BASE_URL?.trim().replace(/\/+$/, "") ||
    "https://uat-api-dashboard.manjo.co.id"
  );
}

export function getManjoVaApiKey(): string {
  return process.env.MANJO_VA_API_KEY?.trim() ?? "";
}

export function getManjoQrisBaseUrl(): string {
  return (
    process.env.MANJO_QRIS_BASE_URL?.trim().replace(/\/+$/, "") ||
    "https://snap-uat.manjo.co.id/api"
  );
}

export function getManjoQrisPrivateKeyPem(): string {
  const b64 = process.env.MANJO_QRIS_PRIVATE_KEY_BASE64?.trim();
  if (b64) {
    try {
      return Buffer.from(b64, "base64").toString("utf8").trim();
    } catch {
      return "";
    }
  }
  const raw = process.env.MANJO_QRIS_PRIVATE_KEY?.trim();
  if (!raw) return "";
  return raw.replace(/\\n/g, "\n").trim();
}

export function isManjoVaConfigured(): boolean {
  return Boolean(getManjoVaApiKey() && getManjoVaBaseUrl());
}

export function isManjoQrisConfigured(): boolean {
  return Boolean(
    getManjoQrisBaseUrl() &&
      process.env.MANJO_QRIS_CLIENT_KEY?.trim() &&
      process.env.MANJO_QRIS_CLIENT_SECRET?.trim() &&
      process.env.MANJO_QRIS_PARTNER_ID?.trim() &&
      process.env.MANJO_QRIS_MERCHANT_ID?.trim() &&
      getManjoQrisPrivateKeyPem(),
  );
}

export function isManjoConfigured(): boolean {
  return isManjoVaConfigured() || isManjoQrisConfigured();
}

/**
 * Format tanggal ke standar WIB ISO-8601 / RFC3339 yang diminta Manjo:
 * `yyyy-MM-ddTHH:mm:ss+07:00`
 */
export function formatManjoTimestamp(date: Date = new Date()): string {
  const wibOffsetMs = 7 * 60 * 60 * 1000;
  const wib = new Date(date.getTime() + wibOffsetMs);
  const yyyy = wib.getUTCFullYear();
  const mm = String(wib.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(wib.getUTCDate()).padStart(2, "0");
  const hh = String(wib.getUTCHours()).padStart(2, "0");
  const mi = String(wib.getUTCMinutes()).padStart(2, "0");
  const ss = String(wib.getUTCSeconds()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}T${hh}:${mi}:${ss}+07:00`;
}

export function formatManjoAmountDecimal(amount: number): string {
  return `${Math.round(amount)}.00`;
}

// ---------------------------------------------------------------------------
// 1. MANJO VIRTUAL ACCOUNT (Dynamic Close Amount)
// ---------------------------------------------------------------------------

export interface ManjoVaBank {
  bank_code: string;
  bank_name: string;
  va_type: string[];
}

export const DEFAULT_MANJO_VA_BANKS: readonly ManjoVaBank[] = [
  { bank_code: "BMRI", bank_name: "Bank Mandiri", va_type: ["DYNAMIC", "STATIC"] },
  { bank_code: "BRIN", bank_name: "Bank Rakyat Indonesia (BRI)", va_type: ["DYNAMIC", "STATIC"] },
  { bank_code: "BNIA", bank_name: "Bank CIMB Niaga", va_type: ["DYNAMIC", "STATIC"] },
  { bank_code: "BBBA", bank_name: "Bank Permata", va_type: ["DYNAMIC", "STATIC"] },
  { bank_code: "BSYI", bank_name: "Bank Syariah Indonesia (BSI)", va_type: ["DYNAMIC", "STATIC"] },
] as const;

export interface CreateManjoDynamicVaInput {
  amount: number;
  bankCode: string;
  customerName: string;
  accountEmail?: string;
  accountPhone?: string;
  callbackUrl: string;
  expiryHours?: number;
}

export interface ManjoDynamicVaResult {
  trxId: string;
  virtualAccountNo: string;
  bankCode: string;
  bankName: string;
  amount: number;
  currency: string;
  status: string;
  type: string;
  trxDate: string;
  expiredDate: string;
  callbackUrl: string;
  raw: Record<string, unknown>;
}

interface ManjoVaApiResponse<T> {
  success?: boolean;
  message?: string;
  data?: T;
  error?: { code?: string; message?: string };
}

/**
 * Mengambil daftar bank VA aktif dari Manjo UAT/Prod.
 * Fallback ke daftar bank resmi terdokumentasi bila jaringan/UAT timeout.
 */
export async function fetchManjoVaBankList(): Promise<{
  banks: ManjoVaBank[];
  source: "live" | "fallback";
}> {
  if (!isManjoVaConfigured()) {
    return { banks: [...DEFAULT_MANJO_VA_BANKS], source: "fallback" };
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 6000);

  try {
    const res = await fetch(`${getManjoVaBaseUrl()}/api/v1/va/bank-list`, {
      method: "GET",
      headers: {
        "X-API-KEY": getManjoVaApiKey(),
        Accept: "application/json",
      },
      cache: "no-store",
      signal: controller.signal,
    });

    if (!res.ok) {
      return { banks: [...DEFAULT_MANJO_VA_BANKS], source: "fallback" };
    }

    const json = (await res.json()) as ManjoVaApiResponse<ManjoVaBank[]>;
    if (json.success && Array.isArray(json.data) && json.data.length > 0) {
      const dynamicBanks = json.data.filter(
        (b) => !Array.isArray(b.va_type) || b.va_type.includes("DYNAMIC"),
      );
      return {
        banks: dynamicBanks.length > 0 ? dynamicBanks : json.data,
        source: "live",
      };
    }

    return { banks: [...DEFAULT_MANJO_VA_BANKS], source: "fallback" };
  } catch {
    return { banks: [...DEFAULT_MANJO_VA_BANKS], source: "fallback" };
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Membuat transaksi Virtual Account Dynamic (Close Amount) di Manjo.
 * Endpoint: POST /api/v1/transaction/create (method: 1, additional_info.type: 1)
 */
export async function createManjoDynamicVa(
  input: CreateManjoDynamicVaInput,
): Promise<ManjoDynamicVaResult> {
  const apiKey = getManjoVaApiKey();
  if (!apiKey) {
    throw new Error(
      "MANJO_VA_API_KEY belum dikonfigurasi di environment variable.",
    );
  }

  const expiryHours = input.expiryHours ?? 24;
  const expiredDate = formatManjoTimestamp(
    new Date(Date.now() + expiryHours * 60 * 60 * 1000),
  );

  const cleanPhone = (input.accountPhone ?? "")
    .replace(/[^\d]/g, "")
    .slice(0, 15);

  const payload = {
    method: 1,
    amount: Math.round(input.amount),
    additional_info: {
      type: 1, // 1 = DYNAMIC (Close Amount / Single-use)
      customer_name: input.customerName.trim().slice(0, 60) || "Siswa Wiyata Edu",
      account_email: input.accountEmail?.trim() || undefined,
      account_phone: cleanPhone || undefined,
      custom_number: null,
      currency: "IDR",
      bank_code: input.bankCode.toUpperCase(),
      expired_date: expiredDate,
      callback_url: input.callbackUrl,
    },
  };

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);

  let res: Response;
  try {
    res = await fetch(`${getManjoVaBaseUrl()}/api/v1/transaction/create`, {
      method: "POST",
      headers: {
        "X-API-KEY": apiKey,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
      cache: "no-store",
      signal: controller.signal,
    });
  } catch (err) {
    const isTimeout = err instanceof Error && err.name === "AbortError";
    throw new Error(
      isTimeout
        ? "Koneksi ke server Manjo VA UAT timeout. Pastikan IP server sudah masuk whitelist Manjo."
        : `Gagal menghubungi server Manjo VA: ${err instanceof Error ? err.message : "Network error"}`,
    );
  } finally {
    clearTimeout(timer);
  }

  const rawText = await res.text();
  let json: ManjoVaApiResponse<Record<string, unknown>>;
  try {
    json = JSON.parse(rawText) as ManjoVaApiResponse<Record<string, unknown>>;
  } catch {
    throw new Error(
      `Respon Manjo VA tidak valid (HTTP ${res.status}): ${rawText.slice(0, 200)}`,
    );
  }

  if (!res.ok || !json.success || !json.data) {
    const errMsg =
      json.message ||
      json.error?.message ||
      `Manjo VA gagal membuat transaksi (HTTP ${res.status})`;
    throw new Error(errMsg);
  }

  const d = json.data;
  const trxId = String(d.trx_id ?? "");
  const virtualAccountNo = String(d.virtual_account_no ?? "");
  if (!trxId || !virtualAccountNo) {
    throw new Error("Respon Manjo VA tidak menyertakan trx_id atau virtual_account_no.");
  }

  return {
    trxId,
    virtualAccountNo,
    bankCode: String(d.bank_code ?? input.bankCode),
    bankName: String(d.bank_name ?? input.bankCode),
    amount: Number(d.amount ?? input.amount),
    currency: String(d.currency ?? "IDR"),
    status: String(d.status ?? "Pending"),
    type: String(d.type ?? "DYNAMIC"),
    trxDate: String(d.trx_date ?? formatManjoTimestamp()),
    expiredDate: String(d.expired_date ?? expiredDate),
    callbackUrl: String(d.callback_url ?? input.callbackUrl),
    raw: d,
  };
}

// ---------------------------------------------------------------------------
// 2. MANJO QRIS MPM (SNAP BI) — Asymmetric B2B Auth + HMAC-SHA512 Service Sign
// ---------------------------------------------------------------------------

const DEFAULT_MANJO_UAT_SERVER_PUBLIC_KEY_PEM = [
  "-----BEGIN PUBLIC KEY-----",
  "MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAufP9PCdWjnbyhOjaUg2E",
  "Foa/IwLfnR4cwG+zAe8xN+mW4UvU1KFdwm38aRmZGZbnCC3qZ5uBwLcNumwrd0yL",
  "yuXy7MDLOrJoSD5zZIFy7awBNB4w90xr2aOd4wqjjrfpGxLQw3spsomA2gO//WOF",
  "M/phvOt2ZFNyHGL1VIgpaabEdkhuQGds1jZtDef6ftKWZSPxLgSF+oHq+87UTUAu",
  "Lmdm+qFO+0QYRzJEioi80hrPcNYhM7z6AFvxbwT6R/64/d+PaaA0S37SGtD9SYRU",
  "5AoQqc49LX/tmGroDaX+RO5dlKNkJpG53g1ehfJVl0PFAj1dGuBUI7CTeRF8j6RV",
  "BQIDAQAB",
  "-----END PUBLIC KEY-----",
].join("\n");

export function getManjoServerPublicKeyPem(): string {
  const b64 = process.env.MANJO_QRIS_SERVER_PUBLIC_KEY_BASE64?.trim();
  if (b64) {
    try {
      return Buffer.from(b64, "base64").toString("utf8").trim();
    } catch {
      return "";
    }
  }
  const raw = process.env.MANJO_QRIS_SERVER_PUBLIC_KEY?.trim();
  if (raw) {
    return raw.replace(/\\n/g, "\n").trim();
  }
  return isManjoProduction() ? "" : DEFAULT_MANJO_UAT_SERVER_PUBLIC_KEY_PEM;
}

/**
 * Verifikasi X-SIGNATURE asimetris (RSA-SHA256) saat Manjo memanggil
 * endpoint merchant POST /v1.0/access-token/b2b sebelum mengirim QRIS Notify.
 * Mendukung encoding hex maupun base64.
 */
export function verifyManjoB2bSignature(params: {
  clientKey: string;
  timestamp: string;
  receivedSignature: string;
  publicKeyPem?: string;
}): boolean {
  const pubKey = params.publicKeyPem ?? getManjoServerPublicKeyPem();
  const sig = params.receivedSignature.trim();
  if (!pubKey || !params.clientKey || !params.timestamp || !sig) return false;

  const stringToSign = `${params.clientKey}|${params.timestamp}`;

  const tryVerify = (buf: Buffer) => {
    try {
      const verifier = crypto.createVerify("RSA-SHA256");
      verifier.update(stringToSign, "utf8");
      verifier.end();
      return verifier.verify(pubKey, buf);
    } catch {
      return false;
    }
  };

  // Coba hex terlebih dahulu (format utama Manjo), lalu fallback base64 (standar SNAP BI)
  if (/^[0-9a-fA-F]+$/.test(sig) && sig.length % 2 === 0) {
    if (tryVerify(Buffer.from(sig, "hex"))) return true;
  }
  return tryVerify(Buffer.from(sig, "base64"));
}

/**
 * Menerbitkan access token B2B stateless untuk autentikasi inbound SNAP BI Notify dari Manjo.
 */
export function issueManjoInboundB2bToken(
  clientKey: string,
  ttlSeconds = 900,
  secretOverride?: string,
): string {
  const secret =
    secretOverride ?? process.env.MANJO_QRIS_CLIENT_SECRET?.trim() ?? "wiyata-manjo-b2b";
  const exp = Math.floor(Date.now() / 1000) + ttlSeconds;
  const nonce = crypto.randomBytes(12).toString("hex");
  const payload = Buffer.from(
    JSON.stringify({ sub: clientKey, exp, nonce }),
    "utf8",
  ).toString("base64url");
  const mac = crypto
    .createHmac("sha256", secret)
    .update(payload, "utf8")
    .digest("base64url");
  return `${payload}.${mac}`;
}

/**
 * Signature Asimetris (RSASSA-PKCS1-v1_5 SHA-256) untuk Access Token B2B.
 * Spec Manjo: stringToSign = X-CLIENT-KEY + "|" + X-TIMESTAMP
 * Output: lowercase hex (512 karakter untuk key RSA 2048-bit).
 */
export function signManjoB2bToken(
  clientKey: string,
  timestamp: string,
  privateKeyPem: string,
): string {
  const stringToSign = `${clientKey}|${timestamp}`;
  const signer = crypto.createSign("RSA-SHA256");
  signer.update(stringToSign, "utf8");
  signer.end();
  return signer.sign(privateKeyPem, "hex").toLowerCase();
}

/**
 * Signature Simetris (HMAC-SHA512) untuk transaksi layanan SNAP (Generate, Query, Notify).
 * Spec Manjo:
 *   bodyHash = Lowercase(HexEncode(SHA256(minify(RequestBody))))
 *   stringToSign = HTTPMethod + ":" + EndpointUrl + ":" + AccessToken + ":" + bodyHash + ":" + TimeStamp
 *   signature = HMAC_SHA512(clientSecret, stringToSign) (lowercase hex)
 */
export function signManjoSnapService(params: {
  httpMethod: string;
  endpointUrl: string;
  accessToken: string;
  minifiedBody: string;
  timestamp: string;
  clientSecret: string;
}): string {
  const bodyHash = crypto
    .createHash("sha256")
    .update(params.minifiedBody, "utf8")
    .digest("hex")
    .toLowerCase();

  const stringToSign = [
    params.httpMethod.toUpperCase(),
    params.endpointUrl,
    params.accessToken,
    bodyHash,
    params.timestamp,
  ].join(":");

  return crypto
    .createHmac("sha512", params.clientSecret)
    .update(stringToSign, "utf8")
    .digest("hex")
    .toLowerCase();
}

/**
 * Verifikasi header X-SIGNATURE pada webhook QRIS MPM Notify dari Manjo.
 */
export function verifyManjoQrisWebhookSignature(params: {
  httpMethod: string;
  endpointPath: string;
  accessToken: string;
  rawOrMinifiedBody: string;
  timestamp: string;
  receivedSignature: string;
  clientSecret?: string;
}): boolean {
  const secret =
    params.clientSecret ?? process.env.MANJO_QRIS_CLIENT_SECRET?.trim() ?? "";
  if (!secret || !params.receivedSignature) return false;

  // Pastikan body ter-minify (sesuai formula SNAP BI)
  let minified = params.rawOrMinifiedBody;
  try {
    minified = JSON.stringify(JSON.parse(params.rawOrMinifiedBody));
  } catch {
    // Gunakan raw string jika sudah ter-minify atau tidak perlu re-serialize
  }

  const expectedHex = signManjoSnapService({
    httpMethod: params.httpMethod,
    endpointUrl: params.endpointPath,
    accessToken: params.accessToken,
    minifiedBody: minified,
    timestamp: params.timestamp,
    clientSecret: secret,
  });

  // Terima perbandingan hex (case-insensitive) maupun base64 jika provider mengirim base64
  const expectedB64 = Buffer.from(expectedHex, "hex").toString("base64");
  const received = params.receivedSignature.trim();

  const safeEq = (a: string, b: string) => {
    const bufA = Buffer.from(a);
    const bufB = Buffer.from(b);
    if (bufA.length !== bufB.length) return false;
    return crypto.timingSafeEqual(bufA, bufB);
  };

  return (
    safeEq(expectedHex, received.toLowerCase()) || safeEq(expectedB64, received)
  );
}

// Cache access token B2B di memori server (berlaku ~900s, refresh 60s lebih awal)
let cachedQrisToken: { accessToken: string; expiresAtMs: number } | null = null;

export function clearManjoQrisTokenCache(): void {
  cachedQrisToken = null;
}

/**
 * Mendapatkan Access Token B2B dari Manjo SNAP QRIS.
 * Endpoint: POST {MANJO_QRIS_BASE_URL}/v1.0/access-token/b2b
 */
export async function getManjoQrisAccessToken(): Promise<string> {
  if (cachedQrisToken && Date.now() < cachedQrisToken.expiresAtMs) {
    return cachedQrisToken.accessToken;
  }

  const clientKey = process.env.MANJO_QRIS_CLIENT_KEY?.trim() ?? "";
  const privateKeyPem = getManjoQrisPrivateKeyPem();

  if (!clientKey || !privateKeyPem) {
    throw new Error(
      "Kredensial Manjo QRIS (MANJO_QRIS_CLIENT_KEY / Private Key PKCS#8) belum lengkap.",
    );
  }

  const timestamp = formatManjoTimestamp();
  const signature = signManjoB2bToken(clientKey, timestamp, privateKeyPem);

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);

  let res: Response;
  try {
    res = await fetch(`${getManjoQrisBaseUrl()}/v1.0/access-token/b2b`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-TIMESTAMP": timestamp,
        "X-CLIENT-KEY": clientKey,
        "X-SIGNATURE": signature,
      },
      body: JSON.stringify({ grantType: "client_credentials" }),
      cache: "no-store",
      signal: controller.signal,
    });
  } catch (err) {
    const isTimeout = err instanceof Error && err.name === "AbortError";
    throw new Error(
      isTimeout
        ? "Koneksi ke server Manjo QRIS SNAP timeout. Pastikan IP server sudah terdaftar di whitelist Manjo."
        : `Gagal meminta Access Token B2B Manjo: ${err instanceof Error ? err.message : "Network error"}`,
    );
  } finally {
    clearTimeout(timer);
  }

  const json = (await res.json()) as {
    responseCode?: string;
    responseMessage?: string;
    accessToken?: string;
    expiresIn?: string | number;
  };

  if (!res.ok || !json.accessToken) {
    throw new Error(
      `Gagal mendapatkan token B2B Manjo QRIS (${json.responseCode ?? res.status}): ${json.responseMessage ?? "Unauthorized"}`,
    );
  }

  const expiresInSec = Math.max(Number(json.expiresIn ?? 900) - 60, 60);
  cachedQrisToken = {
    accessToken: json.accessToken,
    expiresAtMs: Date.now() + expiresInSec * 1000,
  };

  return json.accessToken;
}

export interface CreateManjoQrisInput {
  partnerReferenceNo: string;
  amount: number;
  prodDesc: string;
  validityPeriodSeconds?: number;
}

export interface ManjoQrisResult {
  referenceNo: string;
  partnerReferenceNo: string;
  externalId: string;
  qrContent: string;
  qrUrl: string | null;
  qrImage: string | null;
  merchantName: string;
  expireDate: string | null;
  expiryDurationSeconds: number;
  amount: number;
  raw: Record<string, unknown>;
}

/**
 * Generate QRIS MPM Dinamis (amount fixed oleh merchant: dynamicAmount = "N").
 * Endpoint: POST {MANJO_QRIS_BASE_URL}/v1.0/qr/qr-mpm-generate
 */
export async function createManjoQrisMpm(
  input: CreateManjoQrisInput,
): Promise<ManjoQrisResult> {
  if (!isManjoQrisConfigured()) {
    throw new Error(
      "Kredensial Manjo QRIS SNAP (CLIENT_KEY, CLIENT_SECRET, PARTNER_ID, MERCHANT_ID, PRIVATE_KEY) belum lengkap.",
    );
  }

  const accessToken = await getManjoQrisAccessToken();
  const clientSecret = process.env.MANJO_QRIS_CLIENT_SECRET!.trim();
  const partnerId = process.env.MANJO_QRIS_PARTNER_ID!.trim();
  const merchantId = process.env.MANJO_QRIS_MERCHANT_ID!.trim();
  const channelId = process.env.MANJO_QRIS_CHANNEL_ID?.trim() || "05";
  const ipAddress = process.env.MANJO_QRIS_IP_ADDRESS?.trim() || "182.10.131.15";
  const storeId = process.env.MANJO_QRIS_STORE_ID?.trim();
  const terminalId = process.env.MANJO_QRIS_TERMINAL_ID?.trim();
  const origin = process.env.NEXT_PUBLIC_APP_URL?.trim();

  const endpointPath = "/v1.0/qr/qr-mpm-generate";
  const timestamp = formatManjoTimestamp();
  const externalId = `WA${Date.now()}${crypto.randomBytes(6).toString("hex")}`.slice(
    0,
    36,
  );
  const validitySec = input.validityPeriodSeconds ?? 3600;

  const requestBody: Record<string, unknown> = {
    partnerReferenceNo: input.partnerReferenceNo.slice(0, 64),
    amount: {
      value: formatManjoAmountDecimal(input.amount),
      currency: "IDR",
    },
    merchantId,
    ...(storeId ? { storeId } : {}),
    ...(terminalId ? { terminalId } : {}),
    validityPeriod: String(validitySec),
    additionalInfo: {
      paymentId: "99",
      dynamicAmount: "N",
      prodDesc: input.prodDesc.slice(0, 100),
    },
  };

  const minifiedBody = JSON.stringify(requestBody);
  const signature = signManjoSnapService({
    httpMethod: "POST",
    endpointUrl: endpointPath,
    accessToken,
    minifiedBody,
    timestamp,
    clientSecret,
  });

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);

  let res: Response;
  try {
    res = await fetch(`${getManjoQrisBaseUrl()}${endpointPath}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
        "X-TIMESTAMP": timestamp,
        "X-SIGNATURE": signature,
        "X-PARTNER-ID": partnerId,
        "X-EXTERNAL-ID": externalId,
        "X-IP-ADDRESS": ipAddress,
        "CHANNEL-ID": channelId,
        ...(origin ? { ORIGIN: origin.replace(/^https?:\/\//, "") } : {}),
      },
      body: minifiedBody,
      cache: "no-store",
      signal: controller.signal,
    });
  } catch (err) {
    const isTimeout = err instanceof Error && err.name === "AbortError";
    throw new Error(
      isTimeout
        ? "Koneksi ke Manjo QRIS Generate timeout."
        : `Gagal membuat QRIS Manjo: ${err instanceof Error ? err.message : "Network error"}`,
    );
  } finally {
    clearTimeout(timer);
  }

  const json = (await res.json()) as Record<string, unknown>;
  const responseCode = String(json.responseCode ?? "");
  if (!res.ok || (responseCode && !responseCode.startsWith("200"))) {
    throw new Error(
      `Manjo QRIS gagal (${responseCode || res.status}): ${String(json.responseMessage ?? "Unknown error")}`,
    );
  }

  const additionalInfo = (json.additionalInfo ?? {}) as Record<string, unknown>;
  const rawQrUrl = typeof json.qrUrl === "string" && json.qrUrl !== "-" ? json.qrUrl : null;
  const rawQrImg = typeof json.qrImage === "string" && json.qrImage !== "-" ? json.qrImage : null;

  return {
    referenceNo: String(json.referenceNo ?? ""),
    partnerReferenceNo: String(json.partnerReferenceNo ?? input.partnerReferenceNo),
    externalId,
    qrContent: String(json.qrContent ?? ""),
    qrUrl: rawQrUrl,
    qrImage: rawQrImg,
    merchantName: String(json.merchantName ?? "Wiyata Edu"),
    expireDate:
      typeof additionalInfo.expireDate === "string"
        ? additionalInfo.expireDate
        : null,
    expiryDurationSeconds: Number(additionalInfo.expiryDuration ?? validitySec),
    amount: input.amount,
    raw: json,
  };
}

export interface QueryManjoQrisInput {
  originalReferenceNo: string;
  originalPartnerReferenceNo: string;
  originalExternalId?: string;
}

export interface ManjoQrisQueryResult {
  responseCode: string;
  responseMessage: string;
  latestTransactionStatus: string;
  transactionStatusDesc: string;
  paidTime: string | null;
  raw: Record<string, unknown>;
}

/**
 * Query status pembayaran QRIS MPM ke Manjo SNAP.
 * Endpoint: POST {MANJO_QRIS_BASE_URL}/v1.0/qr/qr-mpm-query
 */
export async function queryManjoQrisStatus(
  input: QueryManjoQrisInput,
): Promise<ManjoQrisQueryResult> {
  if (!isManjoQrisConfigured()) {
    throw new Error("Kredensial Manjo QRIS SNAP belum dikonfigurasi.");
  }

  const accessToken = await getManjoQrisAccessToken();
  const clientKey = process.env.MANJO_QRIS_CLIENT_KEY!.trim();
  const clientSecret = process.env.MANJO_QRIS_CLIENT_SECRET!.trim();
  const partnerId = process.env.MANJO_QRIS_PARTNER_ID!.trim();
  const merchantId = process.env.MANJO_QRIS_MERCHANT_ID!.trim();
  const channelId = process.env.MANJO_QRIS_CHANNEL_ID?.trim() || "05";
  const ipAddress = process.env.MANJO_QRIS_IP_ADDRESS?.trim() || "182.10.131.15";

  const endpointPath = "/v1.0/qr/qr-mpm-query";
  const timestamp = formatManjoTimestamp();
  const externalId = `WAQ${Date.now()}${crypto.randomBytes(5).toString("hex")}`.slice(
    0,
    36,
  );

  const requestBody: Record<string, unknown> = {
    originalReferenceNo: input.originalReferenceNo,
    originalPartnerReferenceNo: input.originalPartnerReferenceNo,
    ...(input.originalExternalId
      ? { originalExternalId: input.originalExternalId }
      : {}),
    serviceCode: "47",
    merchantId,
    additionalInfo: {
      currency: "IDR",
    },
  };

  const minifiedBody = JSON.stringify(requestBody);
  const signature = signManjoSnapService({
    httpMethod: "POST",
    endpointUrl: endpointPath,
    accessToken,
    minifiedBody,
    timestamp,
    clientSecret,
  });

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);

  let res: Response;
  try {
    res = await fetch(`${getManjoQrisBaseUrl()}${endpointPath}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
        "X-TIMESTAMP": timestamp,
        "X-CLIENT-KEY": clientKey,
        "X-SIGNATURE": signature,
        "X-PARTNER-ID": partnerId,
        "X-EXTERNAL-ID": externalId,
        "X-IP-ADDRESS": ipAddress,
        "CHANNEL-ID": channelId,
      },
      body: minifiedBody,
      cache: "no-store",
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timer);
  }

  const json = (await res.json()) as Record<string, unknown>;
  return {
    responseCode: String(json.responseCode ?? res.status),
    responseMessage: String(json.responseMessage ?? ""),
    latestTransactionStatus: String(json.latestTransactionStatus ?? "03"),
    transactionStatusDesc: String(json.transactionStatusDesc ?? "Pending"),
    paidTime: typeof json.paidTime === "string" ? json.paidTime : null,
    raw: json,
  };
}

