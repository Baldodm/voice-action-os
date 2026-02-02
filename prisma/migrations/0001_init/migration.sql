-- CreateEnum
CREATE TYPE "Plan" AS ENUM ('FREE', 'PRO', 'TEAM');
CREATE TYPE "WorkspaceType" AS ENUM ('personal', 'work', 'study');
CREATE TYPE "Tone" AS ENUM ('direct', 'friendly', 'formal');
CREATE TYPE "PreferredChannel" AS ENUM ('whatsapp', 'email', 'internal');
CREATE TYPE "ActionCardStatus" AS ENUM ('uploading', 'transcribing', 'ready', 'error');
CREATE TYPE "ContextTag" AS ENUM ('today', 'urgent', 'week', 'reminder', 'delegate');
CREATE TYPE "TaskPriority" AS ENUM ('p1', 'p2', 'p3');
CREATE TYPE "TaskStatus" AS ENUM ('inbox', 'today', 'scheduled', 'done');
CREATE TYPE "JobStatus" AS ENUM ('pending', 'processing', 'done', 'error');

-- CreateTable
CREATE TABLE "User" (
  "id" TEXT NOT NULL,
  "authProviderId" TEXT,
  "email" TEXT,
  "name" TEXT,
  "uiLanguage" TEXT NOT NULL DEFAULT 'it',
  "timezone" TEXT NOT NULL DEFAULT 'Europe/Rome',
  "plan" "Plan" NOT NULL DEFAULT 'FREE',
  "tone" "Tone" NOT NULL DEFAULT 'direct',
  "preferredChannel" "PreferredChannel" NOT NULL DEFAULT 'internal',
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Workspace" (
  "id" TEXT NOT NULL,
  "userId" TEXT NOT NULL,
  "type" "WorkspaceType" NOT NULL,
  "enabled" BOOLEAN NOT NULL DEFAULT true,

  CONSTRAINT "Workspace_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Profile" (
  "id" TEXT NOT NULL,
  "userId" TEXT NOT NULL,
  "workspaceType" "WorkspaceType" NOT NULL,
  "roleCustom" TEXT NOT NULL,
  "roleCategory" TEXT,
  "industryCustom" TEXT,
  "settingsJson" JSONB,

  CONSTRAINT "Profile_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ActionCard" (
  "id" TEXT NOT NULL,
  "userId" TEXT NOT NULL,
  "workspaceType" "WorkspaceType" NOT NULL,
  "status" "ActionCardStatus" NOT NULL DEFAULT 'uploading',
  "contextTag" "ContextTag" NOT NULL DEFAULT 'today',
  "audioObjectKey" TEXT,
  "audioDurationSec" INTEGER,
  "audioExpiresAt" TIMESTAMP(3),
  "transcriptText" TEXT,
  "transcriptLanguage" TEXT,
  "outputA" TEXT,
  "outputB" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,

  CONSTRAINT "ActionCard_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Task" (
  "id" TEXT NOT NULL,
  "userId" TEXT NOT NULL,
  "workspaceType" "WorkspaceType" NOT NULL,
  "title" TEXT NOT NULL,
  "priority" "TaskPriority" NOT NULL DEFAULT 'p2',
  "dueAt" TIMESTAMP(3),
  "status" "TaskStatus" NOT NULL DEFAULT 'inbox',
  "sourceActionCardId" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,

  CONSTRAINT "Task_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "UserUsageDaily" (
  "id" TEXT NOT NULL,
  "userId" TEXT NOT NULL,
  "date" TIMESTAMP(3) NOT NULL,
  "audioCount" INTEGER NOT NULL DEFAULT 0,
  "expandCount" INTEGER NOT NULL DEFAULT 0,
  "rewardedAdsUsed" INTEGER NOT NULL DEFAULT 0,
  "interstitialsShown" INTEGER NOT NULL DEFAULT 0,

  CONSTRAINT "UserUsageDaily_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TranscriptionJob" (
  "id" TEXT NOT NULL,
  "actionCardId" TEXT NOT NULL,
  "status" "JobStatus" NOT NULL DEFAULT 'pending',
  "attempts" INTEGER NOT NULL DEFAULT 0,
  "lastError" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,

  CONSTRAINT "TranscriptionJob_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_authProviderId_key" ON "User"("authProviderId");
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");
CREATE UNIQUE INDEX "Workspace_userId_type_key" ON "Workspace"("userId", "type");
CREATE UNIQUE INDEX "Profile_userId_workspaceType_key" ON "Profile"("userId", "workspaceType");
CREATE UNIQUE INDEX "UserUsageDaily_userId_date_key" ON "UserUsageDaily"("userId", "date");

-- AddForeignKey
ALTER TABLE "Workspace" ADD CONSTRAINT "Workspace_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "Profile" ADD CONSTRAINT "Profile_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "ActionCard" ADD CONSTRAINT "ActionCard_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "Task" ADD CONSTRAINT "Task_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "Task" ADD CONSTRAINT "Task_sourceActionCardId_fkey" FOREIGN KEY ("sourceActionCardId") REFERENCES "ActionCard"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "UserUsageDaily" ADD CONSTRAINT "UserUsageDaily_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "TranscriptionJob" ADD CONSTRAINT "TranscriptionJob_actionCardId_fkey" FOREIGN KEY ("actionCardId") REFERENCES "ActionCard"("id") ON DELETE CASCADE ON UPDATE CASCADE;
