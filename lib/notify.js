import "server-only";

export async function sendInquiryNotification(inquiry) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.INQUIRY_TO_EMAIL || "sales@example.com";
  const from = process.env.INQUIRY_FROM_EMAIL || "website@yourdomain.com";
  if (!apiKey) return;

  await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      from,
      to,
      subject: `New inquiry from ${inquiry.name}`,
      text: [
        `Name: ${inquiry.name}`,
        `Email: ${inquiry.email}`,
        `Phone: ${inquiry.phone || ""}`,
        `Company: ${inquiry.company || ""}`,
        `Country: ${inquiry.country || ""}`,
        `Product: ${inquiry.product || ""}`,
        "",
        inquiry.message
      ].join("\n")
    })
  });
}
