-- CreateEnum
CREATE TYPE "ActorType" AS ENUM ('CHARACTER', 'MONSTER');

-- CreateEnum
CREATE TYPE "MonsterRank" AS ENUM ('LOSER', 'MONSTER', 'DEMON', 'ELITE', 'BOSS');

-- CreateEnum
CREATE TYPE "ItemType" AS ENUM ('WEAPON', 'ARMOR', 'HEAL', 'BOOST', 'TREASURE', 'SPECIAL');

-- CreateEnum
CREATE TYPE "Rarity" AS ENUM ('COMMON', 'UNCOMMON', 'RARE', 'EPIC', 'LEGENDARY');

-- CreateTable
CREATE TABLE "User" (
    "id" UUID NOT NULL,
    "email" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "lastLoginAt" TIMESTAMP(3),

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Actor" (
    "id" UUID NOT NULL,
    "actorType" "ActorType" NOT NULL,
    "name" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Actor_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "UserCharacter" (
    "actorId" UUID NOT NULL,
    "userId" UUID NOT NULL,

    CONSTRAINT "UserCharacter_pkey" PRIMARY KEY ("actorId")
);

-- CreateTable
CREATE TABLE "MonsterProfile" (
    "actorId" UUID NOT NULL,
    "rank" "MonsterRank" NOT NULL,
    "baseLevel" INTEGER NOT NULL,
    "monsterCode" TEXT NOT NULL,

    CONSTRAINT "MonsterProfile_pkey" PRIMARY KEY ("actorId")
);

-- CreateTable
CREATE TABLE "ActorStats" (
    "actorId" UUID NOT NULL,
    "hp" INTEGER NOT NULL,
    "attack" INTEGER NOT NULL,
    "defense" INTEGER NOT NULL,
    "speed" INTEGER NOT NULL,
    "agility" INTEGER NOT NULL,
    "luck" INTEGER NOT NULL,

    CONSTRAINT "ActorStats_pkey" PRIMARY KEY ("actorId")
);

-- CreateTable
CREATE TABLE "ActorProgress" (
    "actorId" UUID NOT NULL,
    "level" INTEGER NOT NULL,
    "xp" INTEGER NOT NULL,

    CONSTRAINT "ActorProgress_pkey" PRIMARY KEY ("actorId")
);

-- CreateTable
CREATE TABLE "ActorWallet" (
    "actorId" UUID NOT NULL,
    "copper" INTEGER NOT NULL,
    "silver" INTEGER NOT NULL,
    "gold" INTEGER NOT NULL,

    CONSTRAINT "ActorWallet_pkey" PRIMARY KEY ("actorId")
);

-- CreateTable
CREATE TABLE "SaveGame" (
    "id" UUID NOT NULL,
    "userId" UUID NOT NULL,
    "characterActorId" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "SaveGame_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Item" (
    "id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "type" "ItemType" NOT NULL,
    "rarity" "Rarity" NOT NULL,

    CONSTRAINT "Item_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ActorItem" (
    "actorId" UUID NOT NULL,
    "itemId" UUID NOT NULL,
    "quantity" INTEGER NOT NULL,
    "obtainedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ActorItem_pkey" PRIMARY KEY ("actorId","itemId")
);

-- CreateTable
CREATE TABLE "EquipmentSlot" (
    "id" UUID NOT NULL,
    "code" TEXT NOT NULL,
    "label" TEXT NOT NULL,

    CONSTRAINT "EquipmentSlot_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "EquippedItem" (
    "actorId" UUID NOT NULL,
    "slotId" UUID NOT NULL,
    "itemId" UUID NOT NULL,
    "equippedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "EquippedItem_pkey" PRIMARY KEY ("actorId","slotId")
);

-- CreateTable
CREATE TABLE "ItemAllowedSlot" (
    "itemId" UUID NOT NULL,
    "slotId" UUID NOT NULL,

    CONSTRAINT "ItemAllowedSlot_pkey" PRIMARY KEY ("itemId","slotId")
);

-- CreateTable
CREATE TABLE "LootTable" (
    "id" UUID NOT NULL,
    "monsterActorId" UUID NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "LootTable_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "LootEntry" (
    "lootTableId" UUID NOT NULL,
    "itemId" UUID NOT NULL,
    "dropRate" DOUBLE PRECISION NOT NULL,
    "minQty" INTEGER NOT NULL,
    "maxQty" INTEGER NOT NULL,

    CONSTRAINT "LootEntry_pkey" PRIMARY KEY ("lootTableId","itemId")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "EquipmentSlot_code_key" ON "EquipmentSlot"("code");

-- AddForeignKey
ALTER TABLE "UserCharacter" ADD CONSTRAINT "UserCharacter_actorId_fkey" FOREIGN KEY ("actorId") REFERENCES "Actor"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UserCharacter" ADD CONSTRAINT "UserCharacter_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MonsterProfile" ADD CONSTRAINT "MonsterProfile_actorId_fkey" FOREIGN KEY ("actorId") REFERENCES "Actor"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ActorStats" ADD CONSTRAINT "ActorStats_actorId_fkey" FOREIGN KEY ("actorId") REFERENCES "Actor"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ActorProgress" ADD CONSTRAINT "ActorProgress_actorId_fkey" FOREIGN KEY ("actorId") REFERENCES "Actor"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ActorWallet" ADD CONSTRAINT "ActorWallet_actorId_fkey" FOREIGN KEY ("actorId") REFERENCES "Actor"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SaveGame" ADD CONSTRAINT "SaveGame_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SaveGame" ADD CONSTRAINT "SaveGame_characterActorId_fkey" FOREIGN KEY ("characterActorId") REFERENCES "Actor"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ActorItem" ADD CONSTRAINT "ActorItem_actorId_fkey" FOREIGN KEY ("actorId") REFERENCES "Actor"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ActorItem" ADD CONSTRAINT "ActorItem_itemId_fkey" FOREIGN KEY ("itemId") REFERENCES "Item"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "EquippedItem" ADD CONSTRAINT "EquippedItem_actorId_fkey" FOREIGN KEY ("actorId") REFERENCES "Actor"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "EquippedItem" ADD CONSTRAINT "EquippedItem_slotId_fkey" FOREIGN KEY ("slotId") REFERENCES "EquipmentSlot"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "EquippedItem" ADD CONSTRAINT "EquippedItem_itemId_fkey" FOREIGN KEY ("itemId") REFERENCES "Item"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ItemAllowedSlot" ADD CONSTRAINT "ItemAllowedSlot_itemId_fkey" FOREIGN KEY ("itemId") REFERENCES "Item"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ItemAllowedSlot" ADD CONSTRAINT "ItemAllowedSlot_slotId_fkey" FOREIGN KEY ("slotId") REFERENCES "EquipmentSlot"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LootTable" ADD CONSTRAINT "LootTable_monsterActorId_fkey" FOREIGN KEY ("monsterActorId") REFERENCES "Actor"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LootEntry" ADD CONSTRAINT "LootEntry_lootTableId_fkey" FOREIGN KEY ("lootTableId") REFERENCES "LootTable"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LootEntry" ADD CONSTRAINT "LootEntry_itemId_fkey" FOREIGN KEY ("itemId") REFERENCES "Item"("id") ON DELETE CASCADE ON UPDATE CASCADE;
