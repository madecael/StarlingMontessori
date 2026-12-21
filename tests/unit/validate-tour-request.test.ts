import { describe, it, expect } from "vitest";
import { tourRequestSchema, type TourRequest } from "../../src/lib/validate-tour-request";

describe("tourRequestSchema", () => {
  it("accepts a valid request", () => {
    const data: TourRequest = {
      parentName: "Maria Hernandez",
      email: "maria@example.com",
      childAge: "22 months",
      preferredWeek: "May 6–10",
      relocating: "",
      currentMontessori: "",
      company: "",
      program: "",
      page: "toddler-capitol-hill",
    };
    expect(() => tourRequestSchema.parse(data)).not.toThrow();
  });

  it("accepts a program from the general LP and rejects unknown ones", () => {
    const base = { parentName: "x", email: "x@y.com", childAge: "4", company: "", page: "montessori-school-dc" };
    expect(tourRequestSchema.parse({ ...base, program: "primary" }).program).toBe("primary");
    expect(tourRequestSchema.parse(base).program).toBe("");
    expect(() => tourRequestSchema.parse({ ...base, program: "elementary" })).toThrow();
  });

  it("rejects missing parentName", () => {
    const data = { email: "x@y.com", childAge: "2y" };
    expect(() => tourRequestSchema.parse(data)).toThrow();
  });

  it("rejects invalid email", () => {
    const data = { parentName: "x", email: "not-an-email", childAge: "2y" };
    expect(() => tourRequestSchema.parse(data)).toThrow();
  });

  it("rejects when honeypot 'company' is filled", () => {
    const data = { parentName: "x", email: "x@y.com", childAge: "2y", company: "I'm a bot" };
    expect(() => tourRequestSchema.parse(data)).toThrow();
  });
});

describe("API contract sanity", () => {
  it("schema covers all fields the form sends", () => {
    const sentByForm = ["parentName","email","childAge","preferredWeek","relocating","currentMontessori","program","page","company"];
    const known = Object.keys(tourRequestSchema.shape);
    for (const k of sentByForm) expect(known).toContain(k);
  });
});
