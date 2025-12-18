import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { inquirySchema, InquiryFormData } from "@/lib/validations";

const formatBudget = (budget: string) => {
  const budgetMap: Record<string, string> = {
    "under5k": "Under $5,000",
    "5k-15k": "$5,000 - $15,000",
    "15k-50k": "$15,000 - $50,000",
    "over50k": "$50,000+",
    "discuss": "Let's Discuss",
  };
  return budgetMap[budget] || budget;
};

const formatTimeline = (timeline: string) => {
  const timelineMap: Record<string, string> = {
    "asap": "ASAP",
    "1-3months": "1-3 Months",
    "3-6months": "3-6 Months",
    "flexible": "Flexible",
  };
  return timelineMap[timeline] || timeline;
};

const formatProjectType = (type: string) => {
  const typeMap: Record<string, string> = {
    "web": "Web Application",
    "mobile": "Mobile App",
    "both": "Web & Mobile",
    "other": "Other",
  };
  return typeMap[type] || type;
};

function generateEmailHTML(data: InquiryFormData) {
  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>New Project Inquiry</title>
      </head>
      <body style="margin: 0; padding: 0; background-color: #0f172a; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
        <div style="max-width: 600px; margin: 0 auto; padding: 40px 20px;">
          <!-- Header -->
          <div style="text-align: center; margin-bottom: 40px;">
            <h1 style="color: #f9fafb; font-size: 28px; margin: 0 0 10px 0;">
              New Project Inquiry
            </h1>
            <p style="color: #9ca3af; margin: 0; font-size: 14px;">
              You've received a new inquiry from your website
            </p>
          </div>

          <!-- Main Card -->
          <div style="background: linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%); border: 1px solid rgba(255,255,255,0.1); border-radius: 24px; padding: 32px; margin-bottom: 24px;">

            <!-- Contact Info Section -->
            <div style="margin-bottom: 32px;">
              <h2 style="color: #06b6d4; font-size: 14px; text-transform: uppercase; letter-spacing: 1px; margin: 0 0 16px 0; padding-bottom: 12px; border-bottom: 1px solid rgba(255,255,255,0.1);">
                Contact Information
              </h2>
              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 8px 0; color: #9ca3af; font-size: 14px; width: 140px;">Name</td>
                  <td style="padding: 8px 0; color: #f9fafb; font-size: 14px; font-weight: 500;">${data.fullName}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; color: #9ca3af; font-size: 14px;">Email</td>
                  <td style="padding: 8px 0; color: #f9fafb; font-size: 14px;">
                    <a href="mailto:${data.email}" style="color: #06b6d4; text-decoration: none;">${data.email}</a>
                  </td>
                </tr>
                ${data.company ? `
                <tr>
                  <td style="padding: 8px 0; color: #9ca3af; font-size: 14px;">Company</td>
                  <td style="padding: 8px 0; color: #f9fafb; font-size: 14px;">${data.company}</td>
                </tr>
                ` : ''}
                ${data.phone ? `
                <tr>
                  <td style="padding: 8px 0; color: #9ca3af; font-size: 14px;">Phone</td>
                  <td style="padding: 8px 0; color: #f9fafb; font-size: 14px;">
                    <a href="tel:${data.phone}" style="color: #06b6d4; text-decoration: none;">${data.phone}</a>
                  </td>
                </tr>
                ` : ''}
                <tr>
                  <td style="padding: 8px 0; color: #9ca3af; font-size: 14px;">Prefers</td>
                  <td style="padding: 8px 0; color: #f9fafb; font-size: 14px;">${data.contactMethod === 'either' ? 'Email or Phone' : data.contactMethod === 'email' ? 'Email' : 'Phone'}</td>
                </tr>
              </table>
            </div>

            <!-- Project Details Section -->
            <div style="margin-bottom: 32px;">
              <h2 style="color: #a855f7; font-size: 14px; text-transform: uppercase; letter-spacing: 1px; margin: 0 0 16px 0; padding-bottom: 12px; border-bottom: 1px solid rgba(255,255,255,0.1);">
                Project Details
              </h2>

              <div style="display: inline-block; background: linear-gradient(135deg, #06b6d4 0%, #a855f7 100%); padding: 8px 16px; border-radius: 8px; margin-bottom: 16px;">
                <span style="color: #fff; font-size: 14px; font-weight: 600;">${formatProjectType(data.projectType)}</span>
              </div>

              <div style="margin-bottom: 16px;">
                <p style="color: #9ca3af; font-size: 12px; margin: 0 0 8px 0; text-transform: uppercase; letter-spacing: 0.5px;">Description</p>
                <p style="color: #f9fafb; font-size: 14px; line-height: 1.6; margin: 0; white-space: pre-wrap;">${data.description}</p>
              </div>

              ${data.features ? `
              <div style="margin-bottom: 16px;">
                <p style="color: #9ca3af; font-size: 12px; margin: 0 0 8px 0; text-transform: uppercase; letter-spacing: 0.5px;">Key Features</p>
                <p style="color: #f9fafb; font-size: 14px; line-height: 1.6; margin: 0; white-space: pre-wrap;">${data.features}</p>
              </div>
              ` : ''}

              ${data.references ? `
              <div>
                <p style="color: #9ca3af; font-size: 12px; margin: 0 0 8px 0; text-transform: uppercase; letter-spacing: 0.5px;">Reference Links</p>
                <p style="color: #06b6d4; font-size: 14px; margin: 0;">${data.references}</p>
              </div>
              ` : ''}
            </div>

            <!-- Budget & Timeline Section -->
            <div>
              <h2 style="color: #ec4899; font-size: 14px; text-transform: uppercase; letter-spacing: 1px; margin: 0 0 16px 0; padding-bottom: 12px; border-bottom: 1px solid rgba(255,255,255,0.1);">
                Budget & Timeline
              </h2>
              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 8px 0; color: #9ca3af; font-size: 14px; width: 140px;">Budget</td>
                  <td style="padding: 8px 0; color: #10b981; font-size: 14px; font-weight: 600;">${formatBudget(data.budget)}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; color: #9ca3af; font-size: 14px;">Timeline</td>
                  <td style="padding: 8px 0; color: #f9fafb; font-size: 14px;">${formatTimeline(data.timeline)}</td>
                </tr>
              </table>
            </div>
          </div>

          <!-- CTA -->
          <div style="text-align: center;">
            <a href="mailto:${data.email}" style="display: inline-block; background: linear-gradient(135deg, #06b6d4 0%, #a855f7 50%, #ec4899 100%); color: #fff; text-decoration: none; padding: 14px 32px; border-radius: 12px; font-weight: 600; font-size: 14px;">
              Reply to ${data.fullName}
            </a>
          </div>

          <!-- Footer -->
          <div style="text-align: center; margin-top: 40px; padding-top: 24px; border-top: 1px solid rgba(255,255,255,0.1);">
            <p style="color: #6b7280; font-size: 12px; margin: 0;">
              This email was sent from your project inquiry form
            </p>
          </div>
        </div>
      </body>
    </html>
  `;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate the data
    const validationResult = inquirySchema.safeParse(body);

    if (!validationResult.success) {
      return NextResponse.json(
        { error: "Invalid form data", details: validationResult.error.flatten() },
        { status: 400 }
      );
    }

    const data = validationResult.data;

    // Check if Resend API key is configured
    if (!process.env.RESEND_API_KEY) {
      console.error("RESEND_API_KEY is not configured");
      return NextResponse.json(
        { error: "Email service is not configured" },
        { status: 500 }
      );
    }

    const toEmail = process.env.EMAIL_TO || "delivered@resend.dev";

    // Initialize Resend client
    const resend = new Resend(process.env.RESEND_API_KEY);

    // Send email using Resend
    const { data: emailData, error } = await resend.emails.send({
      from: "Project Inquiry <onboarding@resend.dev>",
      to: [toEmail],
      replyTo: data.email,
      subject: `New Project Inquiry from ${data.fullName} - ${formatProjectType(data.projectType)}`,
      html: generateEmailHTML(data),
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        { error: "Failed to send email" },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { success: true, messageId: emailData?.id },
      { status: 200 }
    );
  } catch (error) {
    console.error("API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
