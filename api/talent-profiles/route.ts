import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getTalentProfileOrderBy } from "@/lib/orderBy";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const filters: Record<string, string> = {};
  searchParams.forEach((value, key) => {
    filters[key] = value;
  });

  // Build dynamic where clause for advanced filters
  const where: any = {};
  if (filters.q) {
    where.OR = [
      { name: { contains: filters.q, mode: "insensitive" } },
      { skills: { has: filters.q } },
      { summary: { contains: filters.q, mode: "insensitive" } },
    ];
  }
  if (filters.employmentStatus)
    where.employmentStatus = filters.employmentStatus;
  if (filters.remotePreference !== undefined)
    where.remotePreference = filters.remotePreference === "true";
  if (filters.experienceMin || filters.experienceMax) {
    where.experienceYears = {};
    if (filters.experienceMin)
      where.experienceYears.gte = Number(filters.experienceMin);
    if (filters.experienceMax)
      where.experienceYears.lte = Number(filters.experienceMax);
  }
  if (filters.education)
    where.education = { contains: filters.education, mode: "insensitive" };
  if (filters.school)
    where.school = { contains: filters.school, mode: "insensitive" };
  if (filters.industry) where.workInterests = { has: filters.industry };
  if (filters.workInterest) where.workInterests = { has: filters.workInterest };
  if (filters.certification)
    where.certifications = { has: filters.certification };
  if (filters.location) where.desiredLocations = { has: filters.location };
  if (filters.language) where.languages = { has: filters.language };
  if (filters.availability)
    where.seeking = { contains: filters.availability, mode: "insensitive" };
  if (filters.hasLinkedin) where.linkedinUrl = { not: null };
  if (filters.hasGithub) where.githubUrl = { not: null };
  if (filters.hasPortfolio) where.portfolioUrl = { not: null };
  // Diversity tags would be handled if present in model
  const orderBy = getTalentProfileOrderBy(filters.sortBy);
  const profiles = await prisma.talentProfile.findMany({ where, orderBy });
  return NextResponse.json(profiles);
}
