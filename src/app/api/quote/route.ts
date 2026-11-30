import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const data = await request.json();

    const { name, company, email, phone, city, area, service, bandwidth, notes } = data;

    if (!name || !phone || !company) {
      return NextResponse.json(
        { error: "Name, Company, and Phone Number are required fields." },
        { status: 400 }
      );
    }

    // In production, send email to Info@amitel.in or push to CRM / Database
    console.log("=== NEW AMITEL ENTERPRISE LEAD ===");
    console.log({
      timestamp: new Date().toISOString(),
      name,
      company,
      email,
      phone,
      city,
      area,
      service,
      bandwidth,
      notes
    });

    return NextResponse.json({
      success: true,
      message: "Quote request received successfully. Our enterprise engineering team will contact you shortly."
    });
  } catch (error) {
    console.error("Quote submission error:", error);
    return NextResponse.json(
      { error: "Internal server error. Please call +91 7678209090." },
      { status: 500 }
    );
  }
}

