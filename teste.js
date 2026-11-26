fetch("https://webhook.site/cd152767-3171-4a7a-9987-da504fc0846e", {
  method: "POST",
  headers: {
    "Content-Type": "text/javascript"
  },
  body: "JavaScript executed successfully"
})
.then(() => console.log("Webhook request sent"))
.catch(error => console.error("Request failed:", error));
