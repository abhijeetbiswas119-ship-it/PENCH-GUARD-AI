/**
 * Server-side AI behaviour analysis for PenchGuard AI.
 *
 * Runs a camera-trap crop through the Lovable AI Gateway and returns a
 * NON-DIAGNOSTIC, evidence-first behavioural estimate. The model is instructed
 * never to claim emotions or diagnose medical conditions, and to fall back to
 * "insufficient" whenever the image does not support an estimate.
 */

import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const AnalyzeInput = z.object({
  /** data:image/...;base64,... of the camera-trap frame */
  imageDataUrl: z.string().min(32),
  tigerId: z.string().min(1),
  station: z.string().min(1),
  timestamp: z.string().min(1),
  history: z.string().default(""),
});

export type BehaviourAiResult = {
  image_quality: "Good" | "Moderate" | "Poor";
  body_visibility_percent: number;
  face_visibility_percent: number;
  observed_posture_signals: string[];
  posture_label: string;
  posture_confidence: number;
  observed_facial_cues: string[];
  facial_interpretation: string;
  facial_confidence: number;
  anomaly_detected: boolean;
  anomaly_observation: string | null;
  anomaly_confidence: number;
  behaviour_state: "routine" | "attentive" | "deviation" | "insufficient";
  behaviour_label: string;
  behaviour_confidence: number;
  behaviour_reason: string;
  evidence: string[];
  recommended_action: string;
};

const schema = {
  type: "object",
  additionalProperties: false,
  properties: {
    image_quality: { type: "string", enum: ["Good", "Moderate", "Poor"] },
    body_visibility_percent: { type: "number" },
    face_visibility_percent: { type: "number" },
    observed_posture_signals: { type: "array", items: { type: "string" } },
    posture_label: { type: "string" },
    posture_confidence: { type: "number" },
    observed_facial_cues: { type: "array", items: { type: "string" } },
    facial_interpretation: { type: "string" },
    facial_confidence: { type: "number" },
    anomaly_detected: { type: "boolean" },
    anomaly_observation: { type: ["string", "null"] },
    anomaly_confidence: { type: "number" },
    behaviour_state: {
      type: "string",
      enum: ["routine", "attentive", "deviation", "insufficient"],
    },
    behaviour_label: { type: "string" },
    behaviour_confidence: { type: "number" },
    behaviour_reason: { type: "string" },
    evidence: { type: "array", items: { type: "string" } },
    recommended_action: { type: "string" },
  },
  required: [
    "image_quality",
    "body_visibility_percent",
    "face_visibility_percent",
    "observed_posture_signals",
    "posture_label",
    "posture_confidence",
    "observed_facial_cues",
    "facial_interpretation",
    "facial_confidence",
    "anomaly_detected",
    "anomaly_observation",
    "anomaly_confidence",
    "behaviour_state",
    "behaviour_label",
    "behaviour_confidence",
    "behaviour_reason",
    "evidence",
    "recommended_action",
  ],
} as const;

const SYSTEM = `You are the behaviour-analysis engine of PenchGuard AI, a wildlife decision-support tool used by Indian forest officers.

You analyse a single camera-trap image of a tiger and return conservative, non-diagnostic observations.

Hard rules:
1. NEVER claim to know the tiger's emotions. Use conservative phrasing: "appears attentive", "appears relaxed", "possible alert state", "insufficient evidence".
2. NEVER diagnose diseases or medical conditions. Visible abnormalities are reported only as a "potential visible anomaly" requiring field verification.
3. NEVER produce a behaviour estimate from an unclear image. If body visibility is below ~60% or the subject is heavily blurred/obscured, set behaviour_state to "insufficient", behaviour_confidence to 0 and explain why.
4. Separate OBSERVED signals (what is literally visible: posture, head orientation, ear position, tail position, gait, surroundings) from AI INTERPRETATION.
5. Only use "deviation" when MULTIPLE observable signals support it (e.g. abnormal gait plus visible injury, or a repeated unusual posture in the supplied history). Never from a facial cue alone.
6. Confidence values are integers 0-100 and must be honest about uncertainty.
7. evidence must be short factual bullet strings explaining WHY the estimate was produced.
8. recommended_action is a short operational next step for a forest officer.`;

export const analyzeTigerBehaviour = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => AnalyzeInput.parse(input))
  .handler(async ({ data }): Promise<BehaviourAiResult> => {
    const apiKey = process.env["LOVABLE_API_KEY"];
    if (!apiKey) throw new Error("AI is not configured for this deployment (missing API key).");

    const res = await fetch("https://ai.gateway.lovable.dev/v1/responses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Lovable-API-Key": apiKey,
        "X-Lovable-AIG-SDK": "fetch",
      },
      body: JSON.stringify({
        model: "openai/gpt-5.6-sol",
        stream: true,
        instructions: SYSTEM,
        input: [
          {
            role: "user",
            content: [
              {
                type: "input_text",
                text: `Analyse this camera-trap frame.\nTiger ID: ${data.tigerId}\nCamera station: ${data.station}\nTimestamp: ${data.timestamp}\nPrevious sighting history: ${data.history || "no prior history supplied"}\n\nReturn observed signals, a conservative interpretation, any potential visible anomaly, and a behaviour state with confidence.`,
              },
              { type: "input_image", image_url: data.imageDataUrl },
            ],
          },
        ],
        text: {
          format: {
            type: "json_schema",
            name: "tiger_behaviour_estimate",
            strict: true,
            schema,
          },
        },
      }),
    });

    if (!res.ok || !res.body) {
      const body = await res.text().catch(() => "");
      if (res.status === 429) throw new Error("AI is rate limited right now. Try again shortly.");
      if (res.status === 402)
        throw new Error("AI credits are exhausted for this workspace. Add credits to continue.");
      throw new Error(`AI analysis failed (${res.status}). ${body.slice(0, 300)}`);
    }

    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
    let text = "";

    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split("\n");
      buffer = lines.pop() ?? "";
      for (const line of lines) {
        if (!line.startsWith("data:")) continue;
        const payload = line.slice(5).trim();
        if (!payload || payload === "[DONE]") continue;
        try {
          const evt = JSON.parse(payload) as {
            type?: string;
            delta?: string;
            response?: { output_text?: string };
          };
          if (evt.type === "response.output_text.delta" && typeof evt.delta === "string") {
            text += evt.delta;
          } else if (evt.type === "response.completed" && evt.response?.output_text) {
            if (!text) text = evt.response.output_text;
          }
        } catch {
          /* ignore keep-alive / partial frames */
        }
      }
    }

    if (!text.trim()) throw new Error("The AI returned no analysis for this image.");

    try {
      return JSON.parse(text) as BehaviourAiResult;
    } catch {
      throw new Error("The AI response could not be read as a behaviour estimate.");
    }
  });
