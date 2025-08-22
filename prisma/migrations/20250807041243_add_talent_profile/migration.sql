-- CreateTable
CREATE TABLE "TalentProfile" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "employmentStatus" TEXT NOT NULL,
    "seeking" TEXT NOT NULL,
    "summary" TEXT NOT NULL,
    "skills" TEXT[],
    "education" TEXT NOT NULL,
    "school" TEXT NOT NULL,
    "workInterests" TEXT[],
    "certifications" TEXT[],
    "desiredLocations" TEXT[],
    "experienceYears" INTEGER NOT NULL,
    "remotePreference" BOOLEAN NOT NULL,
    "languages" TEXT[],
    "linkedinUrl" TEXT,
    "githubUrl" TEXT,
    "portfolioUrl" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "TalentProfile_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "TalentProfile_email_key" ON "TalentProfile"("email");
