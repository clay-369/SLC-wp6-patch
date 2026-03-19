# BestOnline

## Werkplaats 6

Dit is een project gemaakt door BestOnline. Het doel van dit project is om de schaamte die consumenten van voedselbanken te verbreken. Deze schaamte is een probleem omdat de consumenten hun voedsel niet kunnen bestellen. We willen deze problemen oplossen door een systeem te maken dat de consumenten hun voedsel kunnen bestellen.

Mocht de voedselbank niet de mogelijkheid hebben om de consument hun voedsel te bezorgen, dan kan de voedselbank ook laten weten wanneer een pakket prive opgehaald kan worden. Op deze manier hoeven consumenten zich niet te schamen bij het ophalen van de pakketten. De angst om gezien te worden door bekende wordt hierdoor verminderd.

## Wie zijn wij?

Wij zijn een groep studenten die erg geïnteresseerd zijn in software development. We zijn jong en streven naar een betere wereld. Er zijn veel dingen die we zouden willen doen om problemen in de wereld op te kunnen lossen. We zijn goed in het bouwen van software en wij denken door middel van deze vaardigheid veranderingen te kunnen maken op de problemen in de wereld. We zouden graag een stuk software willen maken voor een van deze problemen.

# Project starten

Dit is een [Expo](https://expo.dev) gemaakt met [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Ga van start

1. Open het terminal en voer het volgende commando uit om het project te draaien:

   ```bash
   docker compose up
   ```

In de output vind je opties om de app te openen in een

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

Je kan starten met het ontwikkelen door bestanden in de **app** directory te bewerken. Dit project gebruikt [file-based routing](https://docs.expo.dev/router/introduction).

## Api documentatie / Api tests

Voor developers is er een api documentatie beschikbaar. De api documentatie is beschikbaar via de swagger ui. Deze is te vinden op http://localhost:8000/docs. Door middel van deze UI kunnen de API functies worden getests.

## SOLID principles

De SOLID principes zijn een set principes die gebruikt worden om de code te verbeteren.

### Single Responsibility Principle

Dit principe stelt dat een klasse slechts één verantwoordelijkheid mag hebben. Bovendien mag er slechts één reden zijn voor verandering.

### Open-Closed Principle

Klassen moeten openstaan ​​voor uitbreiding, maar gesloten zijn voor wijziging. Op die manier voorkomen we dat we bestaande code aanpassen en mogelijk nieuwe bugs veroorzaken in een verder goed functionerende applicatie.

### Liskov Substitution Principle

Het principe van Liskov Substitution is dat een klasse alleen de interface van een klasse moet bevatten. Het is niet toegestaan om extra functies in een klasse te hebben.

### Interface Segregation Principle

Grotere interfaces moeten worden opgesplitst in kleinere. Op die manier kunnen we ervoor zorgen dat implementerende klassen zich alleen hoeven bezig te houden met de methoden die voor hen relevant zijn.

### Dependency Inversion Principle

Het principe van afhankelijkheidsinversie verwijst naar het ontkoppelen van softwaremodules. Op deze manier zijn modules op hoog niveau niet langer afhankelijk van modules op laag niveau, maar zijn beide afhankelijk van abstracties.

## ERD

![ERD](/react_native_app/images/ERD_werkplaats_6.jpg)

## Klasse diagram

![Klasse diagram](/react_native_app/images/Klass%20diagram.drawio.png)

## Bronnen

- [Expo documentation](https://docs.expo.dev/): Leer de basisbeginselen of ga dieper in op geavanceerde onderwerpen met onze [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Volg een stapsgewijze zelfstudie waarin u een project maakt dat op Android, iOS en het web werkt.
- https://stackoverflow.com/questions/49689174/yarn-how-to-upgrade-yarn-version-using-terminal
- https://stackoverflow.com/questions/6024671/how-do-i-update-homebrew
- https://github.com/Rac-Software-Development/wp4-2025-react-1d1-racademy
- https://docs.expo.dev/versions/latest/sdk/picker/
- https://reactnative.dev/docs/usewindowdimensions
- https://docs.swmansion.com/react-native-reanimated/examples/accordion/
- https://docs.swmansion.com/react-native-reanimated/docs/fundamentals/getting-started/
- https://reactnative.dev/docs/text
- https://www.youtube.com/watch?v=uiykbDx1yGw
- https://reactnative.dev/docs/scrollview
- https://www.geeksforgeeks.org/python/fastapi-sqlite-databases/
- https://docs.sqlalchemy.org/en/20/orm/quickstart.html
- https://fastapi.tiangolo.com/tutorial/body/
- https://fastapi.tiangolo.com/tutorial/response-model/#response-model-parameter
- https://docs.sqlalchemy.org/en/20/orm/session_basics.html
- https://docs.pydantic.dev/1.10/usage/models/
- https://stackoverflow.com/questions/75211183/what-does-pydantic-orm-mode-exactly-do
- https://uvicorn.dev/
- https://www.w3schools.com/python/ref_dictionary_update.asp
- https://fastapi.tiangolo.com/tutorial/body-updates/#using-pydantics-exclude-unset-parameter
- https://www.w3schools.com/python/ref_func_setattr.asp
- https://fastapi.tiangolo.com/tutorial/static-files/#what-is-mounting
- https://www.youtube.com/watch?v=noTBY5_Po80
- https://fastapi.tiangolo.com/tutorial/request-forms/#import-form
- https://www.youtube.com/watch?v=Bt3QFnZT92A
- https://reactnative.dev/docs/next/refreshcontrol
- https://reactnavigation.org/docs/use-focus-effect/
- https://stackoverflow.com/questions/71916122/usefocuseffect-runs-every-time-usestate-updates
- https://dev.to/vaishnavi_nagendra/a-beginners-take-on-useeffect-vs-usefocuseffect-and-why-usecallback-matters-21nm
- https://medium.com/dev-stream/optimizing-screen-behavior-with-usefocuseffect-in-react-native-00e25ad6c4d9
- https://www.baeldung.com/solid-principles
