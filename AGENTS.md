# AGENTS.md - Guide for Agentic Coding Agents

## Project Overview
This repository contains Clash proxy rule configurations and JavaScript configuration generators. The JS files modify and extend base Clash/Mihomo configurations with DNS settings, proxy groups, and routing rules.

## Development Commands
No build, test, or lint commands are defined. This is a configuration-only repository with:
- JavaScript config generators (parser/*.js and root .js files)
- YAML configuration files (.yaml)

## Code Style Guidelines

### JavaScript Files

#### Constants and Variables
- Use `const` exclusively for all variable declarations
- No `let` or `var` usage
- Define all configuration constants at module level before main() function

#### Object and Array Operations
- Use spread operator (...) for object composition: `{ ...baseConfig, ...overrides }`
- Use array spread for combining arrays: `[...domestic, ...foreign]`
- Prefer Object.keys() for checking object properties

#### Property Access
- Use optional chaining (?.) for safe access: `config?.proxies?.length`
- Use nullish coalescing (??) for defaults: `count ?? 0`
- Use bracket notation for keys with special characters: `config["proxy-providers"]`

#### Functions
- Use traditional function syntax (not arrow functions): `function main(config) { }`
- Single main() function as entry point that receives and returns config object
- Throw Error() for validation failures

#### Naming Conventions
- Variables/constants: camelCase (dnsConfig, ruleProviders, proxyGroups)
- Object keys for Clash config: kebab-case (enhanced-mode, fake-ip-range, rule-providers)
- Group names: Use emojis with Chinese text (🚀 默认代理, 📹 YouTube)
- URLs: Use lowercase for domains, appropriate capitalization for paths

#### Comments
- Use inline Chinese comments to explain configuration sections
- Use `//` for single-line comments in JS files
- Add brief comments after DNS server URLs identifying providers
- Section separators with `// 国内DNS服务器`, `// 规则集配置`, etc.

#### Formatting
- Use 2-space indentation
- No trailing semicolons (most statements omit them)
- Place each object/array element on its own line for multi-item structures
- Use trailing commas in multi-line arrays and objects

#### Configuration Patterns
- Define anchor objects for common configurations: `const ruleProviderCommon = { type: "http", format: "yaml", interval: 86400 }`
- Apply anchors with spread: `{ ...ruleProviderCommon, behavior: "domain", url: "..." }`
- Group related configurations logically (DNS, rule providers, rules, proxy groups)
- Include extensive fake-ip-filter lists for local domains

#### Error Handling
- Validate config input in main() function
- Check proxy count and proxy provider count
- Throw descriptive errors: `throw new Error("配置文件中未找到任何代理")`

### YAML Files

#### Formatting
- Use consistent indentation (prefer 2-space)
- Use hyphens (-) for list items
- Use colons and spaces for key-value pairs
- Keep related properties grouped together

#### Comments
- Use `#` for comments
- Include Chinese comments explaining configuration sections
- Add usage notes at top of file

#### Configuration Structure
- Follow Clash/Mihomo config hierarchy: proxy-providers -> proxies -> proxy-groups -> rules -> rule-providers
- Use YAML anchors (&) and aliases (*) for shared configurations
- Reference anchors with merge (<<) for inheritance

## Specific Configurations

### DNS Configuration
- Use fake-ip mode with comprehensive filter list
- Include: *.lan, *.local, Windows/Microsoft connectivity domains, QQ/WeChat local domains
- Separate domestic and foreign DNS servers
- Use DNS-over-HTTPS (DoH) endpoints

### Proxy Groups
- Include emoji in group names
- Mix select, fallback, url-test, and load-balance types
- Use regex filters for country-based node selection
- Set appropriate intervals (300s) and tolerance values

### Rule Providers
- Source from MetaCubeX, Loyalsoldier, blackmatrix7
- Use multiple formats: mrs (Meta-Rule-Sets), yaml, text
- Update interval: 86400 seconds (daily)
- Behaviors: domain, ipcidr, classical

### Rules
- Order rules from specific to general
- Use RULE-SET for referencing providers
- Include no-resolve flag for IP rules
- End with MATCH rule as fallback

## File Organization
- Root directory: main configuration YAML files
- parser/ directory: JavaScript rule generators (commonRules1.js, commonRules2.js)
- Each JS file exports a main() function that modifies config

## Working with This Codebase
- When modifying JS config generators, maintain the main() function signature
- Keep DNS filter lists comprehensive
- Validate that proxy group names match rule references
- Test changes with actual Clash/Mihomo clients
- Preserve Chinese comments for maintainability
