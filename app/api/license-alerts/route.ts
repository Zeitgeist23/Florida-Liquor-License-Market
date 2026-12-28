import { NextResponse } from "next/server";

import { sendLicenseAlertConfirmation } from "@/lib/license-alert-email";
import { activeLicenseAlerts, createLicenseAlert } from "@/lib/license-alert-store";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const validTypes = new Set(["4COP Quota", "3PS Quota / Package Store"] as const);

function validEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function normalizeCounty(value: string) {
  const cleaned = value.trim();
  return / County$/i.test(cleaned) ? cleaned : `${cleaned} County`;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      source?: string;
      email?: string;
      name?: string;
      firstName?: string;
      address?: string;
      phone?: string;
      counties?: string[];
      licenseTypes?: string[];
      maxPrice?: number | string | null;
      consent?: boolean;
    };

    const email = body.email?.trim().toLowerCase() ?? "";
    const name = (body.name ?? body.firstName ?? "").trim();
    const address = body.address?.trim() ?? "";
    const phone = body.phone?.trim() ?? "";

    const inline = body.source === "buyer-inquiry";
    if (!name) {
      return NextResponse.json({ error: "Enter your name." }, { status: 400 });
    }
    if (!inline && !address) {
      return NextResponse.json({ error: "Enter your address." }, { status: 400 });
    }
    if (!inline && !phone) {
      return NextResponse.json({ error: "Enter your phone number." }, { status: 400 });
    }
    if (!validEmail(email)) {
      return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
    }

    if (body.consent !== true) {
      return NextResponse.json({ error: "Please confirm that you want to receive FLLM License Alerts." }, { status: 400 });
    }

    const counties = Array.from(
      new Set((body.counties ?? []).map(normalizeCounty).filter((county) => county.length > 7))
    );
    if (!counties.length) {
      return NextResponse.json({ error: "Select at least one Florida county." }, { status: 400 });
    }

    let licenseTypes = Array.from(new Set(body.licenseTypes ?? []))
      .filter((type): type is "4COP Quota" | "3PS Quota / Package Store" => validTypes.has(type as never));
    if (!licenseTypes.length) {
      return NextResponse.json({ error: "Select at least one license type." }, { status: 400 });
    }

    if (inline) {
      const validCounties = new Set("Alachua County,Baker County,Bay County,Bradford County,Brevard County,Broward County,Calhoun County,Charlotte County,Citrus County,Clay County,Collier County,Columbia County,DeSoto County,Dixie County,Duval County,Escambia County,Flagler County,Franklin County,Gadsden County,Gilchrist County,Glades County,Gulf County,Hamilton County,Hardee County,Hendry County,Hernando County,Highlands County,Hillsborough County,Holmes County,Indian River County,Jackson County,Jefferson County,Lafayette County,Lake County,Lee County,Leon County,Levy County,Liberty County,Madison County,Manatee County,Marion County,Martin County,Miami-Dade County,Monroe County,Nassau County,Okaloosa County,Okeechobee County,Orange County,Osceola County,Palm Beach County,Pasco County,Pinellas County,Polk County,Putnam County,Santa Rosa County,Sarasota County,Seminole County,St. Johns County,St. Lucie County,Sumter County,Suwannee County,Taylor County,Union County,Volusia County,Wakulla County,Walton County,Washington County".split(","));
      if (counties.length !== 1 || !validCounties.has(counties[0])) {
        return NextResponse.json({ error: "Choose a Florida county." }, { status: 400 });
      }
      const existing = (await activeLicenseAlerts()).filter(a =>
        a.email.trim().toLowerCase() === email && a.counties.includes(counties[0]));
      licenseTypes = licenseTypes.filter(type => !existing.some(a => a.license_types.includes(type)));
      if (!licenseTypes.length) return NextResponse.json({ ok: true, existing: true });
    }

    let maxPrice: number | null = null;
    if (body.maxPrice !== null && body.maxPrice !== undefined && String(body.maxPrice).trim() !== "") {
      const parsed = Number(String(body.maxPrice).replace(/[$,\s]/g, ""));
      if (!Number.isFinite(parsed) || parsed <= 0) {
        return NextResponse.json({ error: "Enter a valid maximum price or leave it blank." }, { status: 400 });
      }
      maxPrice = Math.round(parsed);
    }

    const alert = await createLicenseAlert({
      email,
      firstName: name,
      address,
      phone,
      counties,
      licenseTypes,
      maxPrice,
    });

    try {
      await sendLicenseAlertConfirmation(alert);
    } catch (error) {
      console.error("License Alert confirmation email failed", error);
    }

    return NextResponse.json({
      ok: true,
      message: "Your License Alert is active.",
      alert: {
        id: alert.id,
        counties: alert.counties,
        licenseTypes: alert.license_types,
        maxPrice: alert.max_price,
      },
    });
  } catch (error) {
    console.error("License Alert signup failed", error);
    return NextResponse.json(
      { error: "We could not create your License Alert. Please try again." },
      { status: 500 }
    );
  }
}
