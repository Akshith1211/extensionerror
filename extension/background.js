chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "showPopupWithScreenshot") {
    const htmlContent = `
      <html>
        <head>
          <title>Screenshot Preview</title>
          <style>
              body {
                font-family: Arial, sans-serif;
                text-align: center;
                margin: 0;
                padding: 20px;
                background-color: #f4f4f9;
                color: #333;
              }

              img {
                max-width: 100%;
                height: auto;
                box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
                border-radius: 10px;
              }

              button {
                background-color: #007bff;
                color: white;
                border: none;
                padding: 12px 25px;
                font-size: 16px;
                font-weight: bold;
                cursor: pointer;
                border-radius: 5px;
                box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
                transition: background-color 0.3s ease, transform 0.2s ease;
              }

              button:hover {
                background-color: #0056b3;
                transform: scale(1.05);
              }

              button:active {
                background-color: #003d80;
                transform: scale(0.95);
              }

              /* Smaller textarea for prompt */
              #userPrompt {
                width: 90%;
                height: 50px;
                margin: 15px 0;
                padding: 10px;
                font-size: 16px;
                border: 1px solid #ccc;
                border-radius: 5px;
                resize: none;
              }

              /* Larger textarea for response */
              #responseContainer {
                width: 90%;
                height: 300px;
                margin: 15px 0;
                padding: 10px;
                font-size: 16px;
                border: 1px solid #ccc;
                border-radius: 5px;
                resize: none;
                line-height: 1.5;
                white-space: pre-wrap; /* Ensures the text wraps properly */
              }

              #raiseTicketContainer {
                margin-top: 20px;
              }

              #raiseTicketContainer button {
                margin: 5px;
              }
          </style>
        </head>
        <body>
          <h2>Screenshot Preview</h2>
          <img src="${message.dataURL}" alt="Screenshot" />
          <textarea id="userPrompt" placeholder="Add your custom prompt here..."></textarea>
          <button id="sendButton">Send Screenshot and Prompt</button>
          <textarea id="responseContainer" placeholder="Response will be displayed here..." readonly></textarea>
          <div id="raiseTicketContainer" style="display: none;">
            <button id="sysaidButton">Raise Ticket in SysAid</button>
            <button id="jiraButton">Raise Ticket in Jira</button>
            <button id="slackButton">Raise Ticket in Slack</button>
          </div>
          <script>
            document.getElementById('sendButton').addEventListener('click', () => {
              const responseContainer = document.getElementById('responseContainer');
              const userPrompt = document.getElementById('userPrompt').value;
              responseContainer.value = "Sending screenshot and prompt...";

              const base64 = '${message.dataURL.split(",")[1]}';
              const binary = atob(base64);
              const binaryLength = binary.length;
              const bytes = new Uint8Array(binaryLength);
              for (let i = 0; i < binaryLength; i++) {
                bytes[i] = binary.charCodeAt(i);
              }

              const blob = new Blob([bytes], { type: 'image/png' });

              const formData = new FormData();
              formData.append('image', blob);
              formData.append('prompt', userPrompt);

              fetch('http://127.0.0.1:5000/analyze', {
                method: 'POST',
                body: formData,
              })
                .then(response => {
                  if (!response.ok) throw new Error('Failed to fetch');
                  return response.json();
                })
                .then(data => {
                  responseContainer.value = data.Explanation;
                  document.getElementById('raiseTicketContainer').style.display = 'block';
                })
                .catch(error => {
                  responseContainer.value = "Error: " + error.message;
                });
            });

            document.getElementById('sysaidButton').addEventListener('click', () => {
              alert('Raising ticket in SysAid...');
              // Add your SysAid integration logic here
            });

            document.getElementById('jiraButton').addEventListener('click', () => {
              alert('Raising ticket in Jira...');
              // Add your Jira integration logic here
            });

            document.getElementById('slackButton').addEventListener('click', () => {
              alert('Raising ticket in Slack...');
              // Add your Slack integration logic here
            });
          </script>
        </body>
      </html>`;

    const encodedHtml = btoa(unescape(encodeURIComponent(htmlContent)));
    const dataUrl = `data:text/html;base64,${encodedHtml}`;
    chrome.tabs.create({ url: dataUrl });
  }
});


