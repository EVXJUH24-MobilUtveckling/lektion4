---
author: Lektion 4
date: MMMM dd, YYYY
paging: "%d / %d"
---

# Lektion 4

## Agenda

1. Frågor och repetition
2. Lagring i React Native och Expo
3. Gruppövning
4. Övning med handledning

---

# Fråga

Under förra lektionen demonstrerade du tabs och stacks i ett vad som såg ut att vara komplett React Native (ts/tsx) projekt. Men hur skapade du själva projektet så att du fick de korrekta mapparna (app, assets, components). Det jag har gjort hittills är blanka projekt med npx create-expo-app my-app --template blank-typescript, så hur skapade du ett mer komplett?

# Svar

När man använder default-mallen får man med alla filer:

```bash
npx create-expo-app@latest app
```

---

# Gruppövning: Filhanterare med Expo FileSystem

Bygg en filhanterare-app med React Native och Expo. Appen ska kunna skapa mappar och filer, navigera mellan mappar, samt visa och redigera textfiler.

## Lärandemål

- Använda Expo FileSystem för att skapa och hantera filer och mappar
- Läsa från och skriva till filer på enheten
- Strukturera hierarkisk data (mappträd)
- Bygga en navigerbar fil- och mappstruktur
- Hantera textfilsredigering i React Native


## Krav på appen

### Grundläggande funktionalitet (MVP)

Dessa funktioner måste finnas med:

1. **Visa mappar och filer**
   - Lista alla mappar och filer i den aktuella katalogen

2. **Skapa mappar**
   - Användaren ska kunna skapa nya mappar
   - Mappnamn ska vara unika inom samma katalog

3. **Navigera mellan mappar**
   - Klicka på en mapp för att öppna den

4. **Skapa textfiler**
   - Användaren ska kunna skapa nya .txt-filer
   - Filnamn ska vara unika inom samma katalog

5. **Visa textfiler**
   - Klicka på en textfil för att visa dess innehåll
   - Visa innehållet i en läsbar vy

6. **Redigera textfiler**
   - Kunna editera innehållet i en textfil
   - Spara ändringar tillbaka till filen

### Extrautmaningar

Om ni blir klara med MVP, välj bland dessa:

- **Radera filer och mappar** - Med bekräftelsedialog
- **Döp om filer och mappar** - Ändra namn på befintliga objekt
- **Sök** - Filtrera filer/mappar efter namn
- **Filinformation** - Visa storlek, datum skapat, etc.
- **Sortering** - Sortera efter namn, datum, storlek
- **Ikoner baserat på filtyp** - Olika ikoner för olika filtyper
- **Flytta filer** - Flytta filer mellan mappar


## Komponenter att tänka på

- **FileList** - Listar mappar och filer
- **FileItem** - En rad i listan (mapp eller fil)
- **FileViewer** - Visar innehållet i en fil
- **FileEditor** - Editerar en textfil
- **CreateModal** - Dialog för att skapa ny mapp/fil
- **Breadcrumbs (bonus)** - Visar aktuell sökväg

## Steg-för-steg

### Steg 1: Setup
- Installera nödvändiga paket
- Skapa grundläggande mappstruktur för komponenter

### Steg 2: Grundläggande lista
- Implementera FileList-komponenten
- Lista filer och mappar från root
- Visa visuell skillnad mellan mappar och filer

### Steg 3: Skapa mappar
- Lägg till knapp för att skapa ny mapp
- Modal/dialog för att ange mappnamn
- Skapa mappen med FileSystem
- Uppdatera listan

### Steg 4: Navigation
- Implementera klick på mapp för att öppna den
- Håll koll på currentPath
- bonus: Implementera "gå tillbaka"-funktion
- bonus: Visa aktuell path

### Steg 5: Skapa och visa filer
- Lägg till knapp för att skapa ny fil
- Skapa tom .txt-fil
- Implementera FileViewer
- Visa filinnehåll när man klickar på en fil

### Steg 6: Redigera filer
- Implementera FileEditor med TextInput
- Spara ändringar tillbaka till filen
- Toggle mellan visning och redigering

### Steg 7: Bugfixar och polish
- Testa alla funktioner
- Fixa buggar
- Förbättra UI/UX
- Lägg till laddningsindikatorer

## Frågor att diskutera

Diskutera dessa frågor i gruppen medan ni utvecklar:

1. **Felhantering:** Vad händer om användaren försöker skapa en fil som redan finns?
2. **Validering:** Vilka tecken ska vara tillåtna i fil- och mappnamn?
3. **Användarupplevelse:** Hur ger vi tydlig feedback när något skapas eller sparas?
4. **Performance:** Vad händer om det finns hundratals filer i en mapp?
5. **State-hantering:** Hur håller vi UI:et synkat med filsystemet?
6. **Async-hantering:** Hur hanterar vi att alla FileSystem-operationer är async?
