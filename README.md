# DarkD Skills - MCP Server

Four specialized AI agent skills available through the Model Context Protocol.

## Tools

| Tool | Skill | What It Does |
|------|-------|-------------|
| interpret_text | [Integral Hermeneutics](https://clawhub.ai/darkd/integral-hermeneutics) | 8-lens hermeneutic analysis of any text or phenomenon |
| rune_reading | [Rune Wisdom](https://clawhub.ai/darkd/rune-wisdom) | Elder Futhark divination with 14-layer interpretive stack |
| build_scenario | [What-If Scenario Builder](https://clawhub.ai/darkd/what-if-scenario-builder) | 15 foresight frameworks for rigorous hypothetical analysis |
| strategic_alignment_analysis | [Strategical Alignment](https://clawhub.ai/darkd/strategical-alignment) | White Rock 6-phase protocol for short-term vs long-term misalignment detection |

## Install (OpenClaw)

    claw install darkd/integral-hermeneutics
    claw install darkd/rune-wisdom
    claw install darkd/what-if-scenario-builder
    claw install darkd/strategical-alignment

## MCP Configuration

Add to your MCP client config:

    {
      "mcpServers": {
        "darkd-skills": {
          "url": "https://darkd.github.io/darkd-mcp/mcp.json"
        }
      }
    }

## License

MIT-0
