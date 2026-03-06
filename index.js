import { Resend } from 'resend';
import { readFileSync } from 'fs';

const env = Object.fromEntries(
  readFileSync('.env', 'utf-8')
    .split('\n')
    .filter(line => line && !line.startsWith('#'))
    .map(line => {
      const idx = line.indexOf('=');
      return [line.slice(0, idx), line.slice(idx + 1)];
    })
);

const resend = new Resend(env.RESEND_API_KEY);
const customerEmail = env.CUSTOMER_EMAIL;

const orderHtml = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Order Confirmed</title>
</head>
<body style="margin:0;padding:0;background-color:#0a0a0a;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;">

  <!-- Outer wrapper -->
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#0a0a0a;padding:16px 8px;">
    <tr>
      <td align="center">

        <!-- Main card -->
        <table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background-color:#141414;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.4);">

          <!-- Hero banner -->
          <tr>
            <td style="background:linear-gradient(135deg,#0f172a 0%,#1e293b 50%,#0c4a6e 100%);padding:36px 20px 32px;text-align:center;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td align="center" style="padding-bottom:16px;">
                    <img src="https://toycarshowroom.com/_next/image?url=%2Fimages%2Fapp-logo.png&w=64&q=75" alt="Toycar Showroom" width="52" height="52" style="display:block;border-radius:50%;border:2px solid rgba(255,255,255,0.1);" />
                  </td>
                </tr>
                <tr>
                  <td align="center">
                    <h1 style="margin:0;font-size:22px;font-weight:700;color:#ffffff;letter-spacing:-0.5px;">TOYCAR SHOWROOM</h1>
                    <p style="margin:6px 0 0;font-size:11px;color:rgba(255,255,255,0.4);letter-spacing:2.5px;text-transform:uppercase;">Premium Die-Cast Collection</p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Status badge -->
          <tr>
            <td align="center" style="padding:24px 20px 0;">
              <table role="presentation" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="background-color:rgba(16,185,129,0.1);border:1px solid rgba(16,185,129,0.3);border-radius:100px;padding:7px 16px;">
                    <span style="color:#34d399;font-size:12px;font-weight:600;letter-spacing:0.5px;">✓&nbsp; ORDER CONFIRMED</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Greeting -->
          <tr>
            <td style="padding:20px 20px 0;text-align:center;">
              <p style="margin:0;font-size:15px;color:#d1d5db;line-height:1.6;">
                Hi <strong>Ameen Ahsan</strong>, thank you for your purchase! Your order has been received and is being prepared with care.
              </p>
            </td>
          </tr>

          <!-- Order number -->
          <tr>
            <td style="padding:24px 20px 0;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#1e1e1e;border-radius:12px;border:1px solid #2a2a2a;">
                <tr>
                  <td style="padding:16px;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                      <tr>
                        <td>
                          <span style="font-size:10px;color:#6b7280;text-transform:uppercase;letter-spacing:1.5px;font-weight:600;">Order Number</span><br/>
                          <span style="font-size:15px;color:#ffffff;font-weight:700;letter-spacing:0.5px;">TC-20260223-001</span>
                        </td>
                        <td align="right">
                          <span style="font-size:10px;color:#6b7280;text-transform:uppercase;letter-spacing:1.5px;font-weight:600;">Date</span><br/>
                          <span style="font-size:13px;color:#e5e7eb;font-weight:500;">Feb 23, 2026</span>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Divider -->
          <tr>
            <td style="padding:24px 20px 0;">
              <div style="height:1px;background:linear-gradient(to right,transparent,#2a2a2a,transparent);"></div>
            </td>
          </tr>

          <!-- Product item -->
          <tr>
            <td style="padding:24px 20px 0;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td width="64" valign="top">
                    <img src="https://toycarshowroom.com/_next/image?url=https%3A%2F%2Fstatic.toycarshowroom.com%2F1-01KG7FWGP9TD7KSNA3003E4WBG.webp&w=1920&q=75" alt="F1 RB19 Oracle Red Bull Racing 2023" width="64" height="64" style="display:block;width:64px;height:64px;object-fit:cover;border-radius:10px;background-color:#1e1e1e;" />
                  </td>
                  <td valign="top" style="padding-left:12px;">
                    <p style="margin:0;font-size:14px;font-weight:600;color:#ffffff;line-height:1.4;">F1 RB19 Oracle Red Bull Racing 2023</p>
                    <p style="margin:3px 0 0;font-size:12px;color:#9ca3af;">Red Bull Racing · Die-Cast Model</p>
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:6px;">
                      <tr>
                        <td style="font-size:11px;color:#6b7280;">Qty: 1</td>
                        <td align="right" style="font-size:14px;font-weight:700;color:#ffffff;">219 AED</td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Divider -->
          <tr>
            <td style="padding:20px 20px 0;">
              <div style="height:1px;background:linear-gradient(to right,transparent,#2a2a2a,transparent);"></div>
            </td>
          </tr>

          <!-- Price breakdown -->
          <tr>
            <td style="padding:16px 20px 0;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="padding:5px 0;font-size:13px;color:#9ca3af;">Subtotal</td>
                  <td align="right" style="padding:5px 0;font-size:13px;color:#d1d5db;">219.00 AED</td>
                </tr>
                <tr>
                  <td style="padding:5px 0;font-size:13px;color:#9ca3af;">Shipping</td>
                  <td align="right" style="padding:5px 0;font-size:13px;color:#d1d5db;">15.00 AED</td>
                </tr>
                <tr>
                  <td style="padding:5px 0;font-size:13px;color:#9ca3af;">VAT (5%)</td>
                  <td align="right" style="padding:5px 0;font-size:13px;color:#d1d5db;">10.95 AED</td>
                </tr>
                <tr>
                  <td colspan="2" style="padding:10px 0 0;">
                    <div style="height:1px;background-color:#2a2a2a;"></div>
                  </td>
                </tr>
                <tr>
                  <td style="padding:12px 0 0;font-size:16px;font-weight:700;color:#ffffff;">Total</td>
                  <td align="right" style="padding:12px 0 0;font-size:16px;font-weight:700;color:#ffffff;">244.95 AED</td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- CTA button -->
          <tr>
            <td style="padding:28px 20px 0;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td align="center" style="background:linear-gradient(135deg,#3b82f6,#2563eb);border-radius:100px;">
                    <a href="https://toycarshowroom.com/orders" style="display:block;color:#ffffff;text-decoration:none;font-size:14px;font-weight:600;padding:14px 20px;letter-spacing:0.5px;text-align:center;">
                      Track Your Order →
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Shipping timeline -->
          <tr>
            <td style="padding:28px 20px 0;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#1e1e1e;border-radius:12px;border:1px solid #2a2a2a;">
                <tr>
                  <td style="padding:18px 16px;">
                    <p style="margin:0 0 14px;font-size:11px;font-weight:600;color:#9ca3af;text-transform:uppercase;letter-spacing:1px;">Estimated Timeline</p>
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                      <tr>
                        <td width="28" valign="top">
                          <div style="width:22px;height:22px;background-color:#10b981;border-radius:50%;text-align:center;line-height:22px;color:#fff;font-size:11px;">✓</div>
                        </td>
                        <td style="padding-left:10px;padding-bottom:14px;">
                          <p style="margin:0;font-size:13px;font-weight:600;color:#ffffff;">Order Placed</p>
                          <p style="margin:2px 0 0;font-size:11px;color:#6b7280;">Feb 23, 2026</p>
                        </td>
                      </tr>
                      <tr>
                        <td width="28" valign="top">
                          <div style="width:22px;height:22px;background-color:#374151;border-radius:50%;text-align:center;line-height:22px;color:#6b7280;font-size:11px;">2</div>
                        </td>
                        <td style="padding-left:10px;padding-bottom:14px;">
                          <p style="margin:0;font-size:13px;font-weight:500;color:#d1d5db;">Processing & Packaging</p>
                          <p style="margin:2px 0 0;font-size:11px;color:#6b7280;">1-2 business days</p>
                        </td>
                      </tr>
                      <tr>
                        <td width="28" valign="top">
                          <div style="width:22px;height:22px;background-color:#374151;border-radius:50%;text-align:center;line-height:22px;color:#6b7280;font-size:11px;">3</div>
                        </td>
                        <td style="padding-left:10px;">
                          <p style="margin:0;font-size:13px;font-weight:500;color:#d1d5db;">Delivered</p>
                          <p style="margin:2px 0 0;font-size:11px;color:#6b7280;">Feb 27 – Mar 2, 2026</p>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:28px 20px 28px;text-align:center;">
              <div style="height:1px;background:linear-gradient(to right,transparent,#2a2a2a,transparent);margin-bottom:24px;"></div>
              <p style="margin:0;font-size:12px;color:#6b7280;line-height:1.6;">
                Questions about your order? Reply to this email or contact us at<br/>
                <a href="mailto:support@toycarshowroom.com" style="color:#60a5fa;text-decoration:none;font-weight:500;">support@toycarshowroom.com</a>
              </p>
              <p style="margin:16px 0 0;font-size:10px;color:#4b5563;">
                © 2026 Toycar Showroom · All rights reserved
              </p>
              <p style="margin:8px 0 0;font-size:9px;color:#374151;">
                <a href="https://toycarshowroom.com/terms-conditions" style="color:#374151;text-decoration:none;">Terms & Conditions</a>
              </p>
            </td>
          </tr>

        </table>
        <!-- End main card -->

      </td>
    </tr>
  </table>
  <!-- End outer wrapper -->

</body>
</html>
`;

try {
  const { data, error } = await resend.emails.send({
    from: 'Toycar Showroom <orders@mail.toycarshowroom.com>',
    to: customerEmail,
    subject: 'Your order is confirmed 🚗',
    html: orderHtml,
  });

  if (error) {
    console.error('Resend error:', error);
  } else {
    console.log('Email sent successfully!');
    console.log('Email ID:', data.id);
  }
} catch (err) {
  console.error('Failed to send email:', err.message);
}
