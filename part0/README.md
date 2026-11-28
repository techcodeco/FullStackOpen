
# Full Stack Open – Part 0

University of Helsinki – Full Stack Web Development

## 0.4 – New Note Diagram

```mermaid
sequenceDiagram
    participant browser
    participant server

    Note over browser: User writes a note and clicks Save

    browser->>server: POST /new_note (form data)
    activate server
    Note right of server: Add note to notes array
    server-->>browser: HTTP 302 Redirect (Location: /notes)
    deactivate server

    browser->>server: GET /notes
    activate server
    server-->>browser: HTML document
    deactivate server

    browser->>server: GET /main.css
    server-->>browser: CSS file

    browser->>server: GET /main.js
    server-->>browser: JavaScript file

    browser->>server: GET /data.json
    activate server
    server-->>browser: JSON data containing notes
    deactivate server

    Note over browser: JavaScript renders notes using DOM
```

## 0.5 – Single Page App Diagram

```mermaid
sequenceDiagram
    participant browser
    participant server

    browser->>server: GET /spa
    activate server
    server-->>browser: HTML document
    deactivate server

    browser->>server: GET /main.css
    server-->>browser: CSS file

    browser->>server: GET /spa.js
    server-->>browser: JavaScript file

    Note over browser: Browser executes spa.js

    browser->>server: GET /data.json
    activate server
    server-->>browser: JSON data containing notes
    deactivate server

    Note over browser: JavaScript creates DOM elements
    Note over browser: Notes are displayed without page reload
```

## 0.6 – New Note in Single Page App

```mermaid
sequenceDiagram
    participant browser
    participant server

    Note over browser: User writes a note and clicks Save

    browser->>browser: Submit event handler executes
    browser->>browser: e.preventDefault()
    browser->>browser: Create note object
    browser->>browser: Add note to local array
    browser->>browser: Clear input field
    browser->>browser: redrawNotes()

    browser->>server: POST /new_note_spa
    Note right of browser: Content-Type: application/json
    Note right of browser: Send JSON note data

    activate server
    Note right of server: Process new note
    server-->>browser: HTTP 201 Created
    deactivate server

    Note over browser: No redirect or page reload
```
