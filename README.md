# Numerate

Numerate is a responsive stock-profit calculator that helps users estimate the
future value of an investment, expected profit, tax, and effective gain after
tax.

<p align="center">
  <img src="./public/Numerate1.png" alt="Numerate stock-profit calculator interface" width="100%">
</p>

## Try it

- **Live app:** https://numerate-stocks.vercel.app/
- **Repository:** https://github.com/Deep0902/Numerate
- **Case study:** https://deeprakesh.vercel.app/portfolio/numerate-stocks

## What Numerate can calculate

- Future investment amount from the current amount and expected profit percentage
- Profit or loss before tax
- Estimated tax payable at the current 20% calculator rate
- Effective gain or loss after tax
- Expected future stock price
- Approximate number of shares that can be bought with the investment amount

The calculator is intended for planning and educational use. It is not financial,
tax, or investment advice, and its tax estimate should not be treated as an
official tax calculation.

## Run locally

### Prerequisites

- Node.js 20.9 or newer
- npm
- Git

### Steps

1. Clone the repository:

   ```bash
   git clone https://github.com/Deep0902/Numerate.git
   cd Numerate
   ```

2. Install the locked dependencies:

   ```bash
   npm ci
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open http://localhost:3000 in a browser.

## Available scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create a production build |
| `npm run start` | Run the production build |
| `npm run lint` | Run ESLint checks |

Before publishing a change, run:

```bash
npm run lint
npm run build
```

## Technology

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- Motion
- Progressive Web App support

## Repository setup and publishing

The following checklist is for the repository owner.

### 1. Create or confirm the GitHub repository

- **Repository name:** `Numerate`
- **Owner:** `Deep0902`
- **Visibility:** Choose Public for a public project.
- **Description:** `A responsive stock-profit calculator for estimating future value, tax, and effective gain after tax.`
- **Website:** `https://numerate-stocks.vercel.app/`
- **Topics:** `nextjs`, `react`, `typescript`, `tailwindcss`, `stock-calculator`, `investment-calculator`, `finance-tools`
- **README:** Keep this file as the repository README.

Do not initialize the repository with a separate README, license, or `.gitignore`
if the existing project is already committed. That can create unrelated history
that is difficult to merge.

### 2. Push the project

```bash
git remote -v
git add .
git commit -m "Prepare Numerate for public release"
git branch -M main
git remote add origin https://github.com/Deep0902/Numerate.git
git push -u origin main
```

If `origin` already exists, update it instead of adding a duplicate:

```bash
git remote set-url origin https://github.com/Deep0902/Numerate.git
git push -u origin main
```

### 3. Configure repository settings

In **GitHub > Settings**:

- Add the description and live website URL.
- Add the topics above.
- Enable **Issues**.
- Enable **Discussions** only if you plan to answer user questions there.
- Enable **Vulnerability alerts** and **Dependabot alerts**.
- Enable **Dependabot security updates**.
- Set the default branch to `main`.
- Add branch protection for `main`:
  - Require a pull request before merging.
  - Require a successful build/lint check if a CI workflow is added.
  - Prevent force pushes and branch deletion.
- Add a `LICENSE` file before making the repository public. Choose the license
  that matches your intended reuse terms; GitHub's license picker can help.

### 4. Add deployment configuration

The live app is configured for Vercel. In Vercel:

1. Import the GitHub repository.
2. Use the `Next.js` framework preset.
3. Keep the root directory as the repository root.
4. Use `npm run build` as the build command.
5. Use the default output settings.
6. Add the production domain and configure redirects or custom domains if needed.
7. Verify that each pull request receives a preview deployment.

No environment variables are currently required by the app.

### 5. Create a release

Before creating the first release:

1. Run `npm run lint` and `npm run build`.
2. Confirm the live app and local app behave correctly.
3. Choose a semantic version, such as `v1.0.0`.
4. Create a Git tag:

   ```bash
   git tag -a v1.0.0 -m "Numerate v1.0.0"
   git push origin v1.0.0
   ```

5. On GitHub, open **Releases > Draft a new release**.
6. Select the `v1.0.0` tag and set the release title to `Numerate v1.0.0`.
7. Fill in:
   - **Release notes:** What was added, changed, and fixed.
   - **Known limitations:** The current tax estimate is simplified and for planning only.
   - **Compatibility:** Node.js 20.9+ and npm.
   - **Live demo:** `https://numerate-stocks.vercel.app/`
8. Attach compiled or downloadable artifacts only if you have intentionally
   created them. This web app does not require a binary attachment.
9. Publish the release, or mark it as a pre-release for an early test version.

For later releases, increment the version:

- `v1.0.1` for bug fixes
- `v1.1.0` for backward-compatible features
- `v2.0.0` for breaking changes

## Contributing

Contributions are welcome. Please open an issue before starting a substantial
change, and submit a pull request with a clear description and test/build results.

## License

A license has not yet been added. Choose and add a license before publishing the
repository publicly so users know how they may reuse the project.
