export const homePage = `
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="TaskFlow API service status and documentation." />
    <title>TaskFlow API</title>
    <style>
      * {
        box-sizing: border-box;
      }

      body {
        font-family: Arial, sans-serif;
        background: #f1f5f9;
        color: #0f172a;
        display: flex;
        justify-content: center;
        align-items: center;
        min-height: 100vh;
        margin: 0;
        padding: 24px;
      }

      .container {
        background: #ffffff;
        padding: 48px 40px;
        border: 1px solid #e2e8f0;
        border-radius: 16px;
        text-align: center;
        box-shadow: 0 10px 30px rgba(15, 23, 42, 0.06);
        max-width: 480px;
        width: 100%;
      }

      .badge {
        display: inline-block;
        padding: 6px 12px;
        background: #dcfce7;
        color: #166534;
        border-radius: 999px;
        font-size: 13px;
        font-weight: 600;
      }

      h1 {
        margin: 20px 0 12px;
        color: #2563eb;
        font-size: 28px;
      }

      p {
        color: #64748b;
        line-height: 1.6;
        margin-bottom: 28px;
      }

      a {
        display: block;
        margin-top: 12px;
        padding: 13px;
        background: #2563eb;
        color: #ffffff;
        text-decoration: none;
        border-radius: 8px;
        font-weight: 600;
        transition: background 0.2s ease;
      }

      a:hover {
        background: #1d4ed8;
      }

      a.secondary {
        background: #f1f5f9;
        color: #334155;
      }

      a.secondary:hover {
        background: #e2e8f0;
      }
    </style>
  </head>
  <body>
    <main class="container">
      <span class="badge">API Online</span>
      <h1>TaskFlow API</h1>
      <p>Your task management API is running successfully.</p>
      <a href="/api-docs/">View API Documentation</a>
      <a href="/health" class="secondary">Check API Health</a>
    </main>
  </body>
</html>
`;