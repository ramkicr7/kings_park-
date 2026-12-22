import { z } from "zod";

const admissionEnquirySchema = z.object({
  requestType: z.literal("admission"),
  applicantName: z.string().trim().min(2).max(100),
  parentName: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(254),
  mobile: z
    .string()
    .trim()
    .max(20)
    .regex(/^$|^[+\d().\s-]{7,20}$/),
  grade: z.enum([
    "Nursery",
    "LKG",
    "UKG",
    "Class I",
    "Class II",
    "Class III",
    "Class IV",
    "Class V",
  ]),
  message: z.string().trim().max(2000),
  website: z.string().optional(),
});

const assistanceRequestSchema = z.object({
  requestType: z.enum(["school-tour", "team-meeting"]),
  name: z.string().trim().min(2).max(100),
  contactNumber: z
    .string()
    .trim()
    .min(7)
    .max(20)
    .regex(/^[+\d().\s-]+$/),
  preferredDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .refine((value) => {
      const date = new Date(`${value}T00:00:00.000Z`);
      return (
        !Number.isNaN(date.valueOf()) &&
        date.toISOString().slice(0, 10) === value
      );
    }),
  website: z.string().optional(),
});

const enquirySchema = z.discriminatedUnion("requestType", [
  admissionEnquirySchema.omit({ message: true }).extend({
    requestType: z.literal("application"),
    grade: z.enum(["Nursery", "Primary"]),
    birthDate: z.iso
      .date()
      .refine((date) => date <= new Date().toISOString().slice(0, 10)),
    gender: z.enum(["Female", "Male", "Other", "Prefer not to say"]),
    mobile: z
      .string()
      .trim()
      .regex(/^(?:\+91 ?)?[6-9]\d{9}$/),
    previousSchool: z.string().trim().max(150).default(""),
    address: z.string().trim().min(5).max(500),
  }),
  admissionEnquirySchema.extend({
    requestType: z.literal("contact"),
    parentName: z.literal("").default(""),
    grade: z.enum([
      "Admissions",
      "Campus visit",
      "Academics",
      "School office",
      "Other",
    ]),
    message: z.string().trim().min(5).max(2000),
  }),
  admissionEnquirySchema,
  assistanceRequestSchema,
]);

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return Response.json(
      { message: "Please submit a valid enquiry form." },
      { status: 400 },
    );
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success || parsed.data.website?.trim()) {
    return Response.json(
      { message: "Please check your details and submit the form again." },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const application = parsed.data.requestType === "application";
  const applicationError =
    "Your application could not be sent. Please try again later or contact the school office.";
  const from = process.env.RESEND_FROM_EMAIL;
  const to = process.env.ADMISSIONS_TO_EMAIL || "academykingspark@gmail.com";

  if (!apiKey || !from) {
    return Response.json(
      {
        message: application
          ? applicationError
          : "Email delivery is not configured yet. Please send your enquiry through WhatsApp.",
      },
      { status: 503 },
    );
  }

  const enquiry = parsed.data;
  const contact = enquiry.requestType === "contact";
  const isMessage =
    contact ||
    enquiry.requestType === "admission" ||
    enquiry.requestType === "application";
  const requestTitle = application
    ? "Admission application"
    : contact
      ? "School enquiry"
      : isMessage
        ? "Admission enquiry"
        : enquiry.requestType === "school-tour"
          ? "School tour request"
          : "Meet our team request";
  const fields: Array<[string, string]> = isMessage
    ? [
        [contact ? "Name" : "Applicant name", enquiry.applicantName],
        ...(contact
          ? []
          : [
              [
                "Parent/guardian name",
                enquiry.parentName || "Not provided",
              ] as [string, string],
            ]),
        ["Email", enquiry.email],
        ["Mobile number", enquiry.mobile || "Not provided"],
        [
          application ? "Applying for" : contact ? "Topic" : "Class/grade",
          enquiry.grade,
        ],
      ]
    : [
        ["Name", enquiry.name],
        ["Contact number", enquiry.contactNumber],
        ["Preferred date", enquiry.preferredDate],
      ];
  if (enquiry.requestType === "application") {
    fields.push(
      ["Date of birth", enquiry.birthDate],
      ["Gender", enquiry.gender],
      ["Previous school", enquiry.previousSchool || "Not provided"],
      ["Address", enquiry.address],
    );
  } else if (isMessage) {
    fields.push(["Enquiry message", enquiry.message || "Not provided"]);
  }
  const text = fields
    .map(([label, value]) => `${label}:\n${value}`)
    .join("\n\n");
  const html = fields
    .map(
      ([label, value]) =>
        `<p><strong>${escapeHtml(label)}</strong><br />${escapeHtml(value).replace(/\n/g, "<br />")}</p>`,
    )
    .join("");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        ...(isMessage ? { reply_to: enquiry.email } : {}),
        subject: `${requestTitle} from ${isMessage ? enquiry.applicantName : enquiry.name}`,
        text,
        html,
      }),
    });

    if (!response.ok) {
      return Response.json(
        {
          message: application
            ? applicationError
            : "The email service could not accept your enquiry. Please try WhatsApp.",
        },
        { status: 502 },
      );
    }

    return Response.json({
      message: `Your ${requestTitle.toLowerCase()} has been sent to the school.`,
    });
  } catch {
    return Response.json(
      {
        message: application
          ? applicationError
          : "The email service is temporarily unavailable. Please try WhatsApp.",
      },
      { status: 502 },
    );
  }
}
