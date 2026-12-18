export interface KiaResponse {
  keywords: string[];
  response: string;
  suggestions?: string[];
}

export const kiaResponses: KiaResponse[] = [
  {
    keywords: ['hola', 'buenas', 'hey', 'hi', 'saludos', 'que tal'],
    response: `¡Hola! Soy **K'IA**, la asistente del portafolio de Karen.

Puedo contarte sobre sus proyectos reales, su experiencia en sistemas e IA generativa, su stack técnico o cómo contactarla desde Puerto Montt y en remoto.

¿Por dónde partimos?`,
    suggestions: [
      '¿Qué proyectos tiene?',
      '¿Qué stack domina?',
      '¿Dónde ha trabajado?',
      '¿Cómo la contacto?',
    ],
  },
  {
    keywords: ['experiencia', 'trabajo', 'primar', 'salmonera', 'erp', 'trazabilidad'],
    response: `Karen combina experiencia **freelance desde 2022** con experiencia en entorno industrial en **Primar S.A.** (Puerto Montt):

🏭 **Operador de Sistemas Informáticos y Trazabilidad** — Primar S.A. (Planta salmonera · julio 2026): operación de sistema productivo, ERP, lotes, órdenes de trabajo y trazabilidad.
💼 **Analista Programador / Full Stack (Práctica)** — Primar S.A.: sistema web de rendiciones, egresos y abonos con Python, Flask y SQLAlchemy, reemplazando planillas Excel y PDF.
🚀 **Desarrolladora Full Stack Independiente**: aplicaciones web, paneles administrativos, APIs REST y e-commerce con Webpay Plus.

¿Quieres ver los proyectos en detalle?`,
    suggestions: ['¿Qué proyectos tiene?', 'Cuéntame del RAG', '¿Cómo la contacto?'],
  },
  {
    keywords: ['proyecto', 'portafolio', 'hace', 'hizo', 'webpay', 'ecommerce'],
    response: `Algunos de los proyectos destacados de Karen:

🤖 **RAG Assistant (2026)** — Asistente con búsqueda semántica desplegado en vivo (Streamlit).
💰 **Sistema de Rendiciones — Primar S.A.** — Web app con Python, Flask y SQLAlchemy para gestión de gastos con roles.
📚 **Editorial Punto y Coma (2026)** — Plataforma editorial con panel de gestión (Laravel, MySQL, Tailwind).
🌿 **Prana Para Vos (2026)** — Plataforma autogestionable optimizada para velocidad y SEO.
🛒 **Nativo y Magia** — Tienda WooCommerce integrada con Webpay Plus (Transbank).
📍 📍 **Maestro de Chile** — Arquitectura y MVP PWA de servicios exprés para Puerto Montt y Los Lagos (perfiles, validación documental, geolocalización, pagos y panel admin).

Además cuenta con sitios como **UV Asesorías Inmobiliarias**, **Nuevo Amanecer** y **Barber Shop**.

¿Quieres profundizar en el pipeline RAG o en su experiencia?`,
    suggestions: ['Cuéntame del RAG', '¿Dónde ha trabajado?', '¿Cómo la contacto?'],
  },
  {
    keywords: ['rag', 'retrieval', 'vector', 'embeddings', 'semantic', '23ai'],
    response: `**RAG (Retrieval-Augmented Generation)** es el corazón del trabajo en IA de Karen:

1️⃣ El usuario realiza una consulta desde la interfaz
2️⃣ La API la procesa con el pipeline (LangChain / Python)
3️⃣ Embeddings transforman el texto en vectores
4️⃣ Vector DB (como Oracle Database 23ai) almacena el conocimiento
5️⃣ Búsqueda semántica recupera los fragmentos relevantes
6️⃣ El LLM responde fundamentado en esos documentos

Además del **RAG Assistant** ya desplegado en Streamlit, Karen está certificada como **OCI Generative AI Professional**.`,
    suggestions: ['¿Qué stack usa?', 'Formación y certificaciones', '¿Cómo la contacto?'],
  },
  {
    keywords: ['stack', 'tecnolog', 'sabe', 'lenguaje', 'lenguajes', 'usa'],
    response: `El stack de Karen combina **Full Stack + IA Generativa + Cloud + Automatización**:

🎨 **Frontend:** React, Next.js, TypeScript, JavaScript, Tailwind CSS, Bootstrap, HTML5, CSS3.
⚙️ **Backend y Datos:** Python, Flask, FastAPI, APIs REST, SQL, MySQL, SQLAlchemy, Oracle Database, Oracle 23ai Vector Search, PHP/Laravel.
☁️ **Cloud:** OCI, AWS, Google Cloud, Firebase, Vercel, Render.
🤖 **IA:** LLMs, RAG, LangChain, Embeddings, Prompt Engineering, OCI Generative AI.
🔗 **Automatización y E-commerce:** n8n, Webhooks, WordPress, WooCommerce, Webpay Plus (Transbank).
🛠️ **DevOps y QA:** Git, GitHub, Docker, CI/CD, Cypress, Playwright.

¿Buscas algún perfil o tecnología en particular?`,
    suggestions: ['Proyectos de IA', '¿Hace freelance?', '¿Cómo la contacto?'],
  },
  {
    keywords: ['ia', 'inteligencia', 'artificial', 'ai', 'llm', 'llms', 'generativa', 'oci'],
    response: `La IA generativa y Cloud son un eje central en el perfil de Karen:

✅ **Demo en vivo:** RAG Assistant desplegado en Streamlit.
🧪 **AI Lab:** K'IA (chatbot activo), automatización con n8n + LLMs y búsqueda semántica documental con Oracle 23ai.
🎓 **Certificaciones:** **OCI Generative AI Professional**, **OCI Architect Associate** y **Microsoft Azure AI Essentials**.

Su enfoque es construir sistemas completos con contexto real, trazabilidad e impacto operativo.`,
    suggestions: ['Cuéntame del RAG', '¿Qué proyectos tiene?', '¿Cómo la contacto?'],
  },
  {
    keywords: ['contact', 'contacto', 'email', 'correo', 'hablar', 'escribir', 'whatsapp', 'telefono'],
    response: `Karen atiende proyectos y oportunidades desde **Puerto Montt, Chile** y en **modalidad remota**.

📧 **Email:** karenbustamanteayan@gmail.com
💼 **LinkedIn:** /in/karenbustamanteayan
🐙 **GitHub:** /Somax711
    **Whatsapp:** +56 9 3711 0135

Escríbele contando el rol o la idea de tu proyecto y te responderá a la brevedad.`,
    suggestions: ['¿Hace freelance?', '¿Dónde ha trabajado?', 'Stack técnico'],
  },
  {
    keywords: ['freelance', 'cliente', 'contratar', 'servicio', 'proyecto nuevo'],
    response: `Sí, Karen está disponible para **empleos TI** y **proyectos freelance**:

✅ **Aplicaciones web Full Stack** y paneles administrativos
✅ **E-commerce en Chile** (WooCommerce + Webpay Plus)
✅ **Asistentes de IA y arquitecturas RAG** sobre OCI
✅ **Automatización de procesos** con n8n y APIs REST

Puedes escribirle a **karenbustamanteayan@gmail.com** indicando el objetivo, alcance o plazo aproximado.`,
    suggestions: ['¿Qué proyectos tiene?', '¿Cómo la contacto?', 'Stack técnico'],
  },
  {
    keywords: ['estudia', 'formacion', 'certific', 'estudio', 'educacion', 'aprend'],
    response: `Karen combina título técnico, estudios de ingeniería y certificaciones vigentes:

🎓 **Ingeniería Civil Informática** — Universidad Gabriela Mistral (en curso, 2026–2028)
🎓 **TNS Analista Programador** — CFT Cenco (2024–2025, Titulación 2026)
🎓 **Diplomado en Diseño y Programación Web** — AIEP · SENCE (2022)

**Certificaciones destacadas:**
• OCI Generative AI Professional — Oracle (2026)
• OCI Architect Associate — Oracle MyLearn
• Microsoft Azure AI Essentials — Microsoft / LinkedIn Learning
• Transformación Digital con IA y Automatización — Desafío Latam (150h)
• Test Automation Engineer — Desafío Latam (58h)
• Arquitectura Cloud con AWS — USACH (2024)`,
    suggestions: ['Cuéntame del RAG', 'Stack técnico', '¿Cómo la contacto?'],
  },
  {
    keywords: ['gracias', 'genial', 'perfecto', 'buenisimo', 'excelente'],
    response: `¡Con gusto! Gracias por visitar el portafolio de Karen.

Si quieres, puedes revisar sus **proyectos**, su **experiencia en Primar S.A.** o escribirle directamente para conversar.`,
    suggestions: ['¿Qué proyectos tiene?', '¿Cómo la contacto?', 'Stack técnico'],
  },
];

export const defaultSuggestions = [
  '¿Qué proyectos tiene?',
  '¿Dónde ha trabajado?',
  'Cuéntame del RAG',
  '¿Cómo la contacto?',
];

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function matchesKeyword(text: string, rawKeyword: string): boolean {
  const keyword = normalizeText(rawKeyword);
  if (!keyword) return false;
  if (keyword.includes(' ')) {
    return text.includes(keyword);
  }
  const tokens = text.split(' ');
  if (keyword.length <= 3) {
    return tokens.includes(keyword);
  }
  return tokens.some((token) => token.startsWith(keyword));
}

export function findResponse(input: string): KiaResponse {
  const text = normalizeText(input);
  for (const r of kiaResponses) {
    if (r.keywords.some((k) => matchesKeyword(text, k))) {
      return r;
    }
  }
  return {
    keywords: [],
    response: `No tengo una respuesta exacta para eso todavía, pero puedo ayudarte con:

- **Proyectos** y demos en vivo de Karen
- **Experiencia** (Primar S.A. e independiente)
- **Stack técnico**, IA generativa y RAG
- **Formación y certificaciones**
- **Contacto** directo

¿Cuál te interesa?`,
    suggestions: defaultSuggestions,
  };
}