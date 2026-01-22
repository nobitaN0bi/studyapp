# Agent Configuration Files

This directory contains all specialized agent configuration files that can be copied to any Antigravity project. Each agent file defines expertise, technology preferences, and best practices for different development roles.

## 📋 Complete Agent List

### Backend Development

- **[backend-developer.md](./backend-developer.md)** - Backend development specialist
- **[python-engineer.md](./python-engineer.md)** - Python-specific engineering
- **[deployment-engineer.md](./deployment-engineer.md)** - Deployment and infrastructure
- **[devops-engineer.md](./devops-engineer.md)** - DevOps and CI/CD workflows

### Frontend Development

- **[frontend-developer.md](./frontend-developer.md)** - Frontend UI/UX development
- **[nextjs-developer.md](./nextjs-developer.md)** - Next.js specialist
- **[fullstack-engineer.md](./fullstack-engineer.md)** - Full-stack development

### AI & Machine Learning

- **[ai-engineer.md](./ai-engineer.md)** - AI integration and deployment
- **[llm-engineer.md](./llm-engineer.md)** - LLM and language model specialist
- **[prompt-engineer.md](./prompt-engineer.md)** - Prompt engineering and optimization
- **[machine-learning-engineer.md](./machine-learning-engineer.md)** - ML model development
- **[mlops-engineer.md](./mlops-engineer.md)** - MLOps and model deployment

### Specialized Agents

- **[sales-engineer.md](./sales-engineer.md)** - Technical sales and GTM strategy
- **[gtm_vc_pitch_agent.md](./gtm_vc_pitch_agent.md)** - VC pitch and GTM planning
- **[hunyuan_video_agent.md](./hunyuan_video_agent.md)** - Video generation specialist

---

## 🚀 Quick Start

### Copy to New Project

```bash
# Copy the entire .agent directory to your new project
cp -r /path/to/ai-podcast-clipper-saas/.agent /path/to/new-project/
```

### Use in Antigravity

Simply reference the agent in your prompts:

```
"Act as the backend-developer from .agent/agents/backend-developer.md"
```

Or for multiple agents:

```
"Use llm-engineer for the AI pipeline and devops-engineer for deployment"
```

---

## 📊 Agent Selection Guide

| Task Type | Recommended Agent(s) |
|-----------|---------------------|
| Backend API | `backend-developer` |
| Python services | `python-engineer` |
| React/Next.js UI | `frontend-developer`, `nextjs-developer` |
| Complete feature | `fullstack-engineer` |
| LLM integration | `llm-engineer`, `ai-engineer` |
| Prompt optimization | `prompt-engineer` |
| ML model training | `machine-learning-engineer` |
| Model serving | `mlops-engineer` |
| CI/CD pipeline | `devops-engineer`, `deployment-engineer` |
| Business strategy | `sales-engineer`, `gtm_vc_pitch_agent` |
| Video AI | `hunyuan_video_agent` |

---

## 💡 Usage Patterns

### Single Agent (Focused Work)

```
"Using the python-engineer agent, refactor the API to use async/await"
```

### Multi-Agent (Complex Features)

```
"Use llm-engineer to integrate OpenAI API, then use devops-engineer to deploy it on Modal"
```

### Sequential Handoff

```
"Use frontend-developer to build the component, then fullstack-engineer to connect it to the backend"
```

---

## 🎯 Best Practices

1. **Start Specific**: Use specialized agents (e.g., `nextjs-developer`) over general ones
2. **Combine Wisely**: Use 2-3 agents max per task to avoid conflicting approaches
3. **Update Regularly**: Keep agents updated with your team's evolving practices
4. **Fork When Needed**: Customize agents for project-specific requirements
5. **Version Control**: Track agent changes in git like any other code

---

## 📁 Directory Structure

```
.agent/
└── agents/
    ├── README.md (this file)
    ├── backend-developer.md
    ├── python-engineer.md
    ├── deployment-engineer.md
    ├── devops-engineer.md
    ├── frontend-developer.md
    ├── nextjs-developer.md
    ├── fullstack-engineer.md
    ├── ai-engineer.md
    ├── llm-engineer.md
    ├── prompt-engineer.md
    ├── machine-learning-engineer.md
    ├── mlops-engineer.md
    ├── sales-engineer.md
    ├── gtm_vc_pitch_agent.md
    └── hunyuan_video_agent.md
```

---

## ✨ Copy Command for New Projects

```bash
# One-liner to copy all agents to a new project
cp -r .agent ~/path/to/new-project/ && echo "✅ Agents copied successfully!"
```

---

**Total Agents**: 15  
**Last Updated**: 2025-12-23  
**Project**: AI Podcast Clipper SaaS
