# QA Testing Project – OrangeHRM Demo

## Descripción
Proyecto personal de **Software Testing** realizado sobre la aplicación web **OrangeHRM Demo**, enfocado en aplicar buenas prácticas de testing manual, automatizado, pruebas unitarias (conceptuales) y pruebas de performance.

El objetivo del proyecto es demostrar habilidades prácticas como QA, desde el análisis funcional hasta la automatización y el reporte de defectos.

Aplicación bajo prueba:  
https://opensource-demo.orangehrmlive.com/web/index.php/auth/login

---

## Objetivos del proyecto
- Analizar los requerimientos funcionales del módulo de login
- Diseñar y ejecutar casos de prueba manuales
- Detectar y documentar defectos
- Automatizar escenarios críticos con Cypress
- Proponer pruebas unitarias sobre la lógica de autenticación
- Definir escenarios de pruebas de performance
- Presentar documentación clara y profesional

---

## Alcance del testing

### Incluido
- Login con credenciales válidas
- Login con credenciales inválidas
- Validación de mensajes de error
- Acceso al dashboard
- Logout
- Validaciones básicas de UI

### No incluido
- Performance en ambiente productivo
- Seguridad avanzada (pentesting)
- Testing cross-browser completo
- Pruebas en dispositivos móviles

---

## 📘 User Stories

Este proyecto incluye historias de usuario ficticias creadas con fines educativos,
simulando un entorno Agile real.

Las historias de usuario se encuentran documentadas en:

📁 `/docs/user-stories/`

---

## Datos de prueba (Fixtures)
Los datos de prueba utilizados en los tests automatizados se encuentran desacoplados del código mediante el uso de **fixtures**, siguiendo buenas prácticas de testing automatizado.

Archivo utilizado:
- `cypress/fixtures/users.json`

Ejemplo de datos:
- Usuario válido
- Usuario inválido

Esto permite:
- Evitar hardcodeo de credenciales
- Facilitar mantenimiento
- Reutilizar datos en múltiples escenarios

---

## Herramientas utilizadas
- **Testing Manual**
- **Cypress** – Automatización E2E
- **JavaScript**
- **Node.js**
- **Git / GitHub**
- **Postman** (testing de APIs – conceptual)

---

## Automatización (Cypress)
Se automatizaron escenarios críticos del módulo de login utilizando **Cypress**.

**Escenarios cubiertos:**
- Login exitoso con credenciales válidas
- Login fallido con credenciales inválidas

**Buenas prácticas aplicadas:**
- Uso de `beforeEach` para preparación del entorno
- Comandos personalizados (`cy.login`)
- Separación de datos mediante fixtures
- Validaciones de navegación y mensajes de error


## Autor
Matías Rafael Ortiz
QA Tester – Testing Manual y Automatizado

Proyecto realizado con fines educativos y de demostración profesional, con el objetivo de simular un flujo real de trabajo QA, aplicando buenas prácticas de testing manual y automatizado.