# Сакартвело

[English](README.md) · Русский

[![Рисунок в духе цветной литографии. Под снежной вершиной Казбека видны парусник у черноморского берега, сванские башни, Тбилиси, виноградник и пастух с отарой.](cover.ru.jpg)](https://3c1e02w9a2q2.github.io/sakartvelo/ru/)

Сакартвело — так называют Грузию сами грузины. Сайт показывает страну в картах, чертежах и историях с источниками, на русском и английском.

Автор: [ზურაბ ჩაჩუა (Zurab Chachua)](https://github.com/3c1e02w9a2q2)

**[Открыть сайт](https://3c1e02w9a2q2.github.io/sakartvelo/ru/)**

У каждой из шести тем две страницы. На интерактивной вы выбираете период, место и слой, а страница перестраивается. Книга состоит из коротких глав, которые читают подряд, и через неё проходит один вопрос.

| Тема | Интерактивная страница | Книга | Её вопрос |
| --- | --- | --- | --- |
| История | [Сакартвело во времени](https://3c1e02w9a2q2.github.io/sakartvelo/ru/through-time.html) | [Золотое руно и бегемот](https://3c1e02w9a2q2.github.io/sakartvelo/ru/golden-fleece.html) | Что вернулось? |
| Архитектура | [Камень и план](https://3c1e02w9a2q2.github.io/sakartvelo/ru/stone-and-plan.html) | [Как это стоит](https://3c1e02w9a2q2.github.io/sakartvelo/ru/how-it-stands.html) | На чём это держится? |
| Искусство | [Голос и буква](https://3c1e02w9a2q2.github.io/sakartvelo/ru/voice-and-letter.html) | [Кожа и плёнка](https://3c1e02w9a2q2.github.io/sakartvelo/ru/skin-and-film.html) | Кто это сберёг? |
| Кухня и вино | [Лоза и стол](https://3c1e02w9a2q2.github.io/sakartvelo/ru/vine-and-table.html) | [Скатерть и рог](https://3c1e02w9a2q2.github.io/sakartvelo/ru/cloth-and-horn.html) | Кто это придумал? |
| Природа | [Ледник и полынь](https://3c1e02w9a2q2.github.io/sakartvelo/ru/glacier-and-wormwood.html) | [Ёлка и леопард](https://3c1e02w9a2q2.github.io/sakartvelo/ru/fir-and-leopard.html) | Кто здесь дома? |
| Тбилиси | [Тбилиси: как рос город](https://3c1e02w9a2q2.github.io/sakartvelo/ru/tbilisi.html) | [Баня и балкон](https://3c1e02w9a2q2.github.io/sakartvelo/ru/bath-and-balcony.html) | Как здесь уживаются такие разные люди? |

## Источники и сомнения

- В книгах источники стоят под сюжетами, на интерактивных страницах в карточках.
- Предания и спорные факты помечены там, где встречаются. Если источники расходятся в дате или числе, об этом сказано на месте.
- Очертания на картах настоящие. Под планом здания сказано, с какого обмера или чертежа он снят. Если мы их не нашли, подпись предупреждает, что показан только тип постройки.

О картах и спорных территориях подробнее сказано в [конце обложки](https://3c1e02w9a2q2.github.io/sakartvelo/ru/#sources).

## Что в репозитории

Готовый сайт, ровно такой, какой опубликован. Каждая страница лежит в одном файле HTML вместе с текстом, рисунками, стилями и скриптами.

| Где | Что |
| --- | --- |
| корень | страницы на английском |
| [`ru/`](../ru) | те же страницы на русском |
| [`assets/`](../assets) | поиск и React |

Сайт работает и без сервера: скачайте репозиторий и откройте `ru/index.html`. Из сети приходят только шрифты. На страницах нет ни cookie, ни счётчиков.

## Нашли ошибку?

[Напишите нам](https://github.com/3c1e02w9a2q2/sakartvelo/issues/new) по-русски или по-английски. Назовите страницу и сюжет, а если есть источник, приложите его.

## Чьими данными мы пользуемся

- Реки, контуры крепостей и карта Тбилиси: © [участники OpenStreetMap](https://www.openstreetmap.org/copyright), ODbL.
- Области и берег: [Natural Earth](https://www.naturalearthdata.com/), общественное достояние.
- Высоты: SRTM, из открытого набора [Terrain Tiles](https://registry.opendata.aws/terrain-tiles/).
- Ноты и время песнопения в «Голосе и букве»: Rosenzweig, Scherbaum, Shugliashvili, Arifi-Müller, Müller, [Erkomaishvili Dataset](https://zenodo.org/records/6900514), 2020, CC BY-NC 4.0.
- [React](https://react.dev/) 18.3.1: [лицензия MIT](../assets/react-license.txt).
