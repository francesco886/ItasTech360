# 🤝 Contributing to InsurTech360

Thank you for your interest in contributing to InsurTech360! This document provides guidelines and instructions for contributing.

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Workflow](#development-workflow)
- [Coding Standards](#coding-standards)
- [Commit Guidelines](#commit-guidelines)
- [Pull Request Process](#pull-request-process)
- [Testing Requirements](#testing-requirements)

## 🤝 Code of Conduct

We are committed to providing a welcoming and inclusive environment. Please:

- Be respectful and considerate
- Welcome newcomers and help them get started
- Provide constructive feedback
- Focus on what is best for the community
- Show empathy towards other community members

## 🚀 Getting Started

1. **Fork the repository**
   ```bash
   # Click the "Fork" button on GitHub
   ```

2. **Clone your fork**
   ```bash
   git clone https://github.com/YOUR_USERNAME/POC_APP.git
   cd POC_APP
   ```

3. **Add upstream remote**
   ```bash
   git remote add upstream https://github.com/ORIGINAL_OWNER/POC_APP.git
   ```

4. **Set up development environment**
   ```bash
   ./setup.sh
   ```

## 💻 Development Workflow

1. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   # or
   git checkout -b fix/bug-description
   ```

2. **Make your changes**
   - Write clean, readable code
   - Follow the coding standards
   - Add tests for new features
   - Update documentation as needed

3. **Test your changes**
   ```bash
   # Run unit tests
   npm test  # or pytest, go test
   
   # Run integration tests
   docker compose -f docker-compose.test.yml up
   
   # Run linters
   npm run lint  # or flake8, golangci-lint
   ```

4. **Commit your changes**
   ```bash
   git add .
   git commit -m "feat: add amazing feature"
   ```

5. **Keep your fork updated**
   ```bash
   git fetch upstream
   git rebase upstream/main
   ```

6. **Push to your fork**
   ```bash
   git push origin feature/amazing-feature
   ```

7. **Create a Pull Request**
   - Go to GitHub and create a PR
   - Fill in the PR template
   - Wait for review

## 📝 Coding Standards

### TypeScript/JavaScript (Node.js Services)

```typescript
// Use TypeScript for all new code
// Follow ESLint rules
// Use async/await instead of callbacks
// Add JSDoc comments for public APIs

/**
 * Process a claim submission
 * @param claimData - The claim data to process
 * @returns Promise with processed claim
 */
async function processClaim(claimData: ClaimData): Promise<ProcessedClaim> {
  // Implementation
}
```

### Python (AI Services)

```python
# Follow PEP 8 style guide
# Use type hints
# Add docstrings for all public functions
# Use async/await for I/O operations

async def analyze_damage(image_data: bytes) -> DamageAnalysis:
    """
    Analyze vehicle damage from image data.
    
    Args:
        image_data: Raw image bytes
        
    Returns:
        DamageAnalysis object with detected parts and severity
    """
    # Implementation
```

### Go (IoT Services)

```go
// Follow Go conventions
// Use gofmt for formatting
// Add comments for exported functions
// Use context for cancellation

// ProcessSensorData processes incoming sensor readings
func ProcessSensorData(ctx context.Context, data *SensorData) (*ProcessedData, error) {
    // Implementation
}
```

### General Guidelines

- **Keep functions small** (< 50 lines)
- **Use meaningful variable names**
- **Avoid deep nesting** (max 3 levels)
- **Write self-documenting code**
- **Add comments for complex logic**
- **Handle errors properly**
- **Log important events**

## 📦 Commit Guidelines

We follow [Conventional Commits](https://www.conventionalcommits.org/):

```
type(scope): subject

body

footer
```

### Types

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks
- `perf`: Performance improvements
- `ci`: CI/CD changes

### Examples

```bash
feat(claims): add AI damage assessment endpoint

Implement computer vision pipeline for vehicle damage detection.
Uses YOLO v8 for object detection and custom classifier for severity.

Closes #123

---

fix(user-service): resolve JWT token expiration issue

Fixed bug where refresh tokens were not properly invalidated.

---

docs(readme): update quick start guide

Added troubleshooting section and clarified Docker requirements.
```

## 🔄 Pull Request Process

1. **Ensure CI passes**
   - All tests must pass
   - No linting errors
   - Code coverage maintained

2. **Update documentation**
   - Update README if needed
   - Add/update API documentation
   - Include code comments

3. **PR Description**
   - Clear title following commit convention
   - Description of changes
   - Screenshots for UI changes
   - Related issue numbers

4. **Review Process**
   - Wait for review from maintainers
   - Address feedback promptly
   - Make requested changes
   - Keep discussion professional

5. **Merging**
   - PRs require at least 1 approval
   - Squash and merge for feature branches
   - Maintain clean commit history

## 🧪 Testing Requirements

### Unit Tests

Required for:
- All new functions/methods
- Bug fixes
- Critical business logic

```typescript
// Example test
describe('ClaimsService', () => {
  it('should process valid claim', async () => {
    const claim = await claimsService.process(validClaimData);
    expect(claim.status).toBe('approved');
  });
});
```

### Integration Tests

Required for:
- API endpoints
- Database interactions
- External service integrations

### Test Coverage

- Minimum 80% code coverage
- 100% for critical paths
- Include edge cases

## 📚 Documentation

### Code Documentation

- JSDoc/docstrings for all public APIs
- README for each service
- Architecture decision records (ADRs)

### API Documentation

- OpenAPI/Swagger specs
- Request/response examples
- Authentication details
- Error codes

## 🐛 Reporting Bugs

### Before Submitting

- Check existing issues
- Test on latest version
- Gather relevant information

### Bug Report Template

```markdown
**Describe the bug**
A clear description of the bug.

**To Reproduce**
Steps to reproduce:
1. Go to '...'
2. Click on '...'
3. See error

**Expected behavior**
What should happen.

**Screenshots**
If applicable.

**Environment:**
- OS: [e.g., macOS 14]
- Browser: [e.g., Chrome 120]
- Version: [e.g., 1.0.0]

**Additional context**
Any other relevant information.
```

## 💡 Feature Requests

Use GitHub Issues with:
- Clear description
- Use cases
- Proposed solution
- Alternative solutions
- Additional context

## 🏆 Recognition

Contributors will be:
- Listed in CONTRIBUTORS.md
- Mentioned in release notes
- Invited to contributor discussions

## 📞 Getting Help

- **GitHub Discussions**: For questions
- **Slack**: Join our community
- **Email**: dev@insurtech360.com

## 📄 License

By contributing, you agree that your contributions will be licensed under the same license as the project.

---

Thank you for contributing to InsurTech360! 🎉
