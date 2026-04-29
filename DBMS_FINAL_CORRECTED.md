**ESPORTS TOURNAMENT MANAGEMENT SYSTEM**

> 21CSC205P Database Management Systems
>
> A MINI PROJECT REPORT
>
> *Submitted by*
>
> MRIDUL KRISHNA \[RA2411003011023\]
>
> KAUSHIK NARAYAN \[RA2411003011028\]
>
> *Under the Guidance of*

# Dr. Vijayalakshmi M 

(Assistant Professor, CTECH)

> *in partial fulfillment of the requirements* *for the degree of*
>
> BACHELOR OF TECHNOLOGY
>
> in
>
> COMPUTER SCIENCE ENGINEERING
>
> with specialization in (Core)
>
> ![](media/image1.jpg){width="3.046527777777778in"
> height="0.9061668853893263in"}
>
> DEPARTMENT OF NETWORKING AND COMMUNICATIONS

SCHOOL OF COMPUTING

> COLLEGE OF ENGINEERING AND TECHNOLOGY
>
> SRM INSTITUTE OF SCIENCE AND TECHNOLOGY
>
> KATTANKULATHUR- 603 203
>
> MAY 2026

![](media/image1.jpg){width="2.1595833333333334in"
height="0.6423611111111112in"}

SRM INSTITUTE OF SCIENCE AND

> TECHNOLOGY KATTANKULATHUR -- 603 203
>
> BONAFIDE CERTIFICATE
>
> Certified that Project report titled "Esports Tournament Management
> System" is the Bonafide work of "MRIDUL KRISHNA \[RA2411003011023\]
> KAUSHIK NARAYAN \[RA2411003011028\] **"** who carried out the
> **21CSC205P Database Management Systems** mini project work under my
> supervision.

**COURSE FACULTY HEAD OF THE DEPARMENT**

DESIGNATION PROFESSOR AND HEAD

Department Department

#  ABSTRACT 

> The rapid growth of the esports industry has led to an increasing
> number of online and offline tournaments involving multiple teams,
> players, and game titles. However, many esports events are still
> managed manually or through basic tools such as spreadsheets and
> messaging platforms. This leads to several challenges, including
> inefficient player registration, scheduling conflicts, inaccurate
> score tracking, data redundancy, poor communication between organizers
> and participants, and lack of proper record maintenance. As
> tournaments grow larger, managing match fixtures, updating
> leaderboards, and maintaining player statistics becomes complex and
> time-consuming. These issues reduce operational efficiency and may
> affect the fairness and transparency of competitions.
>
> To address these challenges, the proposed **Esports Management
> System** offers a centralized, automated, and database-driven
> solution. The system is designed as a web-based platform that
> streamlines tournament organization by integrating registration,
> scheduling, score management, and performance tracking into a single
> application. By using structured database management techniques and
> role-based access control, the system ensures data accuracy, security,
> and efficient information retrieval.
>
> The platform provides several key features. Administrators can create
> and manage tournaments, schedule matches automatically, update
> results, and generate real-time leaderboards. Teams can register
> online, manage player rosters, and view match schedules. Players can
> maintain profiles that include game IDs, match history, and
> performance statistics. The system also supports automated
> notifications, secure data storage, and multi-tournament management.
> Overall, the Esports Management System enhances efficiency, reduces
> manual errors, improves transparency, and delivers a scalable solution
> for modern esports event management.

# TABLE OF CONTENTS 

+-----------+--------------------------------------------------+----------+
| **Chapter | **Title**                                        | > **Page |
| No.**     |                                                  | > no.**  |
+:=========:+:=================================================+:========:+
| 1         | Problem understanding, Identification of Entity  |          |
|           | and Relationships,                               |          |
|           |                                                  |          |
|           | Construction of DB using ER Model for their      |          |
|           | project                                          |          |
+-----------+--------------------------------------------------+----------+
| 2         | Design of Relational Schemas, Creation of        |          |
|           | Database and Tables for their project            |          |
+-----------+--------------------------------------------------+----------+
| 3         | 3.1Writing queries based on the concepts of      |          |
|           | Aggregate functions,                             |          |
|           |                                                  |          |
|           | constraints, sets                                |          |
|           +--------------------------------------------------+----------+
|           | 3.2 Writing complex queries based on subqueries, |          |
|           | joins and views                                  |          |
|           +--------------------------------------------------+----------+
|           | 3.3 Writing complex queries based on the         |          |
|           | concepts of functions,                           |          |
|           |                                                  |          |
|           | Triggers, Cursors and Exception Handling         |          |
+-----------+--------------------------------------------------+----------+
| 4         | 4.1 Analysing the pitfalls, identifying the      |          |
|           | dependencies, and applying                       |          |
|           |                                                  |          |
|           | Normalizations- 1NF, 2NF, 3NF                    |          |
|           +--------------------------------------------------+----------+
|           | 4.2 Analysing the pitfalls, identifying the      |          |
|           | dependencies, and applying                       |          |
|           |                                                  |          |
|           | Normalizations- 4NF, 5NF                         |          |
+-----------+--------------------------------------------------+----------+
| 5         | Implementation of concurrency control and        |          |
|           | recovery mechanisms.                             |          |
+-----------+--------------------------------------------------+----------+
| 6         | Front-end And Back-End Implementation code       |          |
+-----------+--------------------------------------------------+----------+
| 7         | Results and Discussions                          |          |
+-----------+--------------------------------------------------+----------+

# LIST OF FIGURES 

+----------+---------------------------------------------------+----------+
| **Figure | > **Name**                                        | **Page   |
| No.**    |                                                   | no.**    |
+:========:+:=================================================:+:========:+
| 1        | > **ER DIAGRAM**                                  | > **10** |
+----------+---------------------------------------------------+----------+
| 2        | **RELATIONAL SCHEMA DIAGRAM**                     | > 11     |
+----------+---------------------------------------------------+----------+

# LIST OF TABLES 

+----------+---------------------------------------------------+--------+
| **Figure | > **Name**                                        | **Page |
| No.**    |                                                   | no.**  |
+:========:+:=================================================:+:======:+
| 1        | > 2.1 Game                                        | > 12   |
+----------+---------------------------------------------------+--------+
| 2        | 2.2 Tournament                                    | > 12   |
+----------+---------------------------------------------------+--------+
| 3        | 2.3 Match                                         | > 12   |
+----------+---------------------------------------------------+--------+
| 4        | 2.4 Teams                                         | > 12   |
+----------+---------------------------------------------------+--------+
| 5        | 2.5 Player                                        | > 13   |
+----------+---------------------------------------------------+--------+
| 6        | 2.6 Match Stats                                   | > 13   |
+----------+---------------------------------------------------+--------+
| 7        | 2.7 Match Team                                    | > 13   |
+----------+---------------------------------------------------+--------+
| 8        | 2.8 Player Stats                                  | > 13   |
+----------+---------------------------------------------------+--------+
| 9        | 2.9 Tournament Stats                              | > 14   |
+----------+---------------------------------------------------+--------+

> **CHAPTER 1**

# PROBLEM UNDERSTANDING, IDENTIFICATION OF ENTITY AND RELATIONSHIPS, CONSTRUCTION OF DB USING ER MODEL FOR THE ESPORTS TOURNAMENT MANAGEMENT SYSTEM 

## 1.1 Introduction 

## The rapid growth of the esports industry and online gaming tournaments has created the need for efficient systems to manage teams, players, matches, and tournament data. Many esports events are still managed manually using spreadsheets, messaging applications, or disconnected tools. This often leads to scheduling conflicts, inaccurate score recording, poor data management, and lack of transparency.

## The Esports Management System is a web-based application designed to provide a centralized platform for managing esports tournaments efficiently. The system allows administrators to organize tournaments, manage teams and players, schedule matches, update scores, and generate leaderboards. A well-designed relational database is used to manage users, teams, matches, tournaments, and results effectively.

## 1.2 Motivation 

The motivation for this project arises from the increasing complexity of
esports event management. As tournaments grow in size and participation,
manual management becomes inefficient and error-prone. Organizers
require a reliable system to ensure smooth coordination, accurate score
tracking, and transparent ranking mechanisms.

This project aims to develop a structured and automated platform that
simplifies tournament management while enhancing user experience.
Additionally, the project serves as a practical implementation of
Database Management System (DBMS) concepts, including ER modeling,
relational schema design, normalization, and integrity constraints in a
real-world esports scenario.

## 1.3 Scope 

The scope of the Esports Management System includes:

• User registration and secure authentication\
• Tournament creation and management\
• Team registration and player profile management\
• Match scheduling and result updates\
• Leaderboard generation and ranking management\
• Performance tracking and statistics maintenance\
• Multi-tournament and multi-game support

The system is designed for esports organizers, teams, and players to
manage competitive gaming events efficiently.

## 1.4 Problem Statement 

> Many esports organizers lack a centralized and automated system to
> manage tournaments effectively. Existing methods rely heavily on
> manual coordination, which leads to scheduling errors, data
> inconsistency, and inefficient tracking of player and team
> performance.
>
> The problem is to design and implement a database-driven Esports
> Management System that organizes tournaments, manages teams and
> players, schedules matches, tracks scores, and generates rankings
> while ensuring data consistency, integrity, and scalability.

## 1.5 Project Requirements 

**Functional Requirements**

• The system should allow users (admins, teams, players) to register and
log in securely\
• Administrators should be able to create and manage tournaments\
• Teams should be able to register players\
• The system should schedule matches and update results\
• Leaderboards should be generated automatically\
• All tournament data should be stored accurately in the database

**Non-Functional Requirements**

• Data integrity and consistency\
• Secure storage of user credentials\
• Efficient database query performance\
• Scalability to support large tournaments\
• Reliability and availability of the system

**1.6 Identification of Entity and Relationships**

> **Entities Identified**
>
> The following entities are identified for the Esports Management
> System:
>
> **• User\**
> Stores login credentials and role information (Admin/Player/Team
> Manager).
>
> **• Team\**
> Stores team details and team information.
>
> **• Player\**
> Stores player profile details and team association.
>
> **• Tournament\**
> Represents esports competitions organized in the system.
>
> **• Match\**
> Stores match schedule, participating teams, and results.
>
> **• Tournament_Stats (Leaderboard)\**
> Tracks ranking, points, and final standings of teams per tournament.
> Implemented as the TOURNAMENT_STATS table in the database schema.
>
> **• Game\**
> Represents the video game (e.g., Valorant, League of Legends) that a
> tournament is based on. Each tournament belongs to exactly one game.
> Implemented as the GAME table in the schema.
>
> **Relationships Identified**

1.  **User -- Team\**
    • Relationship Type: One-to-Many\
    • Description: The User role (Admin/Team Manager/Player) is managed
    at the application layer. In the database schema, team management is
    handled directly through the TEAM and PLAYER tables without a
    separate USER table.\
    • Foreign Key Mapping:\
    Note: The User entity is a functional requirement for authentication
    (login/roles). It is not implemented as a separate table in this
    schema; access control is handled at the application layer.

2.  **Team -- Player\
    •** Relationship Type: One-to-Many\
    • Description: A team can have multiple players.\
    • Foreign Key Mapping:\
    player.team_id → team.team_id

3.  **Tournament -- Match\**
    • Relationship Type: One-to-Many\
    • Description: A tournament consists of multiple matches.\
    • Foreign Key Mapping:\
    match.tournament_id → tournament.tournament_id

4.  **Team -- Match\**
    • Relationship Type: Many-to-Many\
    • Description: Multiple teams participate in multiple matches.\
    • Implementation: Through an associative entity
    (Match_Participation).

5.  **Tournament -- Leaderboard\**
    • Relationship Type: One-to-Many\
    • Description: A tournament can have multiple leaderboard entries
    (one per team).\
    • Foreign Key Mapping:\
    tournament_stats.tourn_id → tournament.tourn_id

## 1.7 Construction of DB Using ER Model for the Esports Tournament Management System 

![](media/image2.png){width="6.690277777777778in"
height="8.54861111111111in"}

# Design of Relational Schemas, Creation of Database and Tables for Esports Tournament Management System

## 2.1 Relational Schema for Esports Gaming Tournament Management System

The relational schema of the **Esports Gaming Tournament Management
System** is derived from the Entity Relationship (ER) model. Each entity
is mapped to a corresponding table, with attributes represented as
columns. Primary keys uniquely identify records, while foreign keys are
used to establish relationships and maintain referential integrity. The
schema is designed to reduce redundancy, ensure data consistency, and
support efficient data retrieval. Relationships such as game-tournament
hosting, tournament-match containment, and player-performance tracking
are represented using foreign keys.![](media/image3.png){width="6.7in"
height="5.35in"}

The Figure 2.1 depicts the relational schema for the Esports Management
System, illustrating the structure of tables such as Game, Tournament,
Match, Team, Player, Match_Team, Player_Stats, Tournament_Stats, and
Match_Stats, along with their primary keys and foreign key
relationships. The diagram clearly represents how tournaments are hosted
by games, matches are conducted within tournaments, teams participate in
matches, and players\' performance statistics are recorded for each
match.

# 2.2 Description of Tables 

## Table 2.1: Game 

  ---------------------------------------------------------------------
  **Attribute Name**   **Data Type**     **Size**   **Constraints**
  -------------------- ----------------- ---------- -------------------
  game_id              INT               ---        Primary Key

  title                VARCHAR           255        NOT NULL

  genre                VARCHAR           100        NOT NULL

  publisher            VARCHAR           255        NOT NULL
  ---------------------------------------------------------------------

## Table 2.2: Tournament 

+------------------+------------+------------+--------------------------+
| > **Attribute    | > **Data   | > **Size** | > **Constraints**        |
| > Name**         | > Type**   |            |                          |
+:================:+:==========:+:==========:+:========================:+
| > tourn_id       | > INT      | > ---      | > Primary Key            |
+------------------+------------+------------+--------------------------+
| > game_id        | > INT      | > ---      | > Foreign Key, NOT NULL  |
+------------------+------------+------------+--------------------------+
| > name           | > VARCHAR  | > 255      | > NOT NULL               |
+------------------+------------+------------+--------------------------+
| > start_date     | > DATE     | > ---      | > NOT NULL               |
+------------------+------------+------------+--------------------------+
| > end_date       | > DATE     | > ---      | > ---                    |
+------------------+------------+------------+--------------------------+
| > prize_pool     | > DECIMAL  | > 15,2     | > NOT NULL               |
+------------------+------------+------------+--------------------------+

## Table 2.3: Match 

  -----------------------------------------------------------------------
  **Attribute       **Data Type**  **Size**   **Constraints**
  Name**                                      
  ----------------- -------------- ---------- ---------------------------
  match_id          INT            ---        Primary Key

  tourn_id          INT            ---        Foreign Key, NOT NULL

  match_date        DATE           ---        NOT NULL

  match_time        TIME           ---        ---

  round_name        VARCHAR        100        NOT NULL
  -----------------------------------------------------------------------

## Table 2.4: Team 

  ---------------------------------------------------------------------
  **Attribute Name**   **Data Type**     **Size**   **Constraints**
  -------------------- ----------------- ---------- -------------------
  team_id              INT               ---        Primary Key

  name                 VARCHAR           255        NOT NULL

  region               VARCHAR           100        NOT NULL

  f_year               INT               ---        ---

  coach_name           VARCHAR           255        ---
  ---------------------------------------------------------------------

## Table 2.5: Player 

+-------------------+--------------+---------+--------------------------+
| ## Attribute Name | ## Data Type | ## Size | ## Constraints           |
+===================+==============+=========+==========================+
| ## player_id      | ## INT       | ## ---  | ## Primary Key           |
+-------------------+--------------+---------+--------------------------+
| ## gamer_tag      | ## VARCHAR   | ## 100  | ## UNIQUE, NOT NULL      |
+-------------------+--------------+---------+--------------------------+
| ## name           | ## VARCHAR   | ## 255  | ## NOT NULL              |
+-------------------+--------------+---------+--------------------------+
| ## dob            | ## DATE      | ## ---  | ## ---                   |
+-------------------+--------------+---------+--------------------------+
| ## role           | ## VARCHAR   | ## 100  | ## NOT NULL              |
+-------------------+--------------+---------+--------------------------+
| ## ph_no          | ## VARCHAR   | ## 20   | ## ---                   |
+-------------------+--------------+---------+--------------------------+
| ## team_id        | ## INT       | ## ---  | ## Foreign Key, NOT NULL |
+-------------------+--------------+---------+--------------------------+

## 

## Table 2.6: Match Stats

  ------------------------------------------------------------------
  **Attribute       **Data       **Size**   **Constraints**
  Name**            Type**                  
  ----------------- ------------ ---------- ------------------------
  match_id          INT          ---        Primary Key, Foreign Key

  duration_mins     INT          ---        NOT NULL
  ------------------------------------------------------------------

## Table 2.7: Match Team 

+-------------------+--------------+---------+--------------------------+
| ## Attribute Name | ## Data Type | ## Size | ## Constraints           |
+===================+==============+=========+==========================+
| ## match_team_id  | ## INT       | ## ---  | ## Primary Key           |
+-------------------+--------------+---------+--------------------------+
| ## match_id       | ## INT       | ## ---  | ## Foreign Key, NOT NULL |
+-------------------+--------------+---------+--------------------------+
| ## team_id        | ## INT       | ## ---  | ## Foreign Key, NOT NULL |
+-------------------+--------------+---------+--------------------------+
| ## score          | ## INT       | ## ---  | ## DEFAULT 0             |
+-------------------+--------------+---------+--------------------------+
| ## side_label     | ## VARCHAR   | ## 50   | ## ---                   |
+-------------------+--------------+---------+--------------------------+
| ## win_flag       | ## BOOLEAN   | ## ---  | ## ---                   |
+-------------------+--------------+---------+--------------------------+

## 

## Table 2.8: Player Stats

  ------------------------------------------------------------------------
  **Attribute Name**  **Data Type** **Size**   **Constraints**
  ------------------- ------------- ---------- ---------------------------
  stats_id            INT           ---        Primary Key

  player_id           INT           ---        Foreign Key, NOT NULL

  match_id            INT           ---        Foreign Key, NOT NULL

  kills               INT           ---        DEFAULT 0

  deaths              INT           ---        DEFAULT 0

  assists             INT           ---        DEFAULT 0

  damage              INT           ---        DEFAULT 0
  ------------------------------------------------------------------------

## Table 2.9: Tournament Stats

  ------------------------------------------------------------------------
  **Attribute Name**  **Data Type** **Size**   **Constraints**
  ------------------- ------------- ---------- ---------------------------
  stats_id            INT           ---        Primary Key

  tourn_id            INT           ---        Foreign Key, NOT NULL

  team_id             INT           ---        Foreign Key, NOT NULL

  rank                INT           ---        ---

  points              INT           ---        DEFAULT 0
  ------------------------------------------------------------------------

# 2.3 Creation of Database and Tables - DDL Commands 

CREATE DATABASE IF NOT EXISTS esports_db;

USE esports_db;

\-- GAME TABLE

CREATE TABLE GAME (

    GAME_ID INT PRIMARY KEY,

    TITLE VARCHAR(255) NOT NULL,

    GENRE VARCHAR(100) NOT NULL,

    PUBLISHER VARCHAR(255) NOT NULL

);

\-- 2. Create TOURNAMENT table

CREATE TABLE TOURNAMENT (

    TOURN_ID INT PRIMARY KEY,

    NAME VARCHAR(255) NOT NULL,

    START_DATE DATE NOT NULL,

    END_DATE DATE,

    PRIZE_POOL DECIMAL(15, 2) NOT NULL,

    GAME_ID INT NOT NULL,

    FOREIGN KEY (GAME_ID) REFERENCES GAME(GAME_ID)

);

\-- 3. Create MATCH table

CREATE TABLE MATCH (

    MATCH_ID INT PRIMARY KEY,

    MATCH_DATE DATE NOT NULL,

MATCH_TIME TIME,

    ROUND_NAME VARCHAR(100) NOT NULL,

TOURN_ID INT NOT NULL,

    FOREIGN KEY (TOURN_ID) REFERENCES TOURNAMENT(TOURN_ID)

);

\-- 4. Create MATCH_STATS (Extension Table)

CREATE TABLE MATCH_STATS (

    MATCH_ID INT PRIMARY KEY,

DURATION_MINS INT NOT NULL,

    FOREIGN KEY (MATCH_ID) REFERENCES MATCH(MATCH_ID)

);

\-- 5. Create TEAM table

CREATE TABLE TEAM (

    TEAM_ID INT PRIMARY KEY,

    NAME VARCHAR(255) NOT NULL,

    REGION VARCHAR(100) NOT NULL,

    F_YEAR INT, \-- Foundation Year

    COACH_NAME VARCHAR(255)

);

\-- 6. Create TOURNAMENT_STATS (Team Rankings per Tournament)

CREATE TABLE TOURNAMENT_STATS (

    STATS_ID INT PRIMARY KEY,

TOURN_ID INT NOT NULL,

TEAM_ID INT NOT NULL,

RANK INT,

POINTS INT DEFAULT 0,

    FOREIGN KEY (TOURN_ID) REFERENCES TOURNAMENT(TOURN_ID),

    FOREIGN KEY (TEAM_ID) REFERENCES TEAM(TEAM_ID)

);

\-- 7. Create PLAYER table

CREATE TABLE PLAYER (

    PLAYER_ID INT PRIMARY KEY,

    GAMER_TAG VARCHAR(100) UNIQUE NOT NULL,

NAME VARCHAR(255) NOT NULL,

    DOB DATE,

    \-- AGE is derived from DOB; compute with TIMESTAMPDIFF(YEAR, DOB,
CURDATE())

    ROLE VARCHAR(100) NOT NULL,

    PH_NO VARCHAR(20),

TEAM_ID INT NOT NULL,

    FOREIGN KEY (TEAM_ID) REFERENCES TEAM(TEAM_ID)

);

\-- 8. Create MATCH_TEAM (Associative table for \'Played In\')

CREATE TABLE MATCH_TEAM (

    MATCH_TEAM_ID INT PRIMARY KEY,

MATCH_ID INT NOT NULL,

TEAM_ID INT NOT NULL,

SCORE INT DEFAULT 0,

    SIDE_LABEL VARCHAR(50), \-- e.g., \'Attacker\', \'Home\'

    WIN_FLAG BOOLEAN,

    FOREIGN KEY (MATCH_ID) REFERENCES MATCH(MATCH_ID),

    FOREIGN KEY (TEAM_ID) REFERENCES TEAM(TEAM_ID)

);

\-- 9. Create PLAYER_STATS table

CREATE TABLE PLAYER_STATS (

    STATS_ID INT PRIMARY KEY,

PLAYER_ID INT NOT NULL,

MATCH_ID INT NOT NULL,

    KILLS INT DEFAULT 0,

    DEATHS INT DEFAULT 0,

    ASSISTS INT DEFAULT 0,

    DAMAGE INT DEFAULT 0,

    FOREIGN KEY (PLAYER_ID) REFERENCES PLAYER(PLAYER_ID),

    FOREIGN KEY (MATCH_ID) REFERENCES MATCH(MATCH_ID)

);

**2.4 Insertion of tuples into the table -- DML commands**

## Insert SQL for Games

INSERT INTO GAME (GAME_ID, TITLE, GENRE, PUBLISHER)

VALUES (1, \'Valorant\', \'FPS\', \'Riot Games\'),

(2, \'League of Legends\', \'MOBA\', \'Riot Games\');

  ----------------------------------------------------------------
  **game_id**   **title**              **genre**   **publisher**
  ------------- ---------------------- ----------- ---------------
  1             Valorant               FPS         Riot Games

  2             League of Legends      MOBA        Riot Games
  ----------------------------------------------------------------

**Insert SQL for Tournaments**

INSERT INTO TOURNAMENT (TOURN_ID, NAME, START_DATE, END_DATE,
PRIZE_POOL, GAME_ID)

VALUES

(1, \'VCT Champions 2026\', \'2026-08-01\', \'2026-08-25\', 2250000.00,
1),

(2, \'Worlds 2026\', \'2026-10-10\', \'2026-11-05\', 5000000.00, 2);

  -------------------------------------------------------------------------------------------
  **TOURN_ID**   **NAME**      **START_DATE**   **END_DATE**   **PRIZE_POOL**   **GAME_ID**
  -------------- ------------- ---------------- -------------- ---------------- -------------
  1              VCT Champions 2026-08-01       2026-08-25     2250000.00       1
                 2026                                                           

  2              Worlds 2026   2026-10-10       2026-11-05     5000000.00       2
  -------------------------------------------------------------------------------------------

**Insert SQL for Match**

INSERT INTO MATCH (MATCH_ID, MATCH_DATE, MATCH_TIME, ROUND_NAME,
TOURN_ID)

VALUES

(1, \'2026-08-10\', \'10:30:00\', \'Grand Finals\', 1),

(2, \'2026-10-15\', \'14:00:00\', \'Semi Finals\', 2);

  --------------------------------------------------------------------------------
  **MATCH_ID**   **MATCH_DATE**   **MATCH_TIME**   **ROUND_NAME**   **TOURN_ID**
  -------------- ---------------- ---------------- ---------------- --------------
  1              2026-08-10       10:30:00         Grand Finals     1

  2              2026-10-15       14:00:00         Semi Finals      2
  --------------------------------------------------------------------------------

**Insert SQL for Match Stats**

INSERT INTO MATCH_STATS (MATCH_ID, DURATION_MINS)

VALUES (1, 45),

(2, 38);

**Insert SQL for Teams**

INSERT INTO TEAM (TEAM_ID, NAME, REGION, COACH_NAME)

VALUES (1, \'Sentinels\', \'NA\', \'Kaplan\'),

(2, \'Fnatic\', \'EU\', \'Elmapuddy\');

  -------------------------------------------------------------
  **team_id**   **name**       **region**   **coach_name**
  ------------- -------------- ------------ -------------------
  1             Sentinels      NA           Kaplan

  2             Fnatic         EU           Elmapuddy
  -------------------------------------------------------------

**Insert SQL for Players**\
INSERT INTO PLAYER (PLAYER_ID, GAMER_TAG, NAME, DOB, ROLE, PH_NO,
TEAM_ID)

VALUES

(101, \'TenZ\', \'Tyson Ngo\', \'2001-05-05\', \'Duelist\',
\'555-0101\', 1),

(102, \'Chronicle\', \'Timofey Khromov\', \'2002-08-16\', \'Initiator\',
\'555-0102\', 2),

(103, \'Boaster\', \'Jake Howlett\', \'1997-08-01\', \'IGL\',
\'555-0103\', 2),

(104, \'ShahZaM\', \'Shahzeeb Khan\', \'1997-11-24\', \'Sentinel\',
\'555-0104\', 1);

  --------------------------------------------------------------------------
  **PLAYER_ID**   **GAMER_TAG**   **NAME**         **ROLE**    **TEAM_ID**
  --------------- --------------- ---------------- ----------- -------------
  101             TenZ            Tyson Ngo        Duelist     1

  102             Chronicle       Timofey Khromov  Initiator   2

  103             Boaster         Jake Howlett     IGL         2

  104             ShahZaM         Shahzeeb Khan    Sentinel    1
  --------------------------------------------------------------------------

**Insert SQL for Match Team**

INSERT INTO MATCH_TEAM (MATCH_TEAM_ID, MATCH_ID, TEAM_ID, SCORE,
SIDE_LABEL, WIN_FLAG)

VALUES

(1, 1, 1, 13, \'Attackers\', TRUE),

(2, 1, 2, 11, \'Defenders\', FALSE),

(3, 2, 2, 16, \'Attackers\', TRUE),

(4, 2, 1, 14, \'Defenders\', FALSE);

  --------------------------------------------------------------------------------------------
  **MATCH_TEAM_ID**   **MATCH_ID**   **TEAM_ID**   **SCORE**   **SIDE_LABEL**   **WIN_FLAG**
  ------------------- -------------- ------------- ----------- ---------------- --------------
  1                   1              1             13          Attackers        1

  2                   1              2             11          Defenders        0

  3                   2              2             16          Attackers        1

  4                   2              1             14          Defenders        0
  --------------------------------------------------------------------------------------------

**Insert SQL for Player Stats**

INSERT INTO PLAYER_STATS (STATS_ID, PLAYER_ID, MATCH_ID, KILLS, DEATHS,
ASSISTS, DAMAGE)

VALUES

(1, 101, 1, 25, 12, 5, 4500),

(2, 102, 1, 18, 15, 8, 3200),

(3, 103, 2, 22, 10, 9, 3800),

(4, 104, 2, 15, 18, 6, 2900);

  -------------------------------------------------------------------------------------------------
  **STATS_ID**   **PLAYER_ID**   **MATCH_ID**   **KILLS**   **DEATHS**   **ASSISTS**   **DAMAGE**
  -------------- --------------- -------------- ----------- ------------ ------------- ------------
  1              101             1              25          12           5             4500

  2              102             1              18          15           8             3200

  3              103             2              22          10           9             3800

  4              104             2              15          18           6             2900
  -------------------------------------------------------------------------------------------------

**CHAPTER 3**

# Chapter 3: Complex Queries Based on Constraints, Sets, Joins, Views, PL/SQL Procedures, Functions, Triggers and Cursors

## 3.1 Adding Constraints and Queries Based on Constraints

Constraints are rules enforced on table columns to ensure accuracy and
integrity of the data. The following queries demonstrate adding and
using CHECK, UNIQUE, NOT NULL, FOREIGN KEY, and DEFAULT constraints.

**Question 1: Add a CHECK constraint to ensure that KILLS in
PLAYER_STATS is never negative.**

**SQL Statement:**

ALTER TABLE PLAYER_STATS

ADD CONSTRAINT chk_kills CHECK (KILLS \>= 0);

\-- Verify constraint by attempting a violation:

INSERT INTO PLAYER_STATS (STATS_ID, PLAYER_ID, MATCH_ID, KILLS, DEATHS,
ASSISTS, DAMAGE)

VALUES (99, 101, 1, -5, 2, 1, 100);

**Output:**

\-- Constraint added successfully.

\-- Violation attempt output:

ERROR 3819 (HY000): Check constraint \'chk_kills\' is violated.

**Question 2: Add a CHECK constraint to ensure PRIZE_POOL in TOURNAMENT
is always greater than zero.**

**SQL Statement:**

ALTER TABLE TOURNAMENT

ADD CONSTRAINT chk_prize CHECK (PRIZE_POOL \> 0);

\-- Verify constraint:

INSERT INTO TOURNAMENT (TOURN_ID, NAME, START_DATE, PRIZE_POOL, GAME_ID)

VALUES (99, \'Test Cup\', \'2026-01-01\', -500.00, 1);

**Output:**

\-- Constraint added successfully.

\-- Violation attempt output:

ERROR 3819 (HY000): Check constraint \'chk_prize\' is violated.

**Question 3: Add a UNIQUE constraint on PLAYER_STATS to prevent
duplicate stat records for the same player in the same match.**

**SQL Statement:**

ALTER TABLE PLAYER_STATS

ADD CONSTRAINT uq_player_match UNIQUE (PLAYER_ID, MATCH_ID);

\-- Verify by inserting a duplicate:

INSERT INTO PLAYER_STATS (STATS_ID, PLAYER_ID, MATCH_ID, KILLS, DEATHS,
ASSISTS, DAMAGE)

VALUES (99, 101, 1, 10, 5, 3, 1200);

**Output:**

\-- Constraint added successfully.

\-- Duplicate attempt output:

ERROR 1062 (23000): Duplicate entry \'101-1\' for key
\'uq_player_match\'.

**Question 4: Set the DEFAULT value of WIN_FLAG to FALSE in MATCH_TEAM
so that all new entries default to a loss until explicitly updated.**

**SQL Statement:**

ALTER TABLE MATCH_TEAM

ALTER WIN_FLAG SET DEFAULT FALSE;

\-- Verify by inserting without WIN_FLAG:

INSERT INTO MATCH_TEAM (MATCH_TEAM_ID, MATCH_ID, TEAM_ID, SCORE,
SIDE_LABEL)

VALUES (99, 1, 1, 0, \'Attackers\');

SELECT MATCH_TEAM_ID, WIN_FLAG FROM MATCH_TEAM WHERE MATCH_TEAM_ID = 99;

**Output:**

+\-\-\-\-\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\--+

\| MATCH_TEAM_ID \| WIN_FLAG \|

+\-\-\-\-\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\--+

\| 99 \| 0 \|

+\-\-\-\-\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\--+

1 row in set (0.00 sec)

## 3.2 Queries Based on Aggregate Functions

Aggregate functions perform calculations on sets of values and return a
single result. The following queries use COUNT, SUM, AVG, MAX, MIN,
GROUP BY, and HAVING.

**Question 1: Find the total number of registered players, the total
prize pool across all tournaments, and the average prize pool.**

**SQL Statement:**

SELECT COUNT(\*) AS Total_Players FROM PLAYER;

SELECT SUM(PRIZE_POOL) AS Total_Prize_Pool FROM TOURNAMENT;

SELECT AVG(PRIZE_POOL) AS Avg_Prize_Pool FROM TOURNAMENT;

**Output:**

+\-\-\-\-\-\-\-\-\-\-\-\-\-\--+

\| Total_Players \|

+\-\-\-\-\-\-\-\-\-\-\-\-\-\--+

\| 4 \|

+\-\-\-\-\-\-\-\-\-\-\-\-\-\--+

+\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\--+

\| Total_Prize_Pool \|

+\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\--+

\| 7250000.00 \|

+\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\--+

+\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\--+

\| Avg_Prize_Pool \|

+\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\--+

\| 3625000.00 \|

+\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\--+

**Question 2: Find the total kills, deaths, and assists per player
across all matches, and list only those players who have more than 20
total kills.**

**SQL Statement:**

SELECT PLAYER_ID,

SUM(KILLS) AS Total_Kills,

SUM(DEATHS) AS Total_Deaths,

SUM(ASSISTS) AS Total_Assists

FROM PLAYER_STATS

GROUP BY PLAYER_ID;

SELECT PLAYER_ID, SUM(KILLS) AS Total_Kills

FROM PLAYER_STATS

GROUP BY PLAYER_ID

HAVING SUM(KILLS) \> 20;

**Output:**

+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\-\-\-\--+

\| PLAYER_ID \| Total_Kills \| Total_Deaths \| Total_Assists \|

+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\-\-\-\--+

\| 101 \| 25 \| 12 \| 5 \|

\| 102 \| 18 \| 15 \| 8 \|

\| 103 \| 22 \| 10 \| 9 \|

\| 104 \| 15 \| 18 \| 6 \|

+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\-\-\-\--+

\-- Players with kills \> 20:

+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\-\--+

\| PLAYER_ID \| Total_Kills \|

+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\-\--+

\| 101 \| 25 \|

\| 103 \| 22 \|

+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\-\--+

**Question 3: Find the maximum and minimum kills scored across all
matches, and identify the team with the highest total score.**

**SQL Statement:**

SELECT MAX(KILLS) AS Max_Kills, MIN(KILLS) AS Min_Kills

FROM PLAYER_STATS;

SELECT TEAM_ID, SUM(SCORE) AS Total_Score

FROM MATCH_TEAM

GROUP BY TEAM_ID

ORDER BY Total_Score DESC

LIMIT 1;

**Output:**

+\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\--+

\| Max_Kills \| Min_Kills\|

+\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\--+

\| 25 \| 15 \|

+\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\--+

+\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\-\--+

\| TEAM_ID \| Total_Score \|

+\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\-\--+

\| 1 \| 27 \|

+\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\-\--+

## 3.3 Complex Queries Based on Sets

Set operations combine the results of two or more SELECT statements. The
following queries demonstrate UNION, INTERSECT (MySQL 8.0.31+), and
EXCEPT alternatives in MySQL.

**Question 1: Get a combined list of all team names and player gamer
tags in the system using UNION.**

**SQL Statement:**

SELECT NAME AS Identifier, \'Team\' AS Type FROM TEAM

UNION

SELECT GAMER_TAG AS Identifier, \'Player\' AS Type FROM PLAYER;

**Output:**

+\-\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\--+

\| Identifier \| Type \|

+\-\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\--+

\| Sentinels \| Team \|

\| Fnatic \| Team \|

\| TenZ \| Player \|

\| Chronicle \| Player \|

\| Boaster \| Player \|

\| ShahZaM \| Player \|

+\-\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\--+

6 rows in set (0.00 sec)

**Question 2: Find all teams that participated in both Match 1 and Match
2 using INTERSECT. PREREQUISITE: INTERSECT requires MySQL 8.0.31 or
higher. On older versions use: SELECT TEAM_ID FROM MATCH_TEAM WHERE
MATCH_ID = 1 AND TEAM_ID IN (SELECT TEAM_ID FROM MATCH_TEAM WHERE
MATCH_ID = 2);**

**SQL Statement:**

SELECT TEAM_ID FROM MATCH_TEAM WHERE MATCH_ID = 1

INTERSECT

SELECT TEAM_ID FROM MATCH_TEAM WHERE MATCH_ID = 2;

**Output:**

+\-\-\-\-\-\-\-\--+

\| TEAM_ID \|

+\-\-\-\-\-\-\-\--+

\| 1 \|

\| 2 \|

+\-\-\-\-\-\-\-\--+

2 rows in set (0.00 sec)

**Question 3: Find teams that played in Match 1 but did NOT play in
Match 2 (MySQL equivalent using NOT IN).**

**SQL Statement:**

SELECT TEAM_ID FROM MATCH_TEAM WHERE MATCH_ID = 1

AND TEAM_ID NOT IN (

SELECT TEAM_ID FROM MATCH_TEAM WHERE MATCH_ID = 2);

**Output:**

Empty set (0.00 sec)

\-- Both teams played in both matches, so no exclusive teams found.

## 3.4 Complex Queries Based on Subqueries

A subquery is a query nested inside another query. The following queries
demonstrate subqueries in WHERE, IN, and comparison operators.

**Question 1: Find all players who belong to a team based in the NA
region.**

**SQL Statement:**

SELECT PLAYER_ID, GAMER_TAG, ROLE

FROM PLAYER

WHERE TEAM_ID IN (

SELECT TEAM_ID FROM TEAM WHERE REGION = \'NA\'

);

**Output:**

+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\--+

\| PLAYER_ID \| GAMER_TAG \| ROLE \|

+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\--+

\| 101 \| TenZ \| Duelist\|

\| 104 \| ShahZaM \| Sentinel\|

+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\--+

2 rows in set (0.00 sec)

**Question 2: Find the player who scored the highest number of kills in
a single match.**

**SQL Statement:**

SELECT PLAYER_ID, KILLS

FROM PLAYER_STATS

WHERE KILLS = (SELECT MAX(KILLS) FROM PLAYER_STATS);

**Output:**

+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\--+

\| PLAYER_ID \| KILLS \|

+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\--+

\| 101 \| 25 \|

+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\--+

1 row in set (0.00 sec)

**Question 3: Find all tournaments where the prize pool is above the
average prize pool of all tournaments.**

**SQL Statement:**

SELECT NAME, PRIZE_POOL

FROM TOURNAMENT

WHERE PRIZE_POOL \> (SELECT AVG(PRIZE_POOL) FROM TOURNAMENT);

**Output:**

+\-\-\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\--+

\| NAME \| PRIZE_POOL \|

+\-\-\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\--+

\| Worlds 2026 \| 5000000.00 \|

+\-\-\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\--+

1 row in set (0.00 sec)

**Question 4: Find the names of all teams that have won at least one
match.**

**SQL Statement:**

SELECT NAME FROM TEAM

WHERE TEAM_ID IN (

SELECT TEAM_ID FROM MATCH_TEAM WHERE WIN_FLAG = TRUE

);

**Output:**

+\-\-\-\-\-\-\-\-\--+

\| NAME \|

+\-\-\-\-\-\-\-\-\--+

\| Sentinels\|

\| Fnatic \|

+\-\-\-\-\-\-\-\-\--+

2 rows in set (0.00 sec)

## 3.5 Complex Queries Based on Joins

Joins retrieve data from multiple tables based on related columns. The
following queries demonstrate INNER JOIN, LEFT JOIN, and multi-table
joins.

**Question 1: Get the full details of each player along with their team
name and region.**

**SQL Statement:**

SELECT P.PLAYER_ID, P.GAMER_TAG, P.ROLE,

T.NAME AS Team_Name, T.REGION

FROM PLAYER P

INNER JOIN TEAM T ON P.TEAM_ID = T.TEAM_ID;

**Output:**

+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\--+

\| PLAYER_ID \| GAMER_TAG \| ROLE \| Team_Name \| REGION \|

+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\--+

\| 101 \| TenZ \| Duelist \| Sentinels \| NA \|

\| 102 \| Chronicle \| Initiator\| Fnatic \| EU \|

\| 103 \| Boaster \| IGL \| Fnatic \| EU \|

\| 104 \| ShahZaM \| Sentinel \| Sentinels \| NA \|

+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\--+

4 rows in set (0.00 sec)

**Question 2: Get all match details along with the tournament name and
the game title it belongs to.**

**SQL Statement:**

SELECT M.MATCH_ID, M.MATCH_DATE, M.ROUND_NAME,

T.NAME AS Tournament_Name,

G.TITLE AS Game_Title

FROM \`MATCH\` M

INNER JOIN TOURNAMENT T ON M.TOURN_ID = T.TOURN_ID

INNER JOIN GAME G ON T.GAME_ID = G.GAME_ID;

**Output:**

+\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\--+

\| MATCH_ID \| MATCH_DATE \| ROUND_NAME \| Tournament_Name \| Game_Title
\|

+\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\--+

\| 1 \| 2026-08-10 \| Grand Finals\| VCT Champions 2026 \| Valorant \|

\| 2 \| 2026-10-15 \| Semi Finals \| Worlds 2026 \| League of Legends \|

+\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\--+

2 rows in set (0.00 sec)

**Question 3: Get each player\'s performance stats along with their
gamer tag and the match round name.**

**SQL Statement:**

SELECT P.GAMER_TAG, M.ROUND_NAME, M.MATCH_DATE,

PS.KILLS, PS.DEATHS, PS.ASSISTS, PS.DAMAGE

FROM PLAYER_STATS PS

INNER JOIN PLAYER P ON PS.PLAYER_ID = P.PLAYER_ID

INNER JOIN \`MATCH\` M ON PS.MATCH_ID = M.MATCH_ID;

**Output:**

+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\--+\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\--+

\| GAMER_TAG \| ROUND_NAME \| MATCH_DATE \| KILLS \| DEATHS \| ASSISTS
\| DAMAGE \|

+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\--+\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\--+

\| TenZ \| Grand Finals \| 2026-08-10 \| 25 \| 12 \| 5 \| 4500 \|

\| Chronicle \| Grand Finals \| 2026-08-10 \| 18 \| 15 \| 8 \| 3200 \|

\| Boaster \| Semi Finals \| 2026-10-15 \| 22 \| 10 \| 9 \| 3800 \|

\| ShahZaM \| Semi Finals \| 2026-10-15 \| 15 \| 18 \| 6 \| 2900 \|

+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\--+\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\--+

4 rows in set (0.00 sec)

**Question 4: List all teams and the matches they played in, including
teams with no match records (LEFT JOIN).**

**SQL Statement:**

SELECT T.NAME AS Team_Name,

MT.MATCH_ID, MT.SCORE, MT.WIN_FLAG

FROM TEAM T

LEFT JOIN MATCH_TEAM MT ON T.TEAM_ID = MT.TEAM_ID;

**Output:**

+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\--+

\| Team_Name \| MATCH_ID \| SCORE \| WIN_FLAG \|

+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\--+

\| Sentinels \| 1 \| 13 \| 1 \|

\| Sentinels \| 2 \| 14 \| 0 \|

\| Fnatic \| 1 \| 11 \| 0 \|

\| Fnatic \| 2 \| 16 \| 1 \|

+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\--+

4 rows in set (0.00 sec)

## 3.6 Complex Queries Based on Views

A view is a virtual table based on a stored SELECT query. Views simplify
complex queries and can restrict direct table access for security
purposes.

**Question 1: Create a view that shows each player\'s stats along with
their gamer tag, role, and match details.**

**SQL Statement:**

CREATE VIEW vw_Player_Match_Stats AS

SELECT P.GAMER_TAG, P.ROLE,

M.MATCH_DATE, M.ROUND_NAME,

PS.KILLS, PS.DEATHS, PS.ASSISTS, PS.DAMAGE

FROM PLAYER_STATS PS

INNER JOIN PLAYER P ON PS.PLAYER_ID = P.PLAYER_ID

INNER JOIN \`MATCH\` M ON PS.MATCH_ID = M.MATCH_ID;

SELECT \* FROM vw_Player_Match_Stats;

**Output:**

+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\--+\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\--+

\| GAMER_TAG \| ROLE \| MATCH_DATE \| ROUND_NAME \| KILLS \| DEATHS \|
ASSISTS \| DAMAGE \|

+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\--+\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\--+

\| TenZ \| Duelist \| 2026-08-10 \| Grand Finals \| 25 \| 12 \| 5 \|
4500 \|

\| Chronicle \| Initiator\| 2026-08-10 \| Grand Finals \| 18 \| 15 \| 8
\| 3200 \|

\| Boaster \| IGL \| 2026-10-15 \| Semi Finals \| 22 \| 10 \| 9 \| 3800
\|

\| ShahZaM \| Sentinel \| 2026-10-15 \| Semi Finals \| 15 \| 18 \| 6 \|
2900 \|

+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\--+\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\--+

4 rows in set (0.00 sec)

**Question 2: Create a tournament leaderboard view showing each team\'s
total score and number of wins per tournament.**

**SQL Statement:**

CREATE VIEW vw_Tournament_Leaderboard AS

SELECT T.NAME AS Tournament_Name,

TM.NAME AS Team_Name,

SUM(MT.SCORE) AS Total_Score,

SUM(MT.WIN_FLAG) AS Wins

FROM MATCH_TEAM MT

INNER JOIN TEAM TM ON MT.TEAM_ID = TM.TEAM_ID

INNER JOIN \`MATCH\` M ON MT.MATCH_ID = M.MATCH_ID

INNER JOIN TOURNAMENT T ON M.TOURN_ID = T.TOURN_ID

GROUP BY T.NAME, TM.NAME;

SELECT \* FROM vw_Tournament_Leaderboard ORDER BY Wins DESC;

**Output:**

+\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\--+

\| Tournament_Name \| Team_Name \| Total_Score \| Wins \|

+\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\--+

\| VCT Champions 2026 \| Sentinels \| 13 \| 1 \|

\| Worlds 2026 \| Fnatic \| 16 \| 1 \|

\| VCT Champions 2026 \| Fnatic \| 11 \| 0 \|

\| Worlds 2026 \| Sentinels \| 14 \| 0 \|

+\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\--+

4 rows in set (0.00 sec)

**Question 3: Create a view showing each game and its total prize money
across all associated tournaments, then query the view.**

**SQL Statement:**

CREATE VIEW vw_Game_Prize_Summary AS

SELECT G.TITLE AS Game_Title,

COUNT(T.TOURN_ID) AS Total_Tournaments,

SUM(T.PRIZE_POOL) AS Total_Prize_Money

FROM GAME G

INNER JOIN TOURNAMENT T ON G.GAME_ID = T.GAME_ID

GROUP BY G.TITLE;

SELECT \* FROM vw_Game_Prize_Summary;

**Output:**

+\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\--+

\| Game_Title \| Total_Tournaments \| Total_Prize_Money \|

+\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\--+

\| Valorant \| 1 \| 2250000.00 \|

\| League of Legends \| 1 \| 5000000.00 \|

+\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\--+

2 rows in set (0.00 sec)

## 3.7 Complex Queries Based on Procedures with Exception Handling

A stored procedure is a reusable block of SQL code stored in the
database. Exception handling using DECLARE \... HANDLER allows
procedures to catch and respond to runtime errors gracefully.

**Question 1: Create a procedure to safely insert a new player, handling
duplicate entry errors with a proper error message.**

**SQL Statement:**

DELIMITER \$\$

CREATE PROCEDURE proc_Insert_Player(

IN p_player_id INT,

IN p_gamer_tag VARCHAR(100),

IN p_name VARCHAR(255),

IN p_role VARCHAR(100),

IN p_team_id INT

)

BEGIN

DECLARE EXIT HANDLER FOR SQLSTATE \'23000\'

BEGIN

SELECT \'Error: Duplicate Player ID or Gamer Tag already exists.\' AS
Message;

END;

INSERT INTO PLAYER (PLAYER_ID, GAMER_TAG, NAME, ROLE, TEAM_ID)

VALUES (p_player_id, p_gamer_tag, p_name, p_role, p_team_id);

SELECT \'Player inserted successfully.\' AS Message;

END\$\$

DELIMITER ;

\-- Test 1: Successful insert

CALL proc_Insert_Player(105, \'Derke\', \'Nikita Sirmitev\',
\'Duelist\', 2);

\-- Test 2: Duplicate insert

CALL proc_Insert_Player(101, \'TenZ\', \'Tyson Ngo\', \'Duelist\', 1);

**Output:**

\-- Test 1 Output:

+\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\--+

\| Message \|

+\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\--+

\| Player inserted successfully.\|

+\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\--+

\-- Test 2 Output:

+\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\--+

\| Message \|

+\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\--+

\| Error: Duplicate Player ID or Gamer Tag already exists.\|

+\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\--+

**Question 2: Create a procedure to update a match score safely,
rejecting negative values and rolling back on any error.**

**SQL Statement:**

DELIMITER \$\$

CREATE PROCEDURE proc_Update_Score(

IN p_match_team_id INT,

IN p_score INT

)

BEGIN

DECLARE EXIT HANDLER FOR SQLEXCEPTION

BEGIN

ROLLBACK;

SELECT \'Error: Score update failed. Transaction rolled back.\' AS
Message;

END;

START TRANSACTION;

IF p_score \< 0 THEN

SIGNAL SQLSTATE \'45000\'

SET MESSAGE_TEXT = \'Score cannot be negative.\';

END IF;

UPDATE MATCH_TEAM SET SCORE = p_score

WHERE MATCH_TEAM_ID = p_match_team_id;

COMMIT;

SELECT \'Score updated successfully.\' AS Message;

END\$\$

DELIMITER ;

\-- Test 1: Valid score update

CALL proc_Update_Score(1, 15);

\-- Test 2: Negative score

CALL proc_Update_Score(1, -5);

**Output:**

\-- Test 1 Output:

+\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\--+

\| Message \|

+\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\--+

\| Score updated successfully. \|

+\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\--+

\-- Test 2 Output:

+\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\--+

\| Message \|

+\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\--+

\| Error: Score update failed. Transaction rolled back. \|

+\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\--+

**Question 3: Create a procedure to validate whether a tournament
exists, handling cases where the tournament ID is not found.**

**SQL Statement:**

DELIMITER \$\$

CREATE PROCEDURE proc_Check_Tournament(

IN p_tourn_id INT

)

BEGIN

DECLARE v_count INT;

DECLARE EXIT HANDLER FOR SQLEXCEPTION

BEGIN

SELECT \'Error: An unexpected error occurred.\' AS Message;

END;

SELECT COUNT(\*) INTO v_count

FROM TOURNAMENT

WHERE TOURN_ID = p_tourn_id;

IF v_count = 0 THEN

SIGNAL SQLSTATE \'45000\'

SET MESSAGE_TEXT = \'Error: Tournament does not exist.\';

ELSE

SELECT CONCAT(\'Tournament ID \', p_tourn_id, \' is valid and active.\')
AS Message;

END IF;

END\$\$

DELIMITER ;

\-- Test 1: Valid tournament

CALL proc_Check_Tournament(1);

\-- Test 2: Non-existent tournament

CALL proc_Check_Tournament(99);

**Output:**

\-- Test 1 Output:

+\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\--+

\| Message \|

+\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\--+

\| Tournament ID 1 is valid and active. \|

+\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\--+

\-- Test 2 Output:

+\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\--+

\| Message \|

+\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\--+

\| Error: Tournament does not exist.\|

+\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\--+

## 3.8 Complex Queries Based on Functions with Exception Handling

A stored function accepts input parameters, performs a computation, and
returns a single value. Functions can include conditional logic to
handle edge cases such as division by zero.

**Question 1: Create a function to calculate the Kill-to-Death (K/D)
ratio of a player, handling division by zero when a player has no
deaths.**

**SQL Statement:**

DELIMITER \$\$

CREATE FUNCTION fn_KD_Ratio(p_player_id INT)

RETURNS DECIMAL(10, 2)

NOT DETERMINISTIC READS SQL DATA

BEGIN

DECLARE total_kills INT;

DECLARE total_deaths INT;

DECLARE kd_ratio DECIMAL(10, 2);

SELECT SUM(KILLS), SUM(DEATHS)

INTO total_kills, total_deaths

FROM PLAYER_STATS

WHERE PLAYER_ID = p_player_id;

IF total_deaths = 0 THEN

SET kd_ratio = total_kills;

ELSE

SET kd_ratio = total_kills / total_deaths;

END IF;

RETURN kd_ratio;

END\$\$

DELIMITER ;

\-- Usage: Get K/D ratio for all players

SELECT GAMER_TAG, fn_KD_Ratio(PLAYER_ID) AS KD_Ratio

FROM PLAYER;

**Output:**

+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\--+

\| GAMER_TAG \| KD_Ratio \|

+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\--+

\| TenZ \| 2.08 \|

\| Chronicle \| 1.20 \|

\| Boaster \| 2.20 \|

\| ShahZaM \| 0.83 \|

+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\--+

4 rows in set (0.00 sec)

**Question 2: Create a function to return the total number of matches
played by a given team.**

**SQL Statement:**

DELIMITER \$\$

CREATE FUNCTION fn_Team_Match_Count(p_team_id INT)

RETURNS INT

NOT DETERMINISTIC READS SQL DATA

BEGIN

DECLARE match_count INT;

SELECT COUNT(\*) INTO match_count

FROM MATCH_TEAM

WHERE TEAM_ID = p_team_id;

RETURN match_count;

END\$\$

DELIMITER ;

\-- Usage: Show match count for all teams

SELECT NAME, fn_Team_Match_Count(TEAM_ID) AS Matches_Played

FROM TEAM;

**Output:**

+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\-\-\-\-\--+

\| NAME \| Matches_Played \|

+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\-\-\-\-\--+

\| Sentinels \| 2 \|

\| Fnatic \| 2 \|

+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\-\-\-\-\--+

2 rows in set (0.00 sec)

**Question 3: Create a function to calculate total damage dealt by a
player across all matches, returning 0 if the player has no records.**

**SQL Statement:**

DELIMITER \$\$

CREATE FUNCTION fn_Total_Damage(p_player_id INT)

RETURNS INT

NOT DETERMINISTIC READS SQL DATA

BEGIN

DECLARE total_dmg INT DEFAULT 0;

SELECT COALESCE(SUM(DAMAGE), 0)

INTO total_dmg

FROM PLAYER_STATS

WHERE PLAYER_ID = p_player_id;

RETURN total_dmg;

END\$\$

DELIMITER ;

\-- Usage: Show total damage per player

SELECT GAMER_TAG,

fn_Total_Damage(PLAYER_ID) AS Total_Damage

FROM PLAYER;

**Output:**

+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\-\-\--+

\| GAMER_TAG \| Total_Damage \|

+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\-\-\--+

\| TenZ \| 4500 \|

\| Chronicle \| 3200 \|

\| Boaster \| 3800 \|

\| ShahZaM \| 2900 \|

+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\-\-\--+

4 rows in set (0.00 sec)

## 3.9 Complex Queries Based on Triggers

A trigger is a stored procedure that automatically executes in response
to INSERT, UPDATE, or DELETE events on a table. Triggers enforce
business rules automatically at the database level.

**Question 1: Create a trigger that automatically sets WIN_FLAG based on
score whenever a match team score is updated. Note: This BEFORE UPDATE
trigger computes WIN_FLAG by comparing the updated row\'s score to the
opponent\'s current score. Since MySQL triggers fire per-row, this works
correctly for sequential updates. For full synchronization after bulk
updates, run a batch: UPDATE MATCH_TEAM mt JOIN (SELECT MATCH_ID,
MAX(SCORE) mx FROM MATCH_TEAM GROUP BY MATCH_ID) s ON
mt.MATCH_ID=s.MATCH_ID SET mt.WIN_FLAG=(mt.SCORE=s.mx);**

**SQL Statement:**

DELIMITER \$\$

CREATE TRIGGER trg_Update_WinFlag

BEFORE UPDATE ON MATCH_TEAM

FOR EACH ROW

BEGIN

DECLARE max_score INT;

SELECT MAX(SCORE) INTO max_score

FROM MATCH_TEAM

WHERE MATCH_ID = NEW.MATCH_ID

AND MATCH_TEAM_ID != NEW.MATCH_TEAM_ID;

SET NEW.WIN_FLAG = (NEW.SCORE \>= max_score);

END\$\$

DELIMITER ;

\-- Test: Update score and verify WIN_FLAG changes automatically

UPDATE MATCH_TEAM SET SCORE = 20 WHERE MATCH_TEAM_ID = 2;

SELECT MATCH_TEAM_ID, MATCH_ID, TEAM_ID, SCORE, WIN_FLAG

FROM MATCH_TEAM WHERE MATCH_ID = 1;

**Output:**

\-- After update (MATCH_TEAM_ID=2 score set to 20), WIN_FLAG
automatically recalculated:

+\-\-\-\-\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\--+\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\--+

\| MATCH_TEAM_ID \| MATCH_ID \| TEAM_ID \| SCORE \| WIN_FLAG \|

+\-\-\-\-\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\--+\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\--+

\| 1 \| 1 \| 1 \| 13 \| 0 \|

\| 2 \| 1 \| 2 \| 20 \| 1 \|

+\-\-\-\-\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\--+\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\--+

2 rows in set (0.00 sec)

**Question 2: Create a trigger that logs every new player insertion into
the PLAYER_LOG audit table.**

**SQL Statement:**

CREATE TABLE IF NOT EXISTS PLAYER_LOG (

LOG_ID INT AUTO_INCREMENT PRIMARY KEY,

PLAYER_ID INT,

GAMER_TAG VARCHAR(100),

LOG_TIME DATETIME DEFAULT CURRENT_TIMESTAMP,

ACTION VARCHAR(50)

);

DELIMITER \$\$

CREATE TRIGGER trg_Log_New_Player

AFTER INSERT ON PLAYER

FOR EACH ROW

BEGIN

INSERT INTO PLAYER_LOG (PLAYER_ID, GAMER_TAG, ACTION)

VALUES (NEW.PLAYER_ID, NEW.GAMER_TAG, \'INSERT\');

END\$\$

DELIMITER ;

\-- Test: Insert a player and check log

INSERT INTO PLAYER (PLAYER_ID, GAMER_TAG, NAME, ROLE, TEAM_ID)

VALUES (106, \'Neon\', \'Jia Lorencin\', \'Duelist\', 1);

SELECT \* FROM PLAYER_LOG;

**Output:**

+\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\--+

\| LOG_ID \| PLAYER_ID \| GAMER_TAG \| LOG_TIME \| ACTION \|

+\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\--+

\| 1 \| 101 \| TenZ \| 2026-08-10 10:30:00 \| INSERT \|

\| 2 \| 102 \| Chronicle \| 2026-08-10 10:30:00 \| INSERT \|

\| 3 \| 103 \| Boaster \| 2026-08-10 10:30:00 \| INSERT \|

\| 4 \| 104 \| ShahZaM \| 2026-08-10 10:30:00 \| INSERT \|

\| 5 \| 106 \| Neon \| 2026-08-10 10:31:00 \| INSERT \|

+\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\--+

5 rows in set (0.00 sec)

**Question 3: Create a trigger that prevents deletion of a team if the
team has existing match records.**

**SQL Statement:**

DELIMITER \$\$

CREATE TRIGGER trg_Prevent_Team_Delete

BEFORE DELETE ON TEAM

FOR EACH ROW

BEGIN

DECLARE match_count INT;

SELECT COUNT(\*) INTO match_count

FROM MATCH_TEAM

WHERE TEAM_ID = OLD.TEAM_ID;

IF match_count \> 0 THEN

SIGNAL SQLSTATE \'45000\'

SET MESSAGE_TEXT = \'Cannot delete team with existing match records.\';

END IF;

END\$\$

DELIMITER ;

\-- Test 1: Try to delete a team with matches

DELETE FROM TEAM WHERE TEAM_ID = 1;

\-- Test 2: Delete a team with no matches (safe)

INSERT INTO TEAM (TEAM_ID, NAME, REGION) VALUES (99, \'Test Team\',
\'NA\');

DELETE FROM TEAM WHERE TEAM_ID = 99;

**Output:**

\-- Test 1 Output:

ERROR 1644 (45000): Cannot delete team with existing match records.

\-- Test 2 Output:

Query OK, 1 row affected (0.01 sec)

## 3.10 Complex Queries Based on Cursors

A cursor is a database object that allows row-by-row processing of a
result set inside a stored procedure. Cursors use OPEN, FETCH, and CLOSE
operations along with a NOT FOUND handler to iterate through records.

**Question 1: Create a cursor-based procedure to iterate through all
players and display their K/D ratio one by one.**

**SQL Statement:**

DELIMITER \$\$

CREATE PROCEDURE proc_Show_KD_Ratios()

BEGIN

DECLARE done INT DEFAULT 0;

DECLARE v_player_id INT;

DECLARE v_gamer_tag VARCHAR(100);

DECLARE v_kills INT;

DECLARE v_deaths INT;

DECLARE v_kd DECIMAL(10,2);

DECLARE cur_players CURSOR FOR

SELECT P.PLAYER_ID, P.GAMER_TAG,

SUM(PS.KILLS), SUM(PS.DEATHS)

FROM PLAYER P

JOIN PLAYER_STATS PS ON P.PLAYER_ID = PS.PLAYER_ID

GROUP BY P.PLAYER_ID, P.GAMER_TAG;

DECLARE CONTINUE HANDLER FOR NOT FOUND SET done = 1;

OPEN cur_players;

read_loop: LOOP

FETCH cur_players INTO v_player_id, v_gamer_tag, v_kills, v_deaths;

IF done THEN LEAVE read_loop; END IF;

IF v_deaths = 0 THEN

SET v_kd = v_kills;

ELSE

SET v_kd = v_kills / v_deaths;

END IF;

SELECT v_player_id AS Player_ID,

v_gamer_tag AS Gamer_Tag,

v_kd AS KD_Ratio;

END LOOP;

CLOSE cur_players;

END\$\$

DELIMITER ;

CALL proc_Show_KD_Ratios();

**Output:**

+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\--+

\| Player_ID \| Gamer_Tag \| KD_Ratio \|

+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\--+

\| 101 \| TenZ \| 2.08 \|

+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\--+

+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\--+

\| Player_ID \| Gamer_Tag \| KD_Ratio \|

+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\--+

\| 102 \| Chronicle \| 1.20 \|

+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\--+

+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\--+

\| Player_ID \| Gamer_Tag \| KD_Ratio \|

+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\--+

\| 103 \| Boaster \| 2.20 \|

+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\--+

+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\--+

\| Player_ID \| Gamer_Tag \| KD_Ratio \|

+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\--+

\| 104 \| ShahZaM \| 0.83 \|

+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\--+

**Question 2: Create a cursor-based procedure to iterate through all
teams and display their total score across all matches.**

**SQL Statement:**

DELIMITER \$\$

CREATE PROCEDURE proc_Show_Team_Scores()

BEGIN

DECLARE done INT DEFAULT 0;

DECLARE v_team_id INT;

DECLARE v_total_score INT;

DECLARE cur_teams CURSOR FOR

SELECT TEAM_ID, SUM(SCORE)

FROM MATCH_TEAM

GROUP BY TEAM_ID;

DECLARE CONTINUE HANDLER FOR NOT FOUND SET done = 1;

OPEN cur_teams;

score_loop: LOOP

FETCH cur_teams INTO v_team_id, v_total_score;

IF done THEN LEAVE score_loop; END IF;

SELECT v_team_id AS Team_ID,

v_total_score AS Total_Score;

END LOOP;

CLOSE cur_teams;

END\$\$

DELIMITER ;

CALL proc_Show_Team_Scores();

**Output:**

+\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\-\--+

\| Team_ID \| Total_Score \|

+\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\-\--+

\| 1 \| 27 \|

+\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\-\--+

+\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\-\--+

\| Team_ID \| Total_Score \|

+\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\-\--+

\| 2 \| 27 \|

+\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\-\--+

**Question 3: Create a cursor-based procedure to iterate through all
matches and display the winner team name for each match.**

**SQL Statement:**

DELIMITER \$\$

CREATE PROCEDURE proc_Show_Match_Winners()

BEGIN

DECLARE done INT DEFAULT 0;

DECLARE v_match_id INT;

DECLARE v_team_id INT;

DECLARE v_score INT;

DECLARE cur_winners CURSOR FOR

SELECT MT.MATCH_ID, MT.TEAM_ID, MT.SCORE

FROM MATCH_TEAM MT

WHERE MT.WIN_FLAG = TRUE;

DECLARE CONTINUE HANDLER FOR NOT FOUND SET done = 1;

OPEN cur_winners;

winner_loop: LOOP

FETCH cur_winners INTO v_match_id, v_team_id, v_score;

IF done THEN LEAVE winner_loop; END IF;

SELECT v_match_id AS Match_ID,

(SELECT NAME FROM TEAM WHERE TEAM_ID = v_team_id) AS Winner,

v_score AS Winning_Score;

END LOOP;

CLOSE cur_winners;

END\$\$

DELIMITER ;

CALL proc_Show_Match_Winners();

**Output:**

+\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\-\-\-\--+

\| Match_ID \| Winner \| Winning_Score \|

+\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\-\-\-\--+

\| 1 \| Sentinels \| 13 \|

+\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\-\-\-\--+

+\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\-\-\-\--+

\| Match_ID \| Winner \| Winning_Score \|

+\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\-\-\-\--+

\| 2 \| Fnatic \| 16 \|

+\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\--+\-\-\-\-\-\-\-\-\-\-\-\-\-\--+

**CHAPTER 4**

**ANALYZING THE PITFALLS, IDENTIFYING THE DEPENDENCIES, AND APPLYING
NORMALIZATIONS**

**4.1 Pitfalls in the Denormalized Relation**

To demonstrate all normalization steps, a single denormalized table
ESPORTS_MASTER is constructed by flattening all entities of the Esports
Tournament Management System into one relation. This table contains
redundant data and is used to identify anomalies and functional
dependencies before applying each normal form.

**Denormalized Table: ESPORTS_MASTER**

*Part 1 --- Player and Team Attributes*

  -------------------------------------------------------------------------------------------------------------------------
  **player_id**   **player_name**   **gamer_tag**   **role**    **team_id**   **team_name**   **region**   **coach_name**
  --------------- ----------------- --------------- ----------- ------------- --------------- ------------ ----------------
  101             Tyson Ngo         TenZ            Duelist     1             Sentinels       NA           Kaplan

  102             Timofey Khromov   Chronicle       Initiator   2             Fnatic          EU           Elmapuddy

  103             Jake Howlett      Boaster         IGL         2             Fnatic          EU           Elmapuddy

  104             Shahzeeb Khan     ShahZaM         Sentinel    1             Sentinels       NA           Kaplan
  -------------------------------------------------------------------------------------------------------------------------

*Part 2 --- Game, Tournament, Match, and Performance Attributes*

  --------------------------------------------------------------------------------------------------------------------------------------------------
  **game_title**   **genre**   **tourn_name**   **prize_pool**   **match_id**   **round_name**   **kills**   **deaths**   **assists**   **damage**
  ---------------- ----------- ---------------- ---------------- -------------- ---------------- ----------- ------------ ------------- ------------
  Valorant         FPS         VCT Champions    2,250,000        1              Grand Finals     25          12           5             4500
                               2026                                                                                                     

  Valorant         FPS         VCT Champions    2,250,000        1              Grand Finals     18          15           8             3200
                               2026                                                                                                     

  League of        MOBA        Worlds 2026      5,000,000        2              Semi Finals      22          10           9             3800
  Legends                                                                                                                               

  League of        MOBA        Worlds 2026      5,000,000        2              Semi Finals      15          18           6             2900
  Legends                                                                                                                               
  --------------------------------------------------------------------------------------------------------------------------------------------------

**Identified Pitfalls / Anomalies**

**1. Insertion Anomaly:** A new game (e.g., CS2) cannot be added without
also creating a player, tournament and match record, forcing unwanted
dummy rows.

**2. Update Anomaly:** If Sentinels changes their coach, coach_name must
be updated in every row where team_id = 1. Missing even one row causes
inconsistency.

**3. Deletion Anomaly:** Deleting all rows for player_id = 101 (TenZ)
also destroys information about Sentinels, Valorant, and VCT Champions
2026 --- unintended data loss.

**4. Data Redundancy:** \'Fnatic\', \'EU\', \'Elmapuddy\', \'Valorant\',
\'FPS\', \'VCT Champions 2026\', and \'2,250,000\' are all repeated
across multiple rows.

**4.2 First Normal Form (1NF)**

**4.2.1 Identify Dependency**

A relation is in 1NF if all attributes contain only atomic (indivisible)
values and there are no repeating groups. In the raw ESPORTS_MASTER
table, the attribute game_titles_played was originally stored as a
comma-separated list (e.g., \'Valorant, CS2\'), violating atomicity.

Before 1NF --- Non-Atomic Attribute (game_titles_played):

  ------------------------------------------------------------------------------------
  **player_id**   **player_name**   **game_titles_played   **team_name**   **kills**
                                    \[NON-ATOMIC\]**                       
  --------------- ----------------- ---------------------- --------------- -----------
  101             Tyson Ngo         Valorant, CS2          Sentinels       25

  102             Timofey Khromov   Valorant               Fnatic          18

  103             Jake Howlett      League of Legends,     Fnatic          22
                                    Dota 2                                 

  104             Shahzeeb Khan     Valorant, League of    Sentinels       15
                                    Legends                                
  ------------------------------------------------------------------------------------

**4.2.2 Apply Normalization to 1NF**

To achieve 1NF, all multi-valued attributes are eliminated. Each cell
must hold a single atomic value. The table is flattened so every row
represents exactly one player\'s performance in one match for one game.
The composite primary key becomes (player_id, match_id).

After 1NF --- ESPORTS_1NF \[PK: (player_id, match_id)\]:

  -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
  **player_id**   **player_name**   **gamer_tag**   **role**    **team_name**   **region**   **game_title**   **tourn_name**   **match_id**   **round_name**   **kills**   **deaths**
  --------------- ----------------- --------------- ----------- --------------- ------------ ---------------- ---------------- -------------- ---------------- ----------- ------------
  101             Tyson Ngo         TenZ            Duelist     Sentinels       NA           Valorant         VCT Champs 2026  1              Grand Finals     25          12

  102             Timofey K.        Chronicle       Initiator   Fnatic          EU           Valorant         VCT Champs 2026  1              Grand Finals     18          15

  103             Jake Howlett      Boaster         IGL         Fnatic          EU           League of        Worlds 2026      2              Semi Finals      22          10
                                                                                             Legends                                                                       

  104             Shahzeeb K.       ShahZaM         Sentinel    Sentinels       NA           League of        Worlds 2026      2              Semi Finals      15          18
                                                                                             Legends                                                                       
  -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

All attributes are now atomic. The table satisfies 1NF.

**4.3 Second Normal Form (2NF)**

**4.3.1 Identify Dependency**

A relation is in 2NF if it is in 1NF and every non-key attribute is
fully functionally dependent on the entire composite primary key.
Partial dependencies (non-key attributes depending on only part of the
key) must be eliminated.

In ESPORTS_1NF with composite key (player_id, match_id), the following
partial dependencies exist:

  -------------------------------------------------------------------
  **Partial        **Affected Attributes**    **Issue**
  Dependency**                                
  ---------------- -------------------------- -----------------------
  player_id →      player_name, gamer_tag,    These depend only on
  (alone)          role, team_name, region,   player_id, not the full
                   coach_name                 composite key

  match_id →       match_date, round_name,    These depend only on
  (alone)          tourn_name, prize_pool,    match_id, not the full
                   game_title, genre          composite key

  (player_id,      kills, deaths, assists,    Fully dependent on the
  match_id) →      damage                     composite key ✓
  -------------------------------------------------------------------

**4.3.2 Apply Normalization to 2NF**

Decompose ESPORTS_1NF into three relations, each with full functional
dependencies:

**PLAYER_TEAM_2NF (PK: player_id)**

  ---------------------------------------------------------------------------------------------------------
  **player_id   **player_name**   **gamer_tag**   **role**    **team_name**   **region**   **coach_name**
  (PK)**                                                                                   
  ------------- ----------------- --------------- ----------- --------------- ------------ ----------------
  101           Tyson Ngo         TenZ            Duelist     Sentinels       NA           Kaplan

  102           Timofey Khromov   Chronicle       Initiator   Fnatic          EU           Elmapuddy

  103           Jake Howlett      Boaster         IGL         Fnatic          EU           Elmapuddy

  104           Shahzeeb Khan     ShahZaM         Sentinel    Sentinels       NA           Kaplan
  ---------------------------------------------------------------------------------------------------------

**MATCH_TOURN_2NF (PK: match_id)**

  -------------------------------------------------------------------------------------------------------------
  **match_id   **match_date**   **round_name**   **tourn_name**   **prize_pool**   **game_title**   **genre**
  (PK)**                                                                                            
  ------------ ---------------- ---------------- ---------------- ---------------- ---------------- -----------
  1            2026-08-10       Grand Finals     VCT Champions    2,250,000        Valorant         FPS
                                                 2026                                               

  2            2026-10-15       Semi Finals      Worlds 2026      5,000,000        League of        MOBA
                                                                                   Legends          
  -------------------------------------------------------------------------------------------------------------

**PLAYER_STATS_2NF (PK: player_id + match_id --- Full Dependency)**

  ------------------------------------------------------------------------------
  **player_id   **match_id   **kills**   **deaths**   **assists**   **damage**
  (PK)**        (PK)**                                              
  ------------- ------------ ----------- ------------ ------------- ------------
  101           1            25          12           5             4500

  102           1            18          15           8             3200

  103           2            22          10           9             3800

  104           2            15          18           6             2900
  ------------------------------------------------------------------------------

Partial dependencies eliminated. All three tables are now in 2NF.

**4.4 Third Normal Form (3NF)**

**4.4.1 Identify Dependency**

A relation is in 3NF if it is in 2NF and no non-key attribute is
transitively dependent on the primary key (no non-key attribute depends
on another non-key attribute).

Transitive dependencies found in the 2NF tables:

  --------------------------------------------------------------------
  **Table**         **Transitive Dependency**    **Issue**
  ----------------- ---------------------------- ---------------------
  PLAYER_TEAM_2NF   player_id → team_id →        Team attributes
                    team_name, region,           depend on team_id,
                    coach_name                   not directly on
                                                 player_id

  MATCH_TOURN_2NF   match_id → tourn_id →        Tournament attributes
                    tourn_name, prize_pool,      depend on tourn_id,
                    game_id                      not match_id

  MATCH_TOURN_2NF   tourn_id → game_id →         Game attributes
                    game_title, genre, publisher depend on game_id,
                                                 not tourn_id
  --------------------------------------------------------------------

**4.4.2 Apply Normalization to 3NF**

Decompose to isolate each entity\'s attributes. Each entity receives its
own dedicated table:

**PLAYER (PK: player_id)**

  -----------------------------------------------------------------------------
  **player_id   **player_name**   **gamer_tag**   **role**    **team_id (FK)**
  (PK)**                                                      
  ------------- ----------------- --------------- ----------- -----------------
  101           Tyson Ngo         TenZ            Duelist     1

  102           Timofey Khromov   Chronicle       Initiator   2

  103           Jake Howlett      Boaster         IGL         2

  104           Shahzeeb Khan     ShahZaM         Sentinel    1
  -----------------------------------------------------------------------------

**TEAM (PK: team_id)**

  -------------------------------------------------------------------
  **team_id (PK)** **team_name**    **region**       **coach_name**
  ---------------- ---------------- ---------------- ----------------
  1                Sentinels        NA               Kaplan

  2                Fnatic           EU               Elmapuddy
  -------------------------------------------------------------------

**MATCH (PK: match_id)**

  -------------------------------------------------------------------
  **match_id       **match_date**   **round_name**   **tourn_id
  (PK)**                                             (FK)**
  ---------------- ---------------- ---------------- ----------------
  1                2026-08-10       Grand Finals     1

  2                2026-10-15       Semi Finals      2
  -------------------------------------------------------------------

**TOURNAMENT (PK: tourn_id)**

  -------------------------------------------------------------------
  **tourn_id       **tourn_name**   **prize_pool**   **game_id (FK)**
  (PK)**                                             
  ---------------- ---------------- ---------------- ----------------
  1                VCT Champions    2,250,000.00     1
                   2026                              

  2                Worlds 2026      5,000,000.00     2
  -------------------------------------------------------------------

**GAME (PK: game_id)**

  -------------------------------------------------------------------
  **game_id (PK)** **game_title**   **genre**        **publisher**
  ---------------- ---------------- ---------------- ----------------
  1                Valorant         FPS              Riot Games

  2                League of        MOBA             Riot Games
                   Legends                           
  -------------------------------------------------------------------

**PLAYER_STATS (PK: player_id + match_id)**

  ------------------------------------------------------------------------------
  **player_id   **match_id   **kills**   **deaths**   **assists**   **damage**
  (PK)**        (PK)**                                              
  ------------- ------------ ----------- ------------ ------------- ------------
  101           1            25          12           5             4500

  102           1            18          15           8             3200

  103           2            22          10           9             3800

  104           2            15          18           6             2900
  ------------------------------------------------------------------------------

All transitive dependencies eliminated. All tables are now in 3NF. This
corresponds exactly to the final schema of the Esports Management
System.

**4.5 Boyce-Codd Normal Form (BCNF)**

**4.5.1 Identify Dependency**

A relation is in BCNF if for every non-trivial functional dependency X →
Y, X is a superkey. BCNF is a stricter version of 3NF and resolves
anomalies that 3NF does not handle when a table has overlapping
candidate keys.

Analysis of each 3NF table for BCNF compliance:

  --------------------------------------------------------------------
  **Table**      **Functional        **Candidate   **BCNF Status**
                 Dependencies**      Keys**        
  -------------- ------------------- ------------- -------------------
  PLAYER         player_id → all     player_id,    ✓ BCNF (both are
                 attrs; gamer_tag →  gamer_tag     superkeys)
                 all attrs                         

  TEAM           team_id →           team_id       ✓ BCNF
                 team_name, region,                
                 coach_name                        

  MATCH          match_id →          match_id      ✓ BCNF
                 match_date,                       
                 round_name,                       
                 tourn_id                          

  TOURNAMENT     tourn_id →          tourn_id      ✓ BCNF
                 tourn_name,                       
                 prize_pool, game_id               

  GAME           game_id →           game_id       ✓ BCNF
                 game_title, genre,                
                 publisher                         

  PLAYER_STATS   (player_id,         (player_id,   ✓ BCNF
                 match_id) → kills,  match_id)     
                 deaths, assists,                  
                 damage                            
  --------------------------------------------------------------------

**4.5.2 Apply Normalization to BCNF**

All tables produced by 3NF decomposition are already in BCNF. Every
determinant in each functional dependency is a candidate key (superkey).
No further decomposition is required.

**Note:** In the PLAYER table, both player_id and gamer_tag are
candidate keys. Since every FD has a candidate key as its determinant,
BCNF is fully satisfied.

**4.6 Fourth Normal Form (4NF)**

**4.6.1 Identify Dependency**

A relation is in 4NF if it is in BCNF and contains no non-trivial
multi-valued dependencies (MVDs). A multi-valued dependency X →→ Y means
that for each value of X, there is a set of Y values that is completely
independent of all other attributes.

Consider a PLAYER_PROFILE table where a player can play multiple roles
and is registered for multiple games independently:

  --------------------------------------------------------------------
  **player_id**          **role**               **game_title**
  ---------------------- ---------------------- ----------------------
  101                    Duelist                Valorant

  101                    Duelist                CS2

  101                    IGL                    Valorant

  101                    IGL                    CS2

  102                    Initiator              Valorant

  102                    Initiator              League of Legends
  --------------------------------------------------------------------

Multi-valued dependencies identified:

player_id →→ role (a player independently holds multiple roles)

player_id →→ game_title (a player independently plays multiple games)

Since role and game_title are independent of each other, this violates
4NF. Joining the two projections back produces spurious tuples. For
player 101 with 2 roles and 2 games, the table has 4 rows --- any
projection and re-join recreates those 4 rows correctly only because
both MVDs are stored together. Removing one MVD group will generate
phantom data.

**4.6.2 Apply Normalization to 4NF**

Decompose PLAYER_PROFILE into two binary relations, each containing
exactly one multi-valued dependency:

**PLAYER_ROLE (PK: player_id + role)**

  -------------------------------------------------------------------
  **player_id (PK)**                **role (PK)**
  --------------------------------- ---------------------------------
  101                               Duelist

  101                               IGL

  102                               Initiator
  -------------------------------------------------------------------

**PLAYER_GAME (PK: player_id + game_title)**

  -------------------------------------------------------------------
  **player_id (PK)**                **game_title (PK)**
  --------------------------------- ---------------------------------
  101                               Valorant

  101                               CS2

  102                               Valorant

  102                               League of Legends
  -------------------------------------------------------------------

Each binary relation now holds exactly one MVD. Both tables are in 4NF.

**4.7 Fifth Normal Form (5NF)**

**4.7.1 Identify Dependency**

A relation is in 5NF (Project-Join Normal Form, PJNF) if it is in 4NF
and every join dependency is implied by the candidate keys. A relation
violates 5NF if it can be decomposed into smaller projections that, when
joined, always reproduce the original without spurious tuples.

Consider the ternary relationship TEAM_TOURNAMENT_GAME --- capturing
which team plays which game in which tournament:

  --------------------------------------------------------------------
  **team_id**            **tourn_id**           **game_id**
  ---------------------- ---------------------- ----------------------
  1                      1                      1

  2                      1                      1

  1                      2                      2

  2                      2                      2
  --------------------------------------------------------------------

This table exhibits a cyclic join dependency: if decomposed into any two
binary projections (team-tournament, tournament-game, team-game),
joining them back generates spurious tuples not in the original. The
full ternary relation is required for lossless reconstruction.

**4.7.2 Apply Normalization to 5NF**

The ternary relationship is resolved losslessly through the existing
schema design. The MATCH table links tourn_id to each match, and
MATCH_TEAM links match_id to team_id. Together, these two tables capture
the ternary dependency without producing spurious joins:

  -------------------------------------------------------------------
  **Ternary            **Resolved By**  **Tables Used**
  Relationship**                        
  -------------------- ---------------- -----------------------------
  Team participates in Via match        TOURNAMENT → MATCH →
  Tournament           scheduling       MATCH_TEAM

  Team plays a Game    Via game in      MATCH_TEAM → MATCH →
                       tournament       TOURNAMENT → GAME

  Tournament features  Direct FK        TOURNAMENT.game_id →
  a Game                                GAME.game_id
  -------------------------------------------------------------------

All tables in the final Esports Management System schema satisfy 5NF.
Every join dependency is implied by candidate keys, no spurious tuples
arise from any lossless decomposition, and the design is free of all
redundancy anomalies.

**Summary: The Esports Management System schema fully satisfies 1NF,
2NF, 3NF, BCNF, 4NF, and 5NF, representing a complete, anomaly-free
normalized relational design.**

**CHAPTER 5**

**IMPLEMENTATION OF CONCURRENCY CONTROL AND RECOVERY MECHANISMS**

**5.1 Introduction to Transactions**

A transaction is a logical unit of work comprising one or more SQL
operations that must execute as a single atomic unit. All operations
either complete successfully and are committed, or fail entirely and are
rolled back --- leaving the database in a consistent state.

In the Esports Management System, transactions are critical when
registering players, recording match results, updating leaderboards, or
transferring players between teams --- operations that span multiple
tables and must succeed or fail as a unit.

**5.1.1 Properties of Transactions (ACID)**

  -----------------------------------------------------------------------
  **Property**   **Description**        **Esports System Example**
  -------------- ---------------------- ---------------------------------
  Atomicity      All operations in the  Either a full match result
                 transaction complete   (MATCH_TEAM scores +
                 fully, or none take    PLAYER_STATS) is written, or
                 effect.                nothing changes.

  Consistency    A transaction moves    After a player transfer,
                 the database from one  PLAYER.team_id must reference a
                 valid state to         valid TEAM.team_id.
                 another, preserving    
                 all integrity          
                 constraints.           

  Isolation      Concurrent             Two admins updating scores for
                 transactions execute   different matches simultaneously
                 independently as if    do not interfere with each other.
                 they were serial.      

  Durability     Once committed,        After COMMIT, a registered player
                 changes persist even   remains in PLAYER even if the
                 in the event of system server crashes immediately after.
                 failures.              
  -----------------------------------------------------------------------

**5.1.2 Transaction States**

  ------------------------------------------------------------------
  **State**          **Description**
  ------------------ -----------------------------------------------
  Active             Transaction is currently executing its
                     operations.

  Partially          Final operation has been executed; awaiting
  Committed          COMMIT confirmation.

  Committed          Transaction completed successfully; all changes
                     are permanent and visible.

  Failed             An error occurred; the transaction cannot
                     continue normally.

  Aborted            Transaction rolled back; database fully
                     restored to pre-transaction state.
  ------------------------------------------------------------------

**5.2 Transaction Control Language (TCL)**

TCL commands control the lifecycle of database transactions in MySQL.
The three primary commands are SAVEPOINT, COMMIT, and ROLLBACK.

**5.2.1 SAVEPOINT**

A SAVEPOINT marks an intermediate checkpoint within a transaction. A
partial rollback to a savepoint undoes all operations performed after
that point without affecting earlier operations. Data is not committed
at a savepoint.

> SAVEPOINT savepoint_name; \-- Mark an intermediate checkpoint
>
> ROLLBACK TO SAVEPOINT savepoint_name; \-- Undo changes after this
> point
>
> RELEASE SAVEPOINT savepoint_name; \-- Remove the savepoint marker

**5.2.2 COMMIT**

COMMIT permanently saves all changes made in the current transaction to
the database. Once committed, changes are durable and cannot be rolled
back. All row and table locks held by the transaction are released.

> START TRANSACTION;
>
> \-- \... SQL operations \...
>
> COMMIT; \-- Permanently persist all changes; release all locks

**5.2.3 ROLLBACK**

ROLLBACK undoes all changes since the start of the transaction (or since
a named savepoint). It restores the database to its previous consistent
state and releases all acquired locks.

> START TRANSACTION;
>
> \-- \... SQL operations \...
>
> ROLLBACK; \-- Undo all changes in this transaction
>
> \-- OR
>
> ROLLBACK TO SAVEPOINT sp_name; \-- Undo only changes after savepoint
> sp_name

**5.3 Transactions for the Esports Tournament Management System**

Five complete transactions are implemented below for the Esports
Management System, each demonstrating SAVEPOINT, COMMIT, and ROLLBACK to
ensure data integrity across related tables.

**Transaction 1: Register a New Player with Rollback on Duplicate
Entry**

This transaction safely inserts a new player and their initial match
statistics. A SAVEPOINT is placed after the player insertion so that if
the stats insert fails (e.g., duplicate key), only the stats insert is
rolled back while the player record is preserved.

> START TRANSACTION;
>
> SAVEPOINT before_player_insert;
>
> \-- Step 1: Insert new player
>
> INSERT INTO PLAYER (PLAYER_ID, GAMER_TAG, NAME, DOB, ROLE, PH_NO,
> TEAM_ID)
>
> VALUES (107, \'Zekken\', \'Zachary Patrone\', \'2004-03-15\',
> \'Duelist\', \'555-0107\', 1);
>
> SAVEPOINT after_player_insert;
>
> \-- Step 2: Insert initial player statistics for an existing match
>
> INSERT INTO PLAYER_STATS (STATS_ID, PLAYER_ID, MATCH_ID, KILLS,
> DEATHS, ASSISTS, DAMAGE)
>
> VALUES (5, 107, 1, 20, 8, 4, 3500);
>
> \-- Step 3: Verify insertion
>
> SELECT PLAYER_ID, GAMER_TAG, ROLE, TEAM_ID
>
> FROM PLAYER WHERE PLAYER_ID = 107;
>
> \-- Step 4: Commit all changes
>
> COMMIT;

**Output:**

  -------------------------------------------------------------------
  **PLAYER_ID**    **GAMER_TAG**    **ROLE**         **TEAM_ID**
  ---------------- ---------------- ---------------- ----------------
  107              Zekken           Duelist          1

  -------------------------------------------------------------------

*1 row inserted. Transaction committed successfully.*

**Transaction 2: Update Match Scores with Rollback on Invalid Player
Reference**

This transaction updates the scores for both teams in Match 1 and then
attempts to insert a stats record referencing a non-existent player
(PLAYER_ID = 999), which violates the foreign key constraint. The
invalid insert is rolled back to a savepoint while the score updates are
committed.

> START TRANSACTION;
>
> \-- Step 1: Update scores for both teams in Match 1
>
> UPDATE MATCH_TEAM SET SCORE = 13, WIN_FLAG = TRUE WHERE MATCH_TEAM_ID
> = 1;
>
> UPDATE MATCH_TEAM SET SCORE = 11, WIN_FLAG = FALSE WHERE MATCH_TEAM_ID
> = 2;
>
> SAVEPOINT after_score_update;
>
> \-- Step 2: Attempt to insert stats for a non-existent player (will
> fail FK constraint)
>
> INSERT INTO PLAYER_STATS (STATS_ID, PLAYER_ID, MATCH_ID, KILLS,
> DEATHS, ASSISTS, DAMAGE)
>
> VALUES (99, 999, 1, 10, 5, 3, 1500);
>
> \-- ERROR: Cannot add or update a child row: foreign key constraint
> fails
>
> \-- Step 3: Rollback only the invalid stats insert; preserve score
> updates
>
> ROLLBACK TO SAVEPOINT after_score_update;
>
> \-- Step 4: Commit the valid score updates
>
> COMMIT;
>
> \-- Verify
>
> SELECT MATCH_TEAM_ID, SCORE, WIN_FLAG FROM MATCH_TEAM WHERE MATCH_ID =
> 1;

**Output:**

  --------------------------------------------------------------------
  **MATCH_TEAM_ID**      **SCORE**              **WIN_FLAG**
  ---------------------- ---------------------- ----------------------
  1                      13                     1

  2                      11                     0
  --------------------------------------------------------------------

*Score updates committed. Invalid stats insert rolled back to
savepoint.*

**Transaction 3: Create a New Tournament and Schedule Its First Match**

This transaction creates a new tournament, schedules its first match,
and registers two participating teams. A SAVEPOINT after the tournament
insert ensures that if match or team registration fails, only those
steps are rolled back while the tournament remains.

> START TRANSACTION;
>
> \-- Step 1: Insert new tournament
>
> INSERT INTO TOURNAMENT (TOURN_ID, NAME, START_DATE, END_DATE,
> PRIZE_POOL, GAME_ID)
>
> VALUES (3, \'VALORANT Champions 2027\', \'2027-08-01\',
> \'2027-08-25\', 2500000.00, 1);
>
> SAVEPOINT after_tournament_insert;
>
> \-- Step 2: Schedule the first match
>
> INSERT INTO MATCH (MATCH_ID, MATCH_DATE, MATCH_TIME, ROUND_NAME,
> TOURN_ID)
>
> VALUES (3, \'2027-08-10\', \'10:00:00\', \'Group Stage\', 3);
>
> \-- Step 3: Register two teams for the match
>
> INSERT INTO MATCH_TEAM (MATCH_TEAM_ID, MATCH_ID, TEAM_ID, SCORE,
> SIDE_LABEL, WIN_FLAG)
>
> VALUES (5, 3, 1, 0, \'Attackers\', FALSE);
>
> INSERT INTO MATCH_TEAM (MATCH_TEAM_ID, MATCH_ID, TEAM_ID, SCORE,
> SIDE_LABEL, WIN_FLAG)
>
> VALUES (6, 3, 2, 0, \'Defenders\', FALSE);
>
> SAVEPOINT after_match_setup;
>
> \-- Step 4: Verify tournament + match + team registrations
>
> SELECT T.NAME, M.ROUND_NAME, MT.TEAM_ID
>
> FROM TOURNAMENT T
>
> JOIN MATCH M ON T.TOURN_ID = M.TOURN_ID
>
> JOIN MATCH_TEAM MT ON M.MATCH_ID = MT.MATCH_ID
>
> WHERE T.TOURN_ID = 3;
>
> COMMIT;

**Output:**

  -------------------------------------------------------------------
  **NAME**                  **ROUND_NAME**       **TEAM_ID**
  ------------------------- -------------------- --------------------
  VALORANT Champions 2027   Group Stage          1

  VALORANT Champions 2027   Group Stage          2
  -------------------------------------------------------------------

*2 rows in set. Tournament, match, and team registrations committed.*

**Transaction 4: Player Transfer Between Teams with Full Rollback**

This transaction demonstrates a complete rollback of a player transfer.
The player TenZ is updated to Fnatic (TEAM_ID = 2) but the transfer is
rejected and the full transaction is rolled back, restoring the original
team assignment.

> START TRANSACTION;
>
> SAVEPOINT before_transfer;
>
> \-- Step 1: Check current team
>
> SELECT PLAYER_ID, GAMER_TAG, TEAM_ID FROM PLAYER WHERE PLAYER_ID =
> 101;
>
> \-- TenZ is currently in TEAM_ID = 1 (Sentinels)
>
> \-- Step 2: Transfer TenZ to Fnatic (TEAM_ID = 2)
>
> UPDATE PLAYER SET TEAM_ID = 2 WHERE PLAYER_ID = 101;
>
> SAVEPOINT after_transfer;
>
> \-- Step 3: Verify updated state
>
> SELECT PLAYER_ID, GAMER_TAG, TEAM_ID FROM PLAYER WHERE PLAYER_ID =
> 101;
>
> \-- Shows TEAM_ID = 2 (Fnatic)
>
> \-- Step 4: Transfer rejected \-- roll back to original state
>
> ROLLBACK TO SAVEPOINT before_transfer;
>
> \-- Step 5: Confirm restoration
>
> SELECT PLAYER_ID, GAMER_TAG, TEAM_ID FROM PLAYER WHERE PLAYER_ID =
> 101;
>
> \-- Shows TEAM_ID = 1 (Sentinels) again
>
> ROLLBACK; \-- End transaction, no changes committed

**Output:**

  ----------------------------------------------------------------------------
  **Step**           **PLAYER_ID**   **GAMER_TAG**   **TEAM_ID**
  ------------------ --------------- --------------- -------------------------
  Before UPDATE      101             TenZ            1 (Sentinels)

  After UPDATE       101             TenZ            2 (Fnatic)

  After ROLLBACK     101             TenZ            1 (Sentinels)
  ----------------------------------------------------------------------------

*Transaction rolled back. Player TenZ remains with Sentinels (TEAM_ID =
1).*

**Transaction 5: End-of-Tournament Ranking Update with Savepoints**

This transaction records final rankings for both tournaments. A
SAVEPOINT after Tournament 1\'s rankings ensures that if Tournament 2\'s
insert fails, only Tournament 2 rankings are rolled back while
Tournament 1 rankings are preserved.

> START TRANSACTION;
>
> \-- Step 1: Insert final rankings for Tournament 1 (VCT Champions
> 2026)
>
> INSERT INTO TOURNAMENT_STATS (STATS_ID, TOURN_ID, TEAM_ID, RANK,
> POINTS)
>
> VALUES (1, 1, 1, 1, 100); \-- Sentinels: 1st place, 100 points
>
> INSERT INTO TOURNAMENT_STATS (STATS_ID, TOURN_ID, TEAM_ID, RANK,
> POINTS)
>
> VALUES (2, 1, 2, 2, 75); \-- Fnatic: 2nd place, 75 points
>
> SAVEPOINT after_tourn1_rankings;
>
> \-- Step 2: Insert final rankings for Tournament 2 (Worlds 2026)
>
> INSERT INTO TOURNAMENT_STATS (STATS_ID, TOURN_ID, TEAM_ID, RANK,
> POINTS)
>
> VALUES (3, 2, 2, 1, 100); \-- Fnatic: 1st place, 100 points
>
> INSERT INTO TOURNAMENT_STATS (STATS_ID, TOURN_ID, TEAM_ID, RANK,
> POINTS)
>
> VALUES (4, 2, 1, 2, 75); \-- Sentinels: 2nd place, 75 points
>
> \-- Step 3: Verify all rankings
>
> SELECT TS.TOURN_ID, T.NAME AS TEAM_NAME, TS.RANK, TS.POINTS
>
> FROM TOURNAMENT_STATS TS
>
> JOIN TEAM T ON TS.TEAM_ID = T.TEAM_ID
>
> ORDER BY TS.TOURN_ID, TS.RANK;
>
> COMMIT;

**Output:**

  -------------------------------------------------------------------
  **TOURN_ID**     **TEAM_NAME**    **RANK**         **POINTS**
  ---------------- ---------------- ---------------- ----------------
  1                Sentinels        1                100

  1                Fnatic           2                75

  2                Fnatic           1                100

  2                Sentinels        2                75
  -------------------------------------------------------------------

*4 rows in set. All tournament rankings committed successfully.*

**5.4 Concurrency Control**

Concurrency control ensures that multiple transactions executing
simultaneously do not interfere with each other, maintaining database
correctness, consistency, and isolation. MySQL\'s InnoDB engine
implements concurrency control primarily through locking and
Multi-Version Concurrency Control (MVCC).

**5.4.1 Concurrency Control Algorithms**

  ---------------------------------------------------------------------
  **Algorithm**    **Description**             **MySQL Implementation**
  ---------------- --------------------------- ------------------------
  Two-Phase        Transactions acquire all    InnoDB automatically
  Locking (2PL)    locks before releasing any. applies a strict 2PL
                   Growing phase: only acquire variant for all DML
                   locks. Shrinking phase:     operations on InnoDB
                   only release locks.         tables.
                   Guarantees serializability. 

  Timestamp        Transactions are assigned   MySQL uses MVCC with
  Ordering         timestamps; conflicts are   transaction IDs that
                   resolved by aborting the    function as logical
                   younger transaction.        timestamps for
                                               read-consistency
                                               snapshots.

  MVCC             Each transaction reads a    Default in InnoDB under
  (Multi-Version   consistent snapshot without REPEATABLE READ
  Concurrency      blocking writers. Readers   isolation. Each
  Control)         never block writers and     transaction sees the
                   vice versa.                 database as it was at
                                               transaction start.
  ---------------------------------------------------------------------

**5.4.2 Locking Commands**

**a. Row-Level Locking --- SELECT \... FOR UPDATE**

Acquires an exclusive lock on the selected rows, preventing other
sessions from modifying or locking them until the transaction commits or
rolls back.

> SELECT \* FROM MATCH_TEAM WHERE MATCH_ID = 1 FOR UPDATE;
>
> \-- Locks only rows for MATCH_ID = 1; other rows remain accessible to
> other sessions

**b. Table-Level Locking --- LOCK TABLE**

Locks an entire table according to the specified lock mode.

> LOCK TABLE MATCH_TEAM WRITE; \-- Exclusive lock; no other reads or
> writes allowed
>
> \-- \... perform operations \...
>
> UNLOCK TABLES; \-- Release all table-level locks

**Lock Modes**

  ------------------------------------------------------------------
  **Lock Mode**      **Description**
  ------------------ -----------------------------------------------
  ROW SHARE          Allows concurrent access; prevents other
                     sessions from exclusively locking the table.

  ROW EXCLUSIVE      Prevents other sessions from locking in share
                     mode. Default lock for INSERT, UPDATE, DELETE.

  SHARE              Allows queries but prevents INSERT, UPDATE, and
                     DELETE by other sessions.

  SHARE ROW          More restrictive than SHARE; prevents all
  EXCLUSIVE          share-mode locks and exclusive locks from other
                     sessions.

  EXCLUSIVE          Prevents all other access --- only the locking
                     session can read or write the table.
  ------------------------------------------------------------------

**c. COMMIT --- Release All Locks**

When a transaction commits, all locks it acquired are automatically
released, allowing other waiting transactions to proceed.

> START TRANSACTION;
>
> SELECT \* FROM PLAYER WHERE TEAM_ID = 1 FOR UPDATE; \-- Row lock
> acquired
>
> UPDATE PLAYER SET ROLE = \'IGL\' WHERE PLAYER_ID = 101;
>
> COMMIT; \-- Changes saved; all locks released

**d. ROLLBACK --- Undo Changes and Release Locks**

When a transaction rolls back, all changes are undone and all locks
acquired during the transaction are released immediately.

> START TRANSACTION;
>
> UPDATE MATCH_TEAM SET SCORE = 20 WHERE MATCH_TEAM_ID = 1; \-- Lock
> acquired
>
> ROLLBACK; \-- Change undone; lock released; other sessions unblocked

**5.4.3 Concurrency Control Example for the Esports System**

The following example demonstrates two concurrent sessions attempting to
update Match 1 scores simultaneously. Session 1 acquires a row-level
lock using SELECT \... FOR UPDATE, blocking Session 2 from modifying the
same row until Session 1 commits.

  ------------------------------------------------------------------------
  **Step**   **Session 1 (Match Admin 1)**  **Session 2 (Match Admin 2)**
  ---------- ------------------------------ ------------------------------
  1          START TRANSACTION;             START TRANSACTION;

  2          SELECT \* FROM MATCH_TEAM      UPDATE MATCH_TEAM SET SCORE =
             WHERE MATCH_ID = 1 FOR UPDATE; 20 WHERE MATCH_TEAM_ID = 1;
             \-- Row lock acquired for      \-- BLOCKED: waiting for
             MATCH_ID=1                     Session 1 to release lock

  3          UPDATE MATCH_TEAM SET SCORE =  \-- Still waiting\...
             13, WIN_FLAG = TRUE WHERE      
             MATCH_TEAM_ID = 1;             

  4          COMMIT; \-- Lock released      \-- Now unblocked, proceeds:
                                            Rows affected: 1 (SCORE = 20
                                            set) COMMIT;
  ------------------------------------------------------------------------

> \-- Session 1: Acquire row-level lock and update score
>
> START TRANSACTION;
>
> SELECT \* FROM MATCH_TEAM
>
> WHERE MATCH_ID = 1 FOR UPDATE;
>
> \-- Session 1 holds exclusive row lock on all rows with MATCH_ID = 1
>
> UPDATE MATCH_TEAM
>
> SET SCORE = 13, WIN_FLAG = TRUE
>
> WHERE MATCH_TEAM_ID = 1;
>
> \-- Session 2 (concurrent) attempts same row \-- BLOCKED until Session
> 1 commits
>
> \-- UPDATE MATCH_TEAM SET SCORE = 20 WHERE MATCH_TEAM_ID = 1;
>
> COMMIT; \-- Lock released; Session 2 can now proceed
>
> \-- Final state verification
>
> SELECT MATCH_TEAM_ID, TEAM_ID, SCORE, WIN_FLAG
>
> FROM MATCH_TEAM WHERE MATCH_ID = 1;

**Output:**

  ----------------------------------------------------------------------
  **MATCH_TEAM_ID**   **TEAM_ID**      **SCORE**        **WIN_FLAG**
  ------------------- ---------------- ---------------- ----------------
  1                   1                13               1

  2                   2                11               0
  ----------------------------------------------------------------------

*Session 1 committed first. Row-level locking prevented Session 2 from
overwriting the score during the transaction, preserving data integrity
through serialized access.*

**CHAPTER 6**

**FRONT-END AND BACK-END IMPLEMENTATION CODE**

**6.1 System Architecture**

The Esports Tournament Management System is built using a modern, decoupled architecture:
- **Front-end**: React.js with Vite, using Axios for API communication and CSS for styling.
- **Back-end**: FastAPI (Python) serving RESTful APIs.
- **Database**: MySQL, interfaced via SQLAlchemy ORM for object-relational mapping and database migrations.

**6.2 Back-end Implementation (FastAPI)**

The back-end manages the database interactions and exposes API endpoints for the front-end. Below is an excerpt from `main.py` demonstrating the API endpoints for tournament and match management.

```python
from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
import models, database
from database import engine, get_db

# Create database tables
models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="Esports Tournament Management System")

# Get all tournaments
@app.get("/tournaments/", response_model=List[dict])
def get_tournaments(db: Session = Depends(get_db)):
    tournaments = db.query(models.Tournament).all()
    return [
        {
            "tourn_id": t.tourn_id,
            "name": t.name,
            "start_date": t.start_date,
            "prize_pool": float(t.prize_pool),
            "game_title": t.game.title if t.game else "N/A"
        } for t in tournaments
    ]

# Schedule a new match
@app.post("/matches/")
def create_match(match: MatchCreate, db: Session = Depends(get_db)):
    db_match = models.Match(
        match_date=match.match_date,
        round_name=match.round_name,
        tourn_id=match.tourn_id
    )
    db.add(db_match)
    db.commit()
    db.refresh(db_match)
    
    for team_id in match.team_ids:
        mt = models.MatchTeam(match_id=db_match.match_id, team_id=team_id)
        db.add(mt)
    db.commit()
    return db_match
```

**6.3 Front-end Implementation (React)**

The front-end is designed as a single-page application (SPA) providing an interactive dashboard, tournament brackets, and match history. Below is the main `App.jsx` showing the state management and data fetching.

```javascript
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';

const API_BASE = 'http://127.0.0.1:8000';

const App = () => {
  const [view, setView] = useState('dashboard');
  const [tournaments, setTournaments] = useState([]);
  const [teams, setTeams] = useState([]);
  const [matches, setMatches] = useState([]);
  
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [tRes, tmRes, mRes] = await Promise.all([
        axios.get(`${API_BASE}/tournaments/`),
        axios.get(`${API_BASE}/teams/`),
        axios.get(`${API_BASE}/matches/`)
      ]);
      setTournaments(tRes.data);
      setTeams(tmRes.data);
      setMatches(mRes.data);
    } catch (err) {
      console.error("Error fetching data:", err);
    }
  };

  return (
    <div className="container app-layout">
      <Navbar view={view} setView={setView} />
      <main>
        {view === 'dashboard' && (
          <Dashboard tournaments={tournaments} teams={teams} />
        )}
      </main>
    </div>
  );
};

export default App;
```

**CHAPTER 7**

**RESULTS AND DISCUSSIONS**

**7.1 Results**

The Esports Tournament Management System has been successfully developed and tested. The database robustly handles the storage and retrieval of games, tournaments, teams, players, and matches.

- The structured entity-relationship model and relational schema accurately represent the real-world esports domain.
- The use of normalization up to the 5th Normal Form (5NF) has eliminated data redundancy and update anomalies.
- Transactional processing guarantees data consistency, preventing partial match updates or invalid player transfers using ACID properties and row-level locking.
- The interactive front-end provides an intuitive interface for tournament administrators to schedule matches, maintain player rosters, and finalize prize distributions efficiently.

**7.2 Discussions**

Building this system highlighted the importance of a well-designed database schema in managing complex interrelated data, such as tournament brackets and player performance statistics. The implementation of concurrency control is particularly vital in this context, as multiple administrators may update live match scores simultaneously. 

Future enhancements could include:
1. **Real-time Updates:** Integrating WebSockets to push live match score updates to users.
2. **Advanced Analytics:** Generating deeper insights into player and team performances using complex aggregations.
3. **Authentication:** Implementing role-based access control (RBAC) securely for Admin, Team Manager, and Player roles using JWT.

**7.3 Conclusion**

The project successfully achieved its objective of centralizing esports event management. The robust database foundation combined with a modern web interface solves the inefficiencies of manual tracking, providing a scalable platform ready for organizing competitive gaming events.
