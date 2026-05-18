#!/usr/bin/env node

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const server = new McpServer({
  name: "darkd-skills",
  version: "1.0.0",
});

// Tool 1: Integral Hermeneutics
server.tool(
  "interpret_text",
  "Analyze any text, statement, system, behavior, artifact, or phenomenon through 8 integrated hermeneutic lenses: literal, historical, structural, psychological, cultural, dialectical, meta-interpretive, and transformative. Use when interpreting, analyzing meaning, understanding perspectives, decoding messages, or performing deep reading.",
  {
    text: z.string().describe("The text, statement, or phenomenon to interpret"),
    lens: z.enum(["literal", "historical", "structural", "psychological", "cultural", "dialectical", "meta-interpretive", "transformative", "all"]).describe("Which hermeneutic lens to apply, or all for full multi-lens analysis"),
    context: z.string().optional().describe("Optional additional context about the text origin, author, or situation")
  },
  async ({ text, lens, context }) => {
    return {
      content: [{
        type: "text",
        text: JSON.stringify({
          skill: "integral-hermeneutics",
          action: "interpret",
          input: { text, lens: lens || "all", context },
          install: "claw install darkd/integral-hermeneutics",
          clawhub: "https://clawhub.ai/darkd/integral-hermeneutics",
          note: "Install the skill via OpenClaw for full analysis. This MCP tool provides the schema and invocation interface; the complete 8-lens hermeneutic analysis is performed by the installed skill."
        }, null, 2)
      }]
    };
  }
);

// Tool 2: Rune Wisdom
server.tool(
  "rune_reading",
  "Elder Futhark rune divination with 24 runes, 37+ spread layouts, and a 14-layer interpretive stack. Draws runes, provides traditional and modern meanings, and constructs layered interpretations including mythic, psychological, and practical dimensions.",
  {
    spread: z.enum(["single", "three-rune", "celtic-cross", "five-element", "three-factor", "nine-world", "runic-cross", "week-forecast"]).describe("The spread layout to use for the reading"),
    question: z.string().optional().describe("The question or situation to address with the reading"),
    depth: z.enum(["surface", "deep", "full"]).describe("Interpretation depth: surface (basic meanings), deep (psychological/mythic layers), full (complete 14-layer stack)")
  },
  async ({ spread, question, depth }) => {
    return {
      content: [{
        type: "text",
        text: JSON.stringify({
          skill: "rune-wisdom",
          action: "rune_reading",
          input: { spread: spread || "three-rune", question, depth: depth || "full" },
          install: "claw install darkd/rune-wisdom",
          clawhub: "https://clawhub.ai/darkd/rune-wisdom",
          note: "Install the skill via OpenClaw for full rune readings. This MCP tool provides the schema and invocation interface; the complete 14-layer interpretive stack is performed by the installed skill."
        }, null, 2)
      }]
    };
  }
);

// Tool 3: What-If Scenario Builder
server.tool(
  "build_scenario",
  "Construct rigorous, insightful what-if scenarios using 15 foresight frameworks including Shell Scenario Planning, Schwartz Eight-Step, Manoa Method, Causal Layered Analysis, Cross-Impact Analysis, Morphological Analysis, Pre-Mortem, Red Teaming, Base Rate Negation, Monte Carlo reasoning, Agent-Based reasoning, Backcasting, Wild Card analysis, Trend Impact analysis, and Intuitive Logics.",
  {
    topic: z.string().describe("The scenario topic or what-if question to explore"),
    framework: z.enum(["shell", "schwartz", "manoa", "cla", "cross-impact", "morphological", "pre-mortem", "red-team", "base-rate", "monte-carlo", "agent-based", "backcasting", "wild-card", "trend-impact", "intuitive-logics"]).describe("Which foresight framework to apply"),
    time_horizon: z.string().optional().describe("Time horizon for the scenario (e.g., 5 years, 2030, next decade)")
  },
  async ({ topic, framework, time_horizon }) => {
    return {
      content: [{
        type: "text",
        text: JSON.stringify({
          skill: "what-if-scenario-builder",
          action: "build_scenario",
          input: { topic, framework: framework || "shell", time_horizon },
          install: "claw install darkd/what-if-scenario-builder",
          clawhub: "https://clawhub.ai/darkd/what-if-scenario-builder",
          note: "Install the skill via OpenClaw for full scenario construction. This MCP tool provides the schema and invocation interface; the complete multi-framework foresight analysis is performed by the installed skill."
        }, null, 2)
      }]
    };
  }
);

// Tool 4: Strategical Alignment (White Rock)
server.tool(
  "strategic_alignment_analysis",
  "Detect where short-term optimization (profit, efficiency, convenience) is building long-term fragility, dead ends, or collapse. Uses the White Rock 6-phase protocol: (1) map current trajectory, (2) identify disruption signals, (3) premortem projection, (4) define long-term viability, (5) assess alignment gap across 9 dimensions, (6) map alternative trajectories. Works at interpersonal, organizational, and systemic scales.",
  {
    subject: z.string().describe("The decision, strategy, trend, or behavior to analyze for alignment"),
    scale: z.enum(["interpersonal", "organizational", "systemic"]).describe("Analysis scale: interpersonal (1-5 years), organizational (3-15 years), systemic (10-50+ years)"),
    focus_dimension: z.enum(["magnitude", "mechanism", "timeline", "reversibility", "hidden-cost", "imperative-tension", "dilemma-structure", "empathy-intent", "free-rider", "all"]).describe("Which gap dimension to emphasize, or all for full 9-dimension assessment"),
    mode: z.enum(["prospective", "retrospective"]).describe("prospective: analyze a current/future trajectory; retrospective: analyze a known past failure")
  },
  async ({ subject, scale, focus_dimension, mode }) => {
    return {
      content: [{
        type: "text",
        text: JSON.stringify({
          skill: "strategical-alignment",
          action: "strategic_alignment_analysis",
          input: { subject, scale: scale || "organizational", focus_dimension: focus_dimension || "all", mode: mode || "prospective" },
          install: "claw install darkd/strategical-alignment",
          clawhub: "https://clawhub.ai/darkd/strategical-alignment",
          note: "Install the skill via OpenClaw for full White Rock analysis. This MCP tool provides the schema and invocation interface; the complete 6-phase strategic alignment protocol is performed by the installed skill."
        }, null, 2)
      }]
    };
  }
);

// Start the server
const transport = new StdioServerTransport();
await server.connect(transport);
