const nodemailer = require('nodemailer');

// Create a reusable transporter using SMTP (Gmail example)
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

/**
 * Send a receipt email to the customer.
 * @param {Object} receipt - The receipt document from MongoDB
 */
async function sendReceiptEmail(receipt) {
  // Build the items table rows
  const itemRows = receipt.items.map(item => `
    <tr>
      <td style="padding:8px;border:1px solid #ddd;">${item.name}</td>
      <td style="padding:8px;border:1px solid #ddd;text-align:center;">${item.quantity}</td>
      <td style="padding:8px;border:1px solid #ddd;text-align:right;">₹${item.price.toFixed(2)}</td>
      <td style="padding:8px;border:1px solid #ddd;text-align:right;">₹${(item.quantity * item.price).toFixed(2)}</td>
    </tr>
  `).join('');

  const htmlBody = `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;border:1px solid #eee;padding:20px;">
      <h2 style="color:#333;">🧾 Receipt - ${receipt.receiptNumber}</h2>
      <p>Dear <strong>${receipt.customerName}</strong>,</p>
      <p>Thank you for your purchase! Here is your receipt.</p>

      <table style="width:100%;border-collapse:collapse;margin-top:15px;">
        <thead>
          <tr style="background:#f4f4f4;">
            <th style="padding:8px;border:1px solid #ddd;text-align:left;">Item</th>
            <th style="padding:8px;border:1px solid #ddd;">Qty</th>
            <th style="padding:8px;border:1px solid #ddd;text-align:right;">Unit Price</th>
            <th style="padding:8px;border:1px solid #ddd;text-align:right;">Subtotal</th>
          </tr>
        </thead>
        <tbody>
          ${itemRows}
        </tbody>
        <tfoot>
          <tr>
            <td colspan="3" style="padding:8px;border:1px solid #ddd;text-align:right;font-weight:bold;">Total</td>
            <td style="padding:8px;border:1px solid #ddd;text-align:right;font-weight:bold;">₹${receipt.totalAmount.toFixed(2)}</td>
          </tr>
        </tfoot>
      </table>

      ${receipt.notes ? `<p style="margin-top:15px;"><strong>Notes:</strong> ${receipt.notes}</p>` : ''}

      <p style="margin-top:20px;color:#888;font-size:12px;">
        Receipt Date: ${new Date(receipt.createdAt).toLocaleDateString()}<br>
        Receipt #: ${receipt.receiptNumber}
      </p>
    </div>
  `;

  await transporter.sendMail({
    from: `"Receipt Generator" <${process.env.EMAIL_USER}>`,
    to: receipt.customerEmail,
    subject: `Your Receipt - ${receipt.receiptNumber}`,
    html: htmlBody
  });
}

module.exports = { sendReceiptEmail };
