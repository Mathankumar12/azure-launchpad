# Azure Launchpad

A beginner-friendly task tracker built with plain HTML, CSS and JavaScript. It uses browser `localStorage`, so tasks persist in the same browser on the same device. It does not have a backend or shared database.

## Run locally

1. Extract this folder.
2. Open `index.html` in your browser.

For a local development server, open this folder in VS Code and use the Live Server extension.

## Deploy to Azure Static Web Apps (beginner-friendly path)

1. Create a GitHub repository, for example `azure-launchpad`.
2. Push the contents of this folder to the repository root. `index.html` must be at the root.
3. In the Azure Portal, search for **Static Web Apps** and select **Create**.
4. Choose your subscription, resource group, app name, and a region.
5. Select **GitHub** as the deployment source and authorize Azure.
6. Select your repository and branch.
7. For build details, choose **Custom** if offered. Set:
   - Build preset: `Custom`
   - App location: `/`
   - API location: leave blank
   - Output location: leave blank
8. Review and create the Static Web App. Azure will add a GitHub Actions workflow to your repository.
9. Wait for the GitHub Actions workflow to finish, then open the URL shown in the Static Web App Overview page.
10. Make a small change to `index.html`, push it to GitHub, and confirm that Azure deploys the update.

## What to practise next

- Explore the resource group and understand which Azure resources were created.
- Review the GitHub Actions workflow and deployment logs.
- Add a custom domain and HTTPS.
- Configure staging/preview environments.
- Add a backend API (for example, Azure Functions) and a database (for example, Azure SQL or Cosmos DB) if you want tasks shared between users.

## Important limitation

This starter app stores tasks in browser localStorage. Data is not shared across browsers or devices and is not backed up in Azure. Do not use it for sensitive or important data.
