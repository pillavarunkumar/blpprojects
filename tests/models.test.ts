import { test } from "node:test";
import assert from "node:assert/strict";
import { normalise, PACKS, toQuery } from "../src/models/requirements.ts";
import { csvCell, readEnquiry, validateContact, validateEnquiry } from "../src/models/enquiry.ts";
import { slugify } from "../src/models/project.ts";
import { areasFor, BROCHURES, mainService, modeOf, ROOMS, SERVICE_MENU, SERVICES } from "../src/models/content.ts";
import { shouldWelcome } from "../src/models/welcome.ts";
import { makePdf } from "../src/models/pdf.ts";
import { brochureBlocks } from "../src/presenters/brochure.ts";
import { checkReview, putReview, ratingOf, starsOf } from "../src/models/review.ts";
import { enquiryMessage, showPhone, socialLink, telLink, waLink, waNumber } from "../src/presenters/whatsapp.ts";
import { describe } from "../src/presenters/requirements.ts";
import { presentEnquiry } from "../src/presenters/enquiry.ts";
import { businessData, HOME_META, projectMeta, serviceData, sharePhoto, trailData } from "../src/presenters/seo.ts";
import type { Enquiry } from "../src/models/enquiry.ts";

test("the welcome shows once, and ends after 11:59 PM on 1 January in India", () => {
  const at = (t: string) => Date.parse(`${t}+05:30`);
  assert.equal(shouldWelcome(at("2026-12-31T13:00:00"), null), true);
  assert.equal(shouldWelcome(at("2026-12-31T13:00:00"), "1"), false);
  assert.equal(shouldWelcome(at("2027-01-01T23:59:59"), null), true);
  assert.equal(shouldWelcome(at("2027-01-02T00:00:00"), null), false);
});
test("requirements survive a link, and bad values are made safe", () => {
  for (const q of [{ location: "Anakapalli", pack: "Premium" }, { property: "Villa", floors: "3", area: "240", start: "In 1 to 3 months" }, { mode: "interiors", location: "Hyderabad", addons: "Wardrobes,Lighting", bedrooms: "2" }, {}]) {
    const c = normalise(q);
    assert.deepEqual(normalise(Object.fromEntries(new URLSearchParams(toQuery(c)))), c);
  }
  const bad = normalise({ area: "-5", pack: "__proto__", location: "constructor", floors: "abc", addons: "toString", start: "<b>" });
  assert.deepEqual([bad.area, bad.pack, bad.floors, bad.addons, bad.start], [1, "", 1, [], "Not sure yet"]);
  assert.deepEqual(describe(normalise({ floors: 3 })), [["Floors", "G+2"]]);
  assert.deepEqual(describe(normalise({ property: "Office", pack: "Luxury" })), [["Property", "Office"], ["Plan", "Luxury"]]);
  assert.deepEqual(describe(normalise({ mode: "interiors", property: "Individual house", floors: 2, bedrooms: 3 })), [["Property", "Individual house"], ["Home size", "3 BHK"]]);
  assert.equal(normalise({ property: "Castle" }).property, undefined); assert.equal(normalise({ property: "House" }).property, "House");
  assert.deepEqual(describe(normalise({})), []); // Nothing is shown that nobody answered.
  assert.deepEqual(PACKS.construction, ["Basic", "Standard", "Premium", "Luxury"]);
  assert.deepEqual(describe(normalise({ mode: "interiors", addons: "Lighting" })).at(-1), ["Include", "Lighting"]);
});
test("saved requirements show without prices, old entries too", () => {
  const row = { created: "2026-12-24 10:00:00", phone: "9", email: "", meeting: "", budget: null, area: 150, type: "Building Construction", location: "Visakhapatnam", start: "", description: "" };
  for (const estimate of [JSON.stringify(normalise({ floors: 2 })), JSON.stringify({ choices: { mode: "construction", floors: 2 }, total: 2025000 })]) {
    const text = JSON.stringify(presentEnquiry({ ...row, estimate } as unknown as Enquiry));
    assert.ok(text.includes("G+1")); assert.ok(!/₹|2025000|20,25/.test(text));
  }
});
test("enquiries are checked", () => {
  const make = (o: Record<string, string>) => readEnquiry((k) => ({ name: "Test Person", phone: "+91 98765 43210", email: "test@example.com", ...o })[k]);
  assert.deepEqual(validateEnquiry(make({})), {}); assert.deepEqual(validateEnquiry(make({ email: "" })), {});
  assert.deepEqual(Object.keys(validateContact(make({ name: "", phone: "98" }))), ["name", "phone"]);
  assert.deepEqual(Object.keys(validateEnquiry(make({ name: "", phone: "12", email: "x", budget: "lots", meeting: "2020-01-01T10:00" }))), ["name", "phone", "email", "budget", "meeting"]);
  const now = Date.parse("2026-01-01T04:29:00Z"); // 09:59 in India
  assert.equal(validateEnquiry(make({ meeting: "2026-01-01T10:00" }), now).meeting, undefined);
  assert.ok(validateEnquiry(make({ meeting: "2026-01-01T09:58" }), now).meeting);
});
test("spreadsheet cells cannot run as formulas", () => { assert.equal(csvCell("=1+1"), `"'=1+1"`); assert.equal(csvCell('a "b"'), '"a ""b"""'); });
test("project names become clean links", () => { assert.equal(slugify("Clay Café"), "clay-cafe"); assert.equal(slugify("!!!"), "project"); });
test("every brochure is a well-formed PDF", () => {
  for (const b of BROCHURES) {
    const s = makePdf(b.title, b.text, brochureBlocks(b.id, [])!, ["Address", "BLP"]).toString("latin1");
    assert.match(s, /^%PDF-1\.4/); assert.ok(s.slice(Number(/startxref\n(\d+)/.exec(s)![1])).startsWith("xref"), b.id);
  }
  assert.equal(brochureBlocks("nope", []), null);
});
test("each type of work has its own three locations", () => {
  assert.equal(normalise({ mode: "construction", location: "Hyderabad" }).location, "Visakhapatnam");
  for (const city of ["Visakhapatnam", "Anakapalli", "Vijayanagaram"]) { assert.equal(normalise({ mode: "construction", location: city }).location, city); assert.equal(areasFor("Construction").includes(city), true); }
  for (const city of ["Visakhapatnam", "Vijayawada", "Hyderabad"]) assert.equal(normalise({ mode: "interiors", location: city }).location, city);
  const v = (type: string, location: string) => validateEnquiry(readEnquiry((k) => ({ name: "Test", phone: "9876543210", email: "a@b.co", type, location } as Record<string, string>)[k])).location;
  assert.ok(v("Building Construction", "Hyderabad")); assert.ok(v("Interior Design & Execution", "Anakapalli")); assert.equal(v("Building Construction", "Anakapalli"), undefined); assert.equal(v("Building Construction", "Visakhapatnam"), undefined); assert.equal(v("Interior Design & Execution", "Vijayawada"), undefined);
  assert.equal(SERVICES.length, 15); assert.equal(new Set(SERVICES.map((x) => x.id)).size, 15);
  for (const x of ["Interiors", "interiors", "Construction", "construction"]) assert.ok(SERVICES.some((y) => y.name === mainService(x)));
  assert.equal(modeOf("Building Construction"), "construction"); assert.equal(modeOf("Modular Kitchen & Wardrobes"), "interiors"); assert.equal(modeOf("nope"), undefined);
  for (const r of ROOMS) assert.ok(SERVICES.some((y) => y.id === r.serviceId), r.id);
});
test("WhatsApp and social links are safe", () => {
  assert.equal(waNumber("98765 43210"), "919876543210"); assert.equal(waNumber("+91 98765 43210"), "919876543210"); assert.equal(waNumber("098765 43210"), "919876543210"); assert.equal(waNumber("12"), "");
  const text = enquiryMessage({ ref: "BLP-1", request: "Quotation", name: "Asha & Co", phone: "1", email: "", type: "Modular Kitchen & Wardrobes", location: "Visakhapatnam", details: [["Floors", "G+1"]], budget: "", area: "", start: "", meeting: "", description: "Line 1\nLine 2", file: false });
  assert.equal(new URL(waLink("9876543210", text)).searchParams.get("text"), text); assert.ok(!text.includes("Email")); assert.ok(text.includes("Floors: G+1"));
  assert.equal(socialLink("instagram", "@blp.projects"), "https://www.instagram.com/blp.projects");
  assert.equal(socialLink("facebook", "https://www.facebook.com/profile.php?id=1"), "https://www.facebook.com/profile.php?id=1"); assert.equal(socialLink("facebook", "https://evil.com/facebook.com"), "");
  assert.equal(showPhone("9121423338"), "+91 91214 23338"); assert.equal(telLink("9121423338"), "tel:+919121423338"); assert.equal(showPhone(""), "");
  for (const bad of ["", "javascript:alert(1)", "https://evil.com/instagram.com", "https://instagram.com.evil.com/x"]) assert.equal(socialLink("instagram", bad), "");
});

test("the menu lists every service once", () => {
  const all = SERVICE_MENU.flatMap((g) => g.items);
  assert.deepEqual(SERVICE_MENU.map((g) => [g.title, g.items.length]), [["Construction", 11], ["Interiors", 4]]);
  assert.deepEqual(all.map((s) => s.label).sort(), SERVICES.map((s) => s.name).sort());
  assert.deepEqual(SERVICE_MENU.map((g) => g.href), ["/construction", "/interiors"]); // Each has its own page.
  for (const s of SERVICES) assert.ok(all.some((m) => m.href.endsWith("#" + s.id)), s.name);
});

test("a WhatsApp message without a reference does not mention one", () => {
  const text = enquiryMessage({ ref: "", request: "Requirements", name: "Asha", phone: "1", email: "", type: "Construction", location: "Visakhapatnam", details: [], budget: "", area: "", start: "", meeting: "", description: "", file: false });
  assert.ok(text.includes("Name: Asha") && !text.includes("Reference"));
});

test("reviews need real words, a name and the client's consent", () => {
  const r = { text: "They finished on time.", name: "Asha", place: "", stars: 5 };
  assert.equal(checkReview(r, true), null);
  assert.ok(checkReview(r, false) && checkReview({ ...r, name: "" }, true) && checkReview({ ...r, text: "Good" }, true));
  for (const n of [0, 1, 2, 3, 4, 5]) assert.equal(starsOf(ratingOf(n)), n);
  assert.equal(starsOf("9 stars"), 0);
  const a = { id: "a", ...r }, b = { id: "b", ...r };
  assert.deepEqual(putReview([a], b).map((x) => x.id), ["b", "a"]);
  assert.equal(putReview([b, a], { ...a, name: "Ravi" })[1].name, "Ravi");
});

test("search details are complete, and never invent anything", () => {
  assert.ok(HOME_META.title.length <= 65 && HOME_META.description.length <= 170);
  const m = projectMeta({ id: 1, slug: "a-home", name: "A home", city: "", sector: "Residential", discipline: "Interiors", summary: "Warm rooms.", finishes: "", photo: "/photos/x.jpg", sample: 0, published: 1, sort: 0 });
  assert.equal(m.title, "A home: Residential interiors"); assert.equal(m.alternates?.canonical, "/projects/a-home");
  assert.match(sharePhoto("/photos/x.jpg"), /url=%2Fphotos%2Fx\.jpg&w=1200/); assert.equal(sharePhoto("https://x.test/a.jpg"), "https://x.test/a.jpg");
  const b = JSON.stringify(businessData({ address: "3-17, Gopalapatnam, Visakhapatnam", phone: "9121423338", email: "", instagram: "", facebook: "" }));
  assert.match(b, /"streetAddress":"3-17, Gopalapatnam"/); assert.doesNotMatch(b, /rating|review|price|postalCode/i);
  const full = JSON.stringify(businessData({ address: "Door No. 10-105, Club Junction, Gopalapatnam, Visakhapatnam, Andhra Pradesh 530027", phone: "", email: "", instagram: "", facebook: "" }));
  assert.match(full, /"streetAddress":"Door No. 10-105, Club Junction, Gopalapatnam","addressLocality":"Visakhapatnam","addressRegion":"Andhra Pradesh","postalCode":"530027"/);
  assert.deepEqual(serviceData("interiors").areaServed.map((a) => a.name), ["Visakhapatnam", "Vijayawada", "Hyderabad"]);
  assert.deepEqual(trailData(["Projects", "/projects"]).itemListElement.map((x) => x.position), [1, 2]);
});
