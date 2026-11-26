fetch("https://webhook.site/YOUR-WEBHOOK-ID", {
  method: "POST",
  headers: {
    "Content-Type": "text/plain"
  },
  body: "JavaScript executed successfully"
})
.then(() => console.log("Webhook request sent"))
.catch(error => console.error("Request failed:", error));
