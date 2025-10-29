CREATE TABLE `dance_images` (
	`id` int AUTO_INCREMENT NOT NULL,
	`danceId` int NOT NULL,
	`url` text NOT NULL,
	`type` enum('pattern-diagram','step-chart','hold-diagram','historical-photo','action-shot') NOT NULL,
	`caption` text,
	`orderIndex` int DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `dance_images_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `dance_videos` (
	`id` int AUTO_INCREMENT NOT NULL,
	`danceId` int NOT NULL,
	`title` varchar(255) NOT NULL,
	`url` text NOT NULL,
	`category` enum('tutorial','isu-demo','performance','comparison','historical') NOT NULL,
	`description` text,
	`year` int,
	`performers` text,
	`event` text,
	`durationSeconds` int,
	`orderIndex` int DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `dance_videos_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `dances` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(255) NOT NULL,
	`slug` varchar(255) NOT NULL,
	`level` enum('preliminary','pre-bronze','bronze','pre-silver','silver','pre-gold','gold','international') NOT NULL,
	`rhythm` varchar(100) NOT NULL,
	`timeSignature` varchar(20),
	`tempoBpm` int NOT NULL,
	`tempoMeasures` int,
	`durationSeconds` int,
	`sequencesRequired` int NOT NULL DEFAULT 2,
	`holdTypes` text,
	`yearCreated` int,
	`firstPerformance` text,
	`inventorId` int,
	`inventorNames` text,
	`description` text NOT NULL,
	`history` text,
	`characteristics` text,
	`culturalContext` text,
	`keyElements` text,
	`commonMistakes` text,
	`tips` text,
	`isuKeyPoints` text,
	`testLevel` varchar(100),
	`competitionStatus` varchar(100),
	`patternDiagramUrl` text,
	`musicUrl` text,
	`sheetMusicUrl` text,
	`difficultyRating` int DEFAULT 3,
	`featured` boolean DEFAULT false,
	`viewCount` int DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `dances_id` PRIMARY KEY(`id`),
	CONSTRAINT `dances_name_unique` UNIQUE(`name`),
	CONSTRAINT `dances_slug_unique` UNIQUE(`slug`)
);
--> statement-breakpoint
CREATE TABLE `historical_events` (
	`id` int AUTO_INCREMENT NOT NULL,
	`year` int NOT NULL,
	`date` varchar(50),
	`title` varchar(255) NOT NULL,
	`description` text NOT NULL,
	`category` enum('dance-creation','competition','rule-change','legend','milestone') NOT NULL,
	`relatedDanceId` int,
	`imageUrl` text,
	`videoUrl` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `historical_events_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `inventors` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(255) NOT NULL,
	`country` varchar(100),
	`bio` text,
	`photoUrl` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `inventors_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `user_progress` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`danceId` int NOT NULL,
	`learned` boolean DEFAULT false,
	`favorite` boolean DEFAULT false,
	`notes` text,
	`lastPracticed` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `user_progress_id` PRIMARY KEY(`id`)
);
