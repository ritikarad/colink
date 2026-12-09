---
description: "Query the architectural ontology graph — natural language or raw Cypher."
---

# WayPoint: Model Query Action

**Project**: colink

## Usage

Natural language:
```
python manage.py model_query "all components"
python manage.py model_query "untraced requirements"
python manage.py model_query "cross-context dependencies"
python manage.py model_query "all decisions"
```

Raw Cypher:
```
python manage.py model_query --cypher "MATCH (c:Component)-[:DEPENDS_ON]->(d) RETURN c.name, d.name"
```

## Available Patterns

- `all components` — list with technology and context
- `all requirements` — list with priority and status
- `all decisions` — list with dates
- `all interfaces` — list with protocols
- `untraced requirements` — requirements without implementing component
- `orphan components` — components not in any bounded context
- `cross-context dependencies` — deps crossing bounded context boundaries

---

## Arguments

$ARGUMENTS

---

_WayPoint Model Query command for unknown stack_