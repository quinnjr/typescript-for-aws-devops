# TypeScript for AWS DevOps - Companion Code

This repository contains the companion code for the book **TypeScript for AWS DevOps**.

## Projects

| Directory | Description | Chapters |
|-----------|-------------|----------|
| `awsops-cli/` | DevOps CLI tool for common AWS tasks | 5-7 |
| `deployment-api/` | Serverless deployment tracking API | 8-10 |
| `infra-cdk/` | AWS CDK infrastructure project | 11-14 |
| `infra-pulumi/` | Pulumi infrastructure (bonus) | 15 |

## Prerequisites

- Node.js 18+
- AWS CLI configured with credentials
- AWS CDK CLI (`npm install -g aws-cdk`)
- Pulumi CLI (for bonus chapter)

## Getting Started

```bash
# Clone the repository
git clone https://github.com/quinnjr/typescript-for-aws-devops.git
cd typescript-for-aws-devops

# Navigate to a project
cd awsops-cli

# Install dependencies
npm install

# Build
npm run build

# Run tests
npm test
```

## Project Structure

Each project is self-contained with its own:
- `package.json` - Dependencies and scripts
- `tsconfig.json` - TypeScript configuration
- `src/` - Source code
- `tests/` - Test files

## License

MIT
