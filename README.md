# Kom igång med gruppuppgiften

Det här repot hjälper er att sätta upp gruppens repo för gruppuppgiften: tavla, Wiki, pull requests och pipeline, steg för steg. Vi går igenom det i föreläsningen om DevOps och CI/CD, och ni kan gå tillbaka hit när ni sätter upp ert eget repo vid projektstarten.

> **Det som krävs står i gruppuppgiften.** Det här är tips på hur ni kan göra, inte fler krav. Exemplen längre ner använder ett påhittat case, verktygsförrådet i en bostadsrättsförening, så att ni ser formen utan att få svaren på Hårresande AB.

**Repot är självt ett exempel.** Det innehåller en minimal app där man skriver in en medlems namn och ser det i en lista. Poängen är flödet runt appen, inte koden. Titta på [sidan på GitHub Pages](https://jouni-kantola.github.io/utvecklingsmetoder-gruppuppgift/), [tavlan](https://github.com/users/jouni-kantola/projects/1) och [Wikin](https://github.com/jouni-kantola/utvecklingsmetoder-gruppuppgift/wiki). [Issues](https://github.com/jouni-kantola/utvecklingsmetoder-gruppuppgift/issues?q=is%3Aissue) och [pull requests](https://github.com/jouni-kantola/utvecklingsmetoder-gruppuppgift/pulls?q=is%3Apr) visar flödet från story till merge.

## Innehåll

1. [Skapa repot](#1-skapa-repot)
2. [Tavlan i GitHub Projects](#2-tavlan-i-github-projects)
3. [Wikin](#3-wikin)
4. [Skydda main](#4-skydda-main)
5. [En pipeline med GitHub Actions](#5-en-pipeline-med-github-actions)
6. [Från story till merge](#6-från-story-till-merge)
7. [README i ert repo](#7-readme-i-ert-repo)
8. [Exempel](#8-exempel)
9. [Checklista](#9-checklista)
10. [Läs mer](#10-läs-mer)

## 1. Skapa repot

- En i gruppen skapar repot, **publikt** och med en README. Välj en `.gitignore` för det språk ni ska använda.
- Bjud in resten av gruppen som *collaborators* under *Settings → Collaborators*. Alla behöver kunna pusha, granska och redigera Wikin.
- Välj teknik som alla i gruppen redan kan. Tiden ska gå till metoden, inte till att lära sig ett nytt språk.

## 2. Tavlan i GitHub Projects

Skapa ett projekt under fliken *Projects*, koppla det till repot och gör det publikt under projektets *Settings*. Välj vyn *Board*.

**Kolumner.** Kolumnerna kommer från fältet *Status*. Döp om och lägg till så att de visar hur ert arbete faktiskt flödar, till exempel:

| Kolumn | Ett kort flyttas hit när |
|---|---|
| Backlog | storyn har ett värde och, för MVP:n, acceptance criteria |
| Redo | storyn är så liten att den kan bli klar på en dag |
| Pågår | någon har dragit den och börjat arbeta |
| Granskas | en pull request är öppen och pipelinen är grön |
| Klar | storyn uppfyller er Definition of Done |

**Kanban: WIP limits.** Sätt en gräns per kolumn med *Set column limit* i kolumnens meny, åtminstone på *Pågår*. GitHub varnar när gränsen passeras men stoppar inte, så det är gruppens regler för flödet som gör att gränsen hålls. Skriv reglerna i projektkortet.

**Scrum: sprintar.** Lägg till ett fält av typen *Iteration* med två iterationer, en per sprint, med avstämningen som gräns. Gör en vy som filtrerar på den pågående sprinten, så att sprintens backlog syns för sig. Ett exempel finns på [Exempeltavla Scrum](https://github.com/users/jouni-kantola/projects/4), där vyn *Sprint Backlog* visar den pågående sprinten.

**User stories som issues.** Varje story är ett issue som ligger på tavlan. Ordna *Backlog* efter värde genom att dra korten, så att det viktigaste ligger överst. Dela upp storyn i tasks som *sub-issues* eller som en checklista i issuet, och tilldela den som gör jobbet med *Assignees*.

**Uppdatera tavlan när något händer**, inte i efterhand. Tavlan ska visa hur arbetet går under hela projektet.

## 3. Wikin

- Slå på Wikin under *Settings → Features* om den inte redan är på.
- Kryssa i **Restrict editing to collaborators only** på samma ställe. Annars kan vem som helst på GitHub ändra i er dokumentation.
- Skapa de fem sidorna som gruppuppgiften kräver: **Behov**, **Projektkort**, **Risker**, **Uppföljning** och **Reflektion**. Vad varje sida ska innehålla står under *Dokumentation* i gruppuppgiften.
- Skriv direkt i webbläsaren. Wikin sparar vem som har ändrat vad, så alla bidrag syns.

## 4. Skydda main

Under *Settings → Branches* lägger ni till en regel för `main`:

- **Require a pull request before merging**, med minst ett godkännande (*Require approvals*). Då kommer allt in via pull requests och någon annan har granskat det.
- **Require status checks to pass**, och välj ert jobb från pipelinen (se nästa steg). Då går det inte att merga när pipelinen är röd.

Det är er Definition of Done i verktygsform: *mergad via pull request och pipelinen är grön* blir något GitHub kontrollerar åt er.

I ett repo med bara en medlem kan ägaren inte godkänna sin egen pull request. Ägaren är admin och kan merga ändå. I gruppens repo gäller regeln alla, eftersom någon annan i gruppen kan godkänna.

## 5. En pipeline med GitHub Actions

Ett flöde är en YAML-fil i `.github/workflows/`. Under fliken *Actions* föreslår GitHub färdiga flöden för det språk ni använder, så börja gärna där. Det här repots flöde, [`.github/workflows/ci.yml`](.github/workflows/ci.yml), passar ett Node-projekt:

```yaml
name: CI

on:
  pull_request:
  push:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v6
      - uses: actions/setup-node@v7
        with:
          node-version: 26
          cache: npm
      - run: npm ci
      - run: npm test
      - run: npm run build
```

- Flödet körs vid varje pull request och när något mergas till `main`.
- Jobbet heter `build`. Det är det namnet ni väljer i regeln för `main`.
- Börja enkelt: att projektet bygger räcker långt. Lägg till tester när ni har något att testa.
- Lägg in flödet tidigt, gärna som första pull request, så att resten av projektet byggs på en grön pipeline.

### GitHub Pages

Vill ni att Britt-Marie ska kunna klicka runt i systemet kan ni publicera det med GitHub Pages. Det krävs inte.

Det här repot gör det med [`.github/workflows/pages.yml`](.github/workflows/pages.yml). Varje gång något mergas till `main` bygger flödet appen och publicerar den, så sidan visar alltid det som finns på `main`. Det är Continuous Deployment i liten skala. Välj *GitHub Actions* som källa under *Settings → Pages*.

GitHub Pages visar bara statiska sidor: HTML, CSS och JavaScript. Sidan kan ändå vara interaktiv, eftersom JavaScript körs i webbläsaren. Listan med medlemmar i det här repot fungerar så, men den är tom igen när sidan laddas om. För att spara något behövs en server eller databas, och den behöver ett annat ställe.

## 6. Från story till merge

1. **Dra** den översta storyn från *Redo* till *Pågår*, och tilldela den.
2. **Skapa en gren** som döps efter issuet, till exempel `12-boka-verktyg`. Knappen *Create a branch* i issuet gör det åt er.
3. **Committa** ofta, med meddelanden som säger vad ändringen gör.
4. **Öppna en pull request** och skriv `Closes #12` i beskrivningen. Då stängs issuet automatiskt när pull requesten mergas.
5. **Granska:** någon som inte skrev koden läser ändringen och kontrollerar storyns acceptance criteria. Godkänn med *Approve*, eller be om ändringar med en kommentar.
6. **Merga** när pull requesten är godkänd och pipelinen är grön, och flytta kortet till *Klar*.

Två exempel på en check som är röd tills ändringen fungerar:

- I [pull request #19](https://github.com/jouni-kantola/utvecklingsmetoder-gruppuppgift/pull/19) kom testerna först. Pipelinen var röd och stoppade mergen tills formuläret och listan fanns.
- I [pull request #16](https://github.com/jouni-kantola/utvecklingsmetoder-gruppuppgift/pull/16) var pipelinen röd en gång till, fast koden såg rätt ut: testerna städade inte efter sig. Pipelinen hittade ett fel som ingen hade sett.

Håll pull requests **små**. Hellre två som blir klara i dag än en stor som blir klar på fredag och är svår att granska.

**Mobbprogrammering.** Den som gör committen lägger till de andra i mobben som medförfattare, så att alla syns i historiken. Raderna ska stå sist i meddelandet, efter en tom rad:

```
Lägg till bokning av verktyg

Co-authored-by: Förnamn Efternamn <namn@example.com>
Co-authored-by: Förnamn Efternamn <namn@example.com>
```

Använd e-postadressen som är kopplad till personens GitHub-konto, annars kopplas bidraget inte till kontot.

## 7. README i ert repo

README:n är ingången till ert projekt. Dokumentationen står i Wikin, så README:n kan vara kort. Ett förslag att utgå från:

````markdown
# <Projektets namn>

Ett bokningssystem åt Hårresande AB. <En mening om vad systemet gör för salongen.>

## Länkar

- Tavla: <länk till GitHub Projects>
- Dokumentation: <länk till Wikin>
- Pipeline: <länk till Actions>

## Metod

Vi arbetar med <Scrum/Kanban>. Motiveringen och <sprintmålen/reglerna för flödet> står i projektkortet i Wikin.

## Definition of Done

- mergad via pull request
- pipelinen är grön
- acceptance criteria är uppfyllda
- <det ni lägger till själva>

## Kom igång

<Hur man hämtar repot, installerar och startar systemet på sin egen dator.>

## Teamet

| Namn | Roll i projektet |
|---|---|
| | |
````

## 8. Exempel

Exemplen kommer från ett påhittat projekt: ett bokningssystem för verktygsförrådet i en bostadsrättsförening, där Gunnel i styrelsen har nyckeln och en anteckningsbok. De visar vilken nivå som räcker, inte vad ni ska skriva.

### En user story som issue

> **Boka ett verktyg för en viss dag**
>
> Som medlem vill jag boka ett verktyg för en viss dag så att jag vet att det är ledigt när jag behöver det.
>
> **Acceptance criteria**
> - [ ] Jag kan välja ett verktyg och en dag och spara bokningen med mitt namn och lägenhetsnummer.
> - [ ] Ett verktyg som redan är bokat den dagen går inte att välja.
> - [ ] Efter bokningen ser jag den i listan *Mina bokningar*.
>
> **Tasks**
> - [ ] formulär för verktyg och dag
> - [ ] kontroll av att verktyget är ledigt
> - [ ] listan *Mina bokningar*

Varje acceptance criterion går att svara ja eller nej på. "Bokningen ska vara enkel" går inte att kontrollera, så den formuleringen hör hemma bland behoven.

### Uppdelning efter funktion

Området *bokningar* var för stort för en story, så det delades så att varje del ger medlemmen något att använda:

1. se vilka dagar ett verktyg är ledigt
2. boka ett verktyg för en dag
3. avboka en bokning
4. boka flera dagar i rad.

En uppdelning efter teknik ("bygg databasen", "bygg formuläret") ger delar som ingen användare har nytta av förrän alla är klara.

### Prioritering

> Gunnels största problem är att ingen vet vem som har vad. Att se verktygen och boka dem kommer först, eftersom det annars inte finns några bokningar att visa. Sedan kommer att se vem som har ett verktyg just nu, som löser problemet. Påminnelser om återlämning får vänta: de är bra, men gör ingen nytta förrän bokningarna finns i systemet.

### Ett antagande

> Gunnel säger inget om hur länge man får låna. Vi antar att en bokning gäller en hel dag. Det frågar vi henne om när hon ser första versionen.

### Metodval

> **Kanban**, eftersom Gunnel vill kunna flytta upp något i backloggen när som helst och vi vill ta in det direkt, utan att vänta på en sprintgräns, och eftersom vi mobbprogrammerar och ändå arbetar med en story i taget. Kostnaden är att vi inte har sprintmål och fasta möten som håller ihop arbetet, så vi bestämmer tider för att ordna om backloggen och för retron.

Scrum hade varit lika rimligt att motivera: sprintmålet ger gruppen en gemensam riktning, och de fasta mötena gör att review och retro blir av. Kostnaden där är att en ändring mitt i en sprint oftast får vänta till nästa sprint planning. Motivera ert val utifrån ert projekts förutsättningar.

### En risk

| Risk | Sannolikhet | Påverkan | Förebyggande åtgärd | Uppföljning |
|---|---|---|---|---|
| Bokningsstoryn blir för stor och blir inte klar före avstämningen | Hög | Hög: utan bokningar finns inget att visa | Dela upp den i fyra stories och ta den minsta först | Vid avstämningen: två av fyra klara, sannolikheten sänkt till medel |

### Ett beslut i uppföljningen

> **Vi sänkte WIP limit i *Granskas* från 3 till 2.** Vid avstämningen låg tre pull requests och väntade på granskning medan vi började på nya stories. Nu granskar vi innan vi drar en ny story.

### En förbättring från retron

> **Varje pull request granskas samma dag som den öppnas.** Den som håller i flödet tittar på *Granskas* innan vi går hem. Vid nästa retro räknar vi hur många pull requests som fick vänta över natten.

En förbättring är ett beteende som går att följa upp. "Kommunicera bättre" går inte att följa upp.

## 9. Checklista

En snabb kontroll mot det som krävs i gruppuppgiften:

- [ ] repot är publikt och alla i gruppen är collaborators
- [ ] tavla i GitHub Projects med user stories som issues, ordnade efter värde, uppdelade i tasks och tilldelade
- [ ] backloggen täcker alla områden i caset, även det som får vänta
- [ ] MVP-storyna har acceptance criteria som går att kontrollera
- [ ] metoden syns: WIP limits och regler för flödet (Kanban), eller ett sprintmål per sprint och review och retro i båda sprintarna (Scrum)
- [ ] tavlan har uppdaterats under hela projektet, inte bara i slutet
- [ ] ett GitHub Actions-flöde som körs vid varje pull request
- [ ] MVP-stories som är klara enligt er Definition of Done och mergade via pull requests
- [ ] bidrag från alla i historiken: som författare, medförfattare i mobben eller granskare
- [ ] fem sidor i Wikin: Behov, Projektkort, Risker, Uppföljning och Reflektion
- [ ] bara gruppens medlemmar får redigera Wikin
- [ ] alla i gruppen är beredda att delta i slutdemon och svara på frågor

> **Glöm inte:** varje student länkar gruppens repo i lärplattformen före deadline. Ett repo som inte är länkat i tid kan inte betygsättas.

## 10. Läs mer

GitHubs egen dokumentation, på engelska:

- [Skapa ett repo](https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-new-repository) och [bjuda in collaborators](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/repository-access-and-collaboration/inviting-collaborators-to-a-personal-repository)
- [Kom igång med Projects](https://docs.github.com/en/issues/planning-and-tracking-with-projects/learning-about-projects/quickstart-for-projects), [kolumner och column limits](https://docs.github.com/en/issues/planning-and-tracking-with-projects/customizing-views-in-your-project/customizing-the-board-layout) och [iterationer för sprintar](https://docs.github.com/en/issues/planning-and-tracking-with-projects/understanding-fields/about-iteration-fields)
- [Sub-issues](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/adding-sub-issues)
- [Om Wikin](https://docs.github.com/en/communities/documenting-your-project-with-wikis/about-wikis) och [vem som får redigera den](https://docs.github.com/en/communities/documenting-your-project-with-wikis/changing-access-permissions-for-wikis)
- [Regler för main (branch protection)](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/managing-a-branch-protection-rule)
- [Kom igång med GitHub Actions](https://docs.github.com/en/actions/get-started/quickstart)
- [Koppla en pull request till ett issue](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/linking-a-pull-request-to-an-issue) och [granska pull requests](https://docs.github.com/en/pull-requests/reference/pull-request-reviews)
- [Commits med flera författare](https://docs.github.com/en/pull-requests/how-tos/commit-changes/creating-a-commit-with-multiple-authors)
- [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site) och [att publicera med ett eget flöde](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
