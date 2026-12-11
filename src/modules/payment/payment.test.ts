import { describe, expect, it } from "vitest";
import crypto from "crypto";

import {
  formatManjoAmountDecimal,
  formatManjoTimestamp,
  issueManjoInboundB2bToken,
  signManjoB2bToken,
  signManjoSnapService,
  verifyManjoB2bSignature,
  verifyManjoQrisWebhookSignature,
} from "@/lib/manjo";
import { PRODUCTS, getProduct } from "@/modules/payment/domain/products";
import {
  mapManjoQrisStatus,
  mapManjoVaStatus,
} from "@/modules/payment/domain/status";

describe("Payment Domain & Products", () => {
  it("contains valid products with correct prices", () => {
    expect(PRODUCTS["skd-intensif"]).toBeDefined();
    expect(PRODUCTS["skd-intensif"].price).toBe(299_000);
    expect(PRODUCTS["skd-premium"].price).toBe(499_000);
    expect(PRODUCTS["tryout-bundle"].price).toBe(149_000);
  });

  it("getProduct returns correct product or null for invalid ID", () => {
    expect(getProduct("skd-intensif")?.name).toBe("Paket Intensif SKD CPNS");
    expect(getProduct("invalid-product")).toBeNull();
  });
});

describe("Manjo Status Mapping", () => {
  it("maps Manjo VA numeric callback status values correctly", () => {
    expect(mapManjoVaStatus(0)).toEqual({ status: "pending", label: "Pending" });
    expect(mapManjoVaStatus(1)).toEqual({ status: "failed", label: "Reject" });
    expect(mapManjoVaStatus(2)).toEqual({ status: "cancelled", label: "Cancel" });
    expect(mapManjoVaStatus(3)).toEqual({ status: "expired", label: "Expired" });
    expect(mapManjoVaStatus(4)).toEqual({ status: "pending", label: "Obscure" });
    expect(mapManjoVaStatus(5)).toEqual({ status: "paid", label: "Completed" });
  });

  it("maps Manjo QRIS Query and Notification status values correctly", () => {
    expect(mapManjoQrisStatus("00", "Success", "query")).toBe("paid");
    expect(mapManjoQrisStatus("03", "Pending", "query")).toBe("pending");
    expect(mapManjoQrisStatus("04", "Refunded", "query")).toBe("refunded");
    expect(mapManjoQrisStatus("05", "Canceled", "query")).toBe("cancelled");
    expect(mapManjoQrisStatus("06", "Failed", "query")).toBe("failed");

    // Notification endpoint (handles both code & SUCCESS desc)
    expect(mapManjoQrisStatus("00", undefined, "notify")).toBe("paid");
    expect(mapManjoQrisStatus("03", undefined, "notify")).toBe("paid");
    expect(mapManjoQrisStatus("06", "SUCCESS", "notify")).toBe("paid");
    expect(mapManjoQrisStatus("04", undefined, "notify")).toBe("pending");
  });
});

describe("Manjo Cryptography & Formatting", () => {
  it("formats WIB timestamp and IDR amount per Manjo SNAP spec", () => {
    const fixedDate = new Date("2026-12-02T14:30:05.000Z");
    expect(formatManjoTimestamp(fixedDate)).toBe("2026-12-02T21:30:05+07:00");
    expect(formatManjoAmountDecimal(299000)).toBe("299000.00");
  });

  it("signs B2B Access Token with RSASSA-PKCS1-v1_5 SHA-256 lowercase hex (512 chars for 2048-bit RSA)", () => {
    const { privateKey, publicKey } = crypto.generateKeyPairSync("rsa", {
      modulusLength: 2048,
      publicKeyEncoding: { type: "spki", format: "pem" },
      privateKeyEncoding: { type: "pkcs8", format: "pem" },
    });

    const clientKey = "EP9613058999";
    const timestamp = "2026-12-02T21:30:05+07:00";
    const sigHex = signManjoB2bToken(clientKey, timestamp, privateKey);

    expect(sigHex).toMatch(/^[0-9a-f]{512}$/);

    const verifier = crypto.createVerify("RSA-SHA256");
    verifier.update(`${clientKey}|${timestamp}`, "utf8");
    verifier.end();
    expect(verifier.verify(publicKey, Buffer.from(sigHex, "hex"))).toBe(true);

    // Inbound B2B signature verification supports both hex and base64 encodings
    expect(
      verifyManjoB2bSignature({
        clientKey,
        timestamp,
        receivedSignature: sigHex,
        publicKeyPem: publicKey,
      }),
    ).toBe(true);
    expect(
      verifyManjoB2bSignature({
        clientKey,
        timestamp,
        receivedSignature: Buffer.from(sigHex, "hex").toString("base64"),
        publicKeyPem: publicKey,
      }),
    ).toBe(true);
    expect(
      verifyManjoB2bSignature({
        clientKey,
        timestamp,
        receivedSignature: "deadbeef",
        publicKeyPem: publicKey,
      }),
    ).toBe(false);

    const token = issueManjoInboundB2bToken(clientKey, 900, "test-secret");
    expect(token.split(".")).toHaveLength(2);
  });

  it("signs and verifies QRIS SNAP HMAC-SHA512 webhook signature", () => {
    const clientSecret = "uat-secret-12345";
    const accessToken = "eyJhbGciOiJIUzI1NiJ9.dummy";
    const timestamp = "2026-12-02T21:35:00+07:00";
    const endpointPath = "/v1.0/qr/qr-mpm-notify";
    const bodyObj = {
      originalReferenceNo: "A0000021383",
      originalPartnerReferenceNo: "WA-SKD-INTENSIF-12345678",
      latestTransactionStatus: "00",
      transactionStatusDesc: "SUCCESS",
    };
    const minifiedBody = JSON.stringify(bodyObj);

    const expectedSig = signManjoSnapService({
      httpMethod: "POST",
      endpointUrl: endpointPath,
      accessToken,
      minifiedBody,
      timestamp,
      clientSecret,
    });

    expect(
      verifyManjoQrisWebhookSignature({
        httpMethod: "POST",
        endpointPath,
        accessToken,
        rawOrMinifiedBody: JSON.stringify(bodyObj, null, 2),
        timestamp,
        receivedSignature: expectedSig,
        clientSecret,
      }),
    ).toBe(true);

    expect(
      verifyManjoQrisWebhookSignature({
        httpMethod: "POST",
        endpointPath,
        accessToken,
        rawOrMinifiedBody: minifiedBody,
        timestamp,
        receivedSignature: "deadbeef",
        clientSecret,
      }),
    ).toBe(false);
  });
});
