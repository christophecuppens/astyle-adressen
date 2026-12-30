# Astyle adressen

De adressen-app staat nu op: https://christophecuppens.github.io/astyle-uren/adres/

Deze site (https://christophecuppens.github.io/astyle-adressen/) stuurt door naar de nieuwe plek.
De app zelf staat in de map `adres/` van de repo `christophecuppens/astyle-uren`.

## Bestanden

- `site/index.html`: stuurt door naar de nieuwe app en schrijft oude service workers uit.
- `site/sw.js`: ruimt de oude opslag op en stopt.
- `.github/workflows/pages.yml`: zet `site/` online, met de pictogrammen en het manifest uit `adres/`.
