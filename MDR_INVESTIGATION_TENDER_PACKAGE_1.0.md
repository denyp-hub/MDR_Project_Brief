# MDR Investigation Tender & Source Package 1.0
## Standardized provider brief, tender comparison and controlled handover

**Parent module:** MDR Site Investigations Intelligence 1.0  
**Principle:** one verified project dataset; discipline-specific request packages; no repeated manual re-entry.

## 1. Package types
MDR creates separate but linked request packages for:
- Vermessung — boundary/topographic survey and existing-asset survey.
- Baugrunduntersuchung / Baugrundgutachten — geotechnical investigation and report.
- Hydrologie — groundwater, runoff, infiltration and discharge assessment.
- Umwelt / Altlasten — environmental screening and detailed assessment where required.
- Leitungsauskunft / Leitungserkundung — utility records and on-site detection.
A combined package may be prepared only where scopes, competencies, deliverables and responsibilities remain explicit.

## 2. Standard package structure
Each provider receives a generated brief containing:
1. Cover: project ID, site ID, package ID, discipline, issue date, revision and contact role.
2. Project context: project type, intended use, approximate scale/massing only where available, project stage and intended decisions supported by the investigation.
3. Site identity: country, region, municipality, address, parcel identifiers and map reference. Clearly mark unverified identifiers.
4. Site base: available cadastral extracts, existing plans, topographic data, photographs, prior reports and utility records, each with source/date/status.
5. Purpose and decisions: what the investigation must inform (site levels, access, foundation design, excavation, drainage, environmental handling, utility coordination).
6. Scope: required topics and requested services; distinguish mandatory client requirements from questions for the provider's proposed methodology.
7. Deliverables: signed report/plan, raw and processed data where agreed, coordinate/height references, file formats, accuracy/limitations, logs, test results and recommendations appropriate to the discipline.
8. Site access: known access constraints, contact arrangements, working-hour constraints and known hazards. Do not invent access permissions.
9. Provider response: proposed methodology, locations/depths or sampling plan where relevant, assumptions, exclusions, qualifications, programme, price breakdown, validity and additional options.
10. Acceptance checklist: completeness, source references, formats, limitations, professional review and outstanding questions.

## 3. Source and privacy controls
- Include only information necessary for the requested professional service.
- Do not disclose household member names, personal hobbies, private contact details or unrelated client-profile answers to survey/geotechnical providers.
- Use project/site IDs and a designated professional contact wherever possible.
- Exact address, parcel identifiers, site photos and access details are included only when necessary for the commissioned scope and authorized for disclosure.
- Each attachment has a source, date, revision, verification state and permission/disclosure status.
- Never silently upgrade indicative maps, client sketches or archive utility plans into verified survey data.
- Keep an immutable record of what was issued, to whom, when, under which revision and what was later superseded.

## 4. Request workflow
Draft → completeness check → architect/client review → authorized issue → provider clarification → offer received → comparison → selection/approval → commissioned → fieldwork → deliverables received → technical review → accepted / additional work required.
MDR may prepare and compare; it must not autonomously appoint a provider, accept contractual terms, grant site access or certify professional competence.

## 5. Comparable offer matrix
Compare each offer by:
- Scope coverage against requested items.
- Proposed methods, investigation locations and extent.
- Deliverables, file formats, coordinate/height references and stated precision.
- Applicable professional qualifications, insurance and responsible signatory (where relevant).
- Programme, site visit and report turnaround.
- Price breakdown, taxes, optional services and exclusions.
- Assumptions, limitations, dependencies and additional-work rates.
- Data ownership, reuse and delivery of raw data.
Do not rank by price alone. Missing information is shown as “not stated”; it is never assumed included.

## 6. Discipline-specific checks
### Vermessung
Boundary/legal scope explicitly stated; coordinate reference system, vertical datum, survey control, feature coverage, scale/accuracy and CAD/GIS/point-cloud deliverables clarified by provider.

### Baugrund
Provider proposes investigation programme and justifies locations/depths/methods. Report must identify methods, logs, groundwater observations, tests, interpretation, design recommendations, limitations and need for further work. MDR does not prescribe universal borehole counts/depths or geotechnical parameters.

### Hydrologie
Separate observed groundwater from seasonal interpretation; state monitoring duration, rainfall/flood data sources, infiltration tests and discharge-permission dependencies.

### Umwelt / Altlasten
Distinguish desk-based screening from intrusive sampling and laboratory assessment; define sampling, chain of custody, waste/soil classification and regulatory coordination as applicable.

### Leitungen
Separate record requests from physical detection/verification; identify operator records, confidence, depth/level, marking method and limitations. Absence of records is not proof of absence.

## 7. Outputs
- Human-readable PDF/DOCX request brief per discipline.
- Machine-readable JSON package conforming to `mdr-site-investigations-1.0.schema.json`.
- Attachment register and issue manifest.
- Offer-comparison matrix.
- Receipt/review checklist and unresolved-items report.
The PDF/DOCX is a presentation of the canonical package, not a second source of truth. Any edits must be reconciled into the canonical record with revision history.

## 8. Release gates
A package cannot be marked `ready_for_issue` unless purpose, scope, deliverables, site-information status, technical-basis status, provider questions and exclusions have been reviewed. Any unresolved critical field is surfaced. “Ready” means ready for authorized human issue, not legally approved or technically certified.


## 9. Клиентский сценарий — понятное объяснение изысканий

Изыскания должны быть понятны не только специалистам и подрядчикам, но и заказчику. Клиентский интерфейс не показывает длинный инженерный перечень по умолчанию. Он объясняет простым языком:
- **Зачем это нужно:** что именно необходимо узнать об участке до принятия проектных решений.
- **Что проверяем:** границы и рельеф; грунт и воду; экологические ограничения; существующие подземные сети.
- **Что уже известно:** данные из документов и карт с указанием источника и степени достоверности.
- **Чего пока не знаем:** недостающие сведения, которые нельзя подменять предположениями.
- **Что рекомендуем заказать:** конкретные исследования, почему они нужны и какие проектные решения от них зависят.
- **Что получит заказчик:** понятный результат каждого исследования и объяснение, как он повлияет на проект.
- **Сколько это может занять и стоить:** только на основании полученных предложений; неизвестные сроки и цены показываются как неизвестные, а не как обещания.

### 9.1. Два уровня представления
**Клиентский уровень:** короткие объяснения, наглядная схема участка, статусы, ожидаемые результаты, ориентиры по срокам/стоимости при наличии подтверждённых предложений и понятные решения, которые требуются от заказчика.

**Профессиональный уровень:** методы, нормативные основания, техническое задание, исходные файлы, координатные системы, точность, ограничения, отчёты, замечания и экспертная проверка.

Оба уровня используют один канонический набор данных. Не создавать параллельные версии и не терять техническую информацию при упрощении отображения.

### 9.2. Понятные статусы
Показывать этапы: «Нужно уточнить» → «Готовим задание» → «Запрашиваем предложения» → «Выбираем исполнителя» → «Исследования проводятся» → «Получили результаты» → «Специалист проверяет» → «Можно использовать в проектировании».
Статусы не должны означать профессиональное одобрение, если оно ещё не получено.

### 9.3. Связь с решениями
Для каждого исследования объяснять на примерах, что оно помогает определить:
- Геодезия — точное положение и высоты дома, въезд, рельеф и посадку на участок.
- Геология — обоснованный выбор основания и проектирование фундамента.
- Гидрология — защиту подземных частей и решение отвода воды.
- Экология — ограничения на земляные работы и обращение с грунтом.
- Коммуникации — безопасное размещение здания и подключение к сетям.

### 9.4. Принцип доверия
Не пугать заказчика и не навязывать исследования без объяснения. Разделять обязательные по конкретной задаче проверки, рекомендуемые исследования и дополнительные проверки по выявленному риску. Причина каждой рекомендации должна быть видна. Окончательный состав подтверждается ответственным архитектором и профильными специалистами с учётом местных требований.
