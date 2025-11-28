# CRM Educativo + Plataforma de Admisión Automatizada (Prototipo)
Prototipo funcional de un CRM Educativo con Plataforma de Admisión Automática.

- No usa base de datos real: toda la información se guarda en localStorage del navegador.
- El servidor Flask solo sirve páginas, recursos y simula integración con un CRM (EspoCRM / Salesforce Education Cloud).
- Incluye formulario inteligente de postulación, automatización simulada y dashboard conectado al localStorage.

---

## 🚀 Cómo ejecutar

1. **Instalar dependencias**

pip install -r requirements.txt


2. **Ejecutar la app**

python app.py


3. **Abrir en el navegador**

http://127.0.0.1:5000


---

## 📌 Notas

- Las postulaciones, campañas y automatizaciones se guardan en **localStorage**.
- El botón **Sincronizar con CRM** envía la información al backend Flask, que la guarda en `datos.json` como simulación.
- Puedes ver las métricas en el **Dashboard**.
- Para resetear los datos:  
  - Abre *DevTools → Application → localStorage → Clear*.

---

